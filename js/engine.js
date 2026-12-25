/* Singularity engine: raw WebGL2, no dependencies.
   Dark stages: sky/water/planet pass -> lit solids -> particles -> HDR bloom -> fine stipple.
   Light stages: lit porcelain solids and particles straight to the canvas.
   Point layout: position(3) normal(3) shade(1) seed(1). Mesh layout: position(3) normal(3). */

const M4 = {
  mul(a, b) { const o = new Float32Array(16); for (let c = 0; c < 4; c++) for (let r = 0; r < 4; r++) { let s = 0; for (let k = 0; k < 4; k++) s += a[k * 4 + r] * b[c * 4 + k]; o[c * 4 + r] = s; } return o; },
  chain(...m) { return m.reduce((a, b) => M4.mul(a, b)); },
  t(x, y, z) { return new Float32Array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, x, y, z, 1]); },
  s(x, y = x, z = x) { return new Float32Array([x, 0, 0, 0, 0, y, 0, 0, 0, 0, z, 0, 0, 0, 0, 1]); },
  rx(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([1, 0, 0, 0, 0, c, s, 0, 0, -s, c, 0, 0, 0, 0, 1]); },
  ry(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, 0, -s, 0, 0, 1, 0, 0, s, 0, c, 0, 0, 0, 0, 1]); },
  rz(a) { const c = Math.cos(a), s = Math.sin(a); return new Float32Array([c, s, 0, 0, -s, c, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]); },
  persp(fov, asp, n = .05, f = 60) { const e = 1 / Math.tan(fov / 2); return new Float32Array([e / asp, 0, 0, 0, 0, e, 0, 0, 0, 0, (f + n) / (n - f), -1, 0, 0, 2 * f * n / (n - f), 0]); },
  apply(m, p) { const o = []; for (let r = 0; r < 4; r++) o[r] = m[r] * p[0] + m[4 + r] * p[1] + m[8 + r] * p[2] + m[12 + r]; return o; },
};

/* colours come from the CSS custom properties, so the palette lives in one file */
const cssRGB = (n, mix = 0, to = 255) => { const h = getComputedStyle(document.documentElement).getPropertyValue(n).trim().slice(1); return [0, 2, 4].map(i => { const v = parseInt(h.slice(i, i + 2), 16); return (v + (to - v) * mix) / 255; }); };
const PAL = { lo: cssRGB('--cobalt', .16), hi: cssRGB('--ice', .5), light: { lo: cssRGB('--azure'), hi: cssRGB('--cobalt', .12, 0) } };
const LIN = n => cssRGB(n).map(v => v ** 2.2);
const COL = { cV: LIN('--void'), cD: LIN('--deep'), cM: LIN('--mid'), cC: LIN('--cobalt'), cA: LIN('--azure'), cI: LIN('--ice') };
const HOT3 = [1, .2, .08];

const HEAD = `#version 300 es
precision highp float;
uniform vec3 cV,cD,cM,cC,cA,cI,hot;
float sat(float x){ return clamp(x,0.,1.); }
float h21(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x),mix(h21(i+vec2(0,1)),h21(i+1.),f.x),f.y); }
float fbm(vec2 p){ float s=0.,a=.5; for(int i=0;i<5;i++){ s+=a*vn(p); p=mat2(1.6,1.2,-1.2,1.6)*p+3.1; a*=.5; } return s; }
float vn3(vec3 p){ float z=floor(p.z),f=fract(p.z); f=f*f*(3.-2.*f); return mix(vn(p.xy+z*37.7),vn(p.xy+(z+1.)*37.7),f); }
`;
const QUAD = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1.,0.,1.); }`;

/* ---- where the scene takes place: open sky, water or road, or low orbit ---- */
const BGF = HEAD + `
uniform vec2 res, gp; uniform vec3 pn, ax, az, p0, sun;
uniform float t, tf, gi, orbit, orbY, pl, pd, wave, speed, hz, cloud, sunI, bright;
out vec4 o;
vec3 sky(vec3 rd){
  float up = dot(rd,pn);
  vec3 c = mix(cD*.9, cV*.7, smoothstep(0.,.55,up));
  c += hz*(cC*.7*exp(-abs(up)*5.) + cA*.42*exp(-abs(up)*24.));
  if(cloud>0. && up>.005){
    vec2 q = vec2(dot(rd,ax),dot(rd,az))/(up+.16)*1.15 + vec2(t*.05*(speed+.4),0.);
    float f = fbm(q), g = fbm(q+vec2(.22,.1));
    float m = smoothstep(.46,.78,f)*exp(-up*1.8);
    c = mix(c, mix(cM*.35, cA*.55+cI*.06, sat((f-g)*4.+.3)), m*cloud);
  }
  return c;
}
void main(){
  vec2 uv = gl_FragCoord.xy/res*2.-1.; float asp = res.x/res.y;
  vec3 rd = normalize(vec3(uv.x*asp*tf, uv.y*tf, -1.));
  vec3 c = sky(rd);
  vec2 g = (uv-gp)*vec2(asp*.62,1.); c += (cM*1.25+cC*.35)*gi*exp(-dot(g,g)*1.7);
  float up = dot(rd,pn);
  if(pl>0. && up<-.0015){
    float T = pd/up; vec3 P = rd*T-p0; vec2 q = vec2(dot(P,ax),dot(P,az));
    float far = exp(-T*.05), e = .06;
    vec2 w = q*vec2(1.5,2.2)+vec2(t*speed*1.4,0.), w2 = q*vec2(.5,5.)+vec2(t*speed*3.,0.);
    float n0 = fbm(w+t*.12)+.35*vn(w*4.-t*.5), nx = fbm(w+vec2(e,0)+t*.12)+.35*vn((w+vec2(e,0))*4.-t*.5), ny = fbm(w+vec2(0,e)+t*.12)+.35*vn((w+vec2(0,e))*4.-t*.5);
    vec2 d = vec2(nx-n0,ny-n0)/e*wave*far;
    vec3 N = normalize(pn - ax*d.x - az*d.y), R = reflect(rd,N); R += pn*max(0.,.02-dot(R,pn))*2.;
    float F = .06+.94*pow(1.-sat(dot(N,-rd)),4.);
    vec3 s = sky(R)*(F*1.25+.06) + cV*.35;
    s += cI*pow(sat(dot(R,normalize(vec3(.25,.42,-.87)))),90.)*(.25+wave*.6)*.8;
    s += cA*.22*smoothstep(.62,.95,vn(w2))*far*step(.02,speed)*(1.-min(wave*3.,1.));
    s *= 1.-.75*exp(-dot(q*vec2(.42,1.25),q*vec2(.42,1.25)))*(1.-min(wave*2.,.75));
    c = mix(c, mix(sky(rd-pn*up*1.02), s, sat(far*1.5)), pl);
  }
  if(orbit>0.){
    float R = 17.; vec3 C = vec3(-2.2,-R-orbY,-10.5); float b = dot(rd,C), dc = sqrt(max(dot(C,C)-b*b,0.)); vec3 a = vec3(0.);
    float near = sat(dot(normalize(rd.xy+vec2(0,.2)),normalize(sun.xy+vec2(0,.2)))*.5+.5);
    if(dc<R){
      vec3 P = rd*(b-sqrt(R*R-dc*dc)), N = (P-C)/R; float df = dot(N,sun);
      vec2 q = N.xz*vec2(10.,12.) + vec2(t*.016,t*.01);
      float land = smoothstep(.5,.56,fbm(q*.8+7.)), cl = smoothstep(.46,.8,fbm(q*2.1+vec2(t*.01,0.)));
      float day = smoothstep(-.12,.5,df);
      a = mix(cV*.6, mix(cM*.5,cC*.55,land*.5), day*.8+.1);
      a += (cA*.5+cI*.18)*cl*(day*.8+.04);
      vec2 cq = q*19.; float ct = step(.86,h21(floor(cq)))*smoothstep(.42,.12,length(fract(cq)-.5));
      a += (cI*1.6+cA)*ct*land*smoothstep(.45,.75,fbm(q*3.+20.))*(1.-day)*(1.-cl)*1.6;
      float rim = pow(1.-sat(dot(N,-rd)),3.); a += (cA*.8+cI*.1)*rim*(.3+near*.7);
    } else {
      float hh = dc-R; a = c + (cA*.6*exp(-hh*3.) + cI*.9*exp(-hh*13.) + cC*.75*exp(-hh*.9))*(.2+near*.8);
    }
    float sd = sat(dot(rd,sun)); a *= .82; a += sunI*(cI*6.*smoothstep(.9992,.9997,sd)*step(R-.05,dc) + cI*.8*pow(sd,260.) + cA*.32*pow(sd,26.));
    c = mix(c,a,orbit);
  }
  c = mix(c, (mix(cC*1.15, cM*.8, smoothstep(-.7,1.,uv.y+uv.x*-.15)) + (cA*.42)*exp(-pow(length((uv-vec2(.9,-1.25))*vec2(.8,1.)),2.)*1.1) + cA*.16*smoothstep(.45,.85,fbm(uv*vec2(asp,1.)*1.5+vec2(t*.03,0.)))), bright);
  o = vec4(c,1.);
}`;

/* ---- lit solids ---- */
const SVERT = `#version 300 es
layout(location=0) in vec3 a; layout(location=1) in vec3 n; uniform mat4 P,M; out vec3 vP,vN,vV,vM;
void main(){ vec4 v=M*vec4(a,1.); vP=a; vM=n; vV=v.xyz; vN=mat3(M)*n; gl_Position=P*v; }`;
const SFRAG = HEAD + `
in vec3 vP,vN,vV,vM; uniform vec3 fp, tone; uniform float t,diss,flaw,wide,seal,light,win,emis,mir,panel,fade,gloss; out vec4 o;
vec3 env(vec3 R){
  float up=R.y; vec3 c = mix(cV*.8, cM*.75, smoothstep(-.25,.7,up));
  c += (cA*.75+cC*.3)*exp(-abs(up+.04)*8.);
  c += cI*1.7*smoothstep(.16,.04,abs(up-.66))*smoothstep(1.,.25,abs(R.x+.15));
  c += cI*.8*smoothstep(.1,.02,abs(R.x-.72))*smoothstep(-.3,.3,up);
  c += cI*7.*pow(sat(dot(R,normalize(vec3(-.4,.72,.56)))),90.);
  return c;
}
void main(){
  vec3 N=normalize(vN), V=normalize(-vV); if(dot(N,V)<0.) N=-N;
  float edge=0.;
  if(diss<1.){ float n=vn3(vP*5.)*.55+vn3(vP*15.+4.)*.2+ sat((vP.x+2.4)/4.8)*.32; float d=diss*1.2-n; if(d<0.) discard; edge=exp(-d*26.); }
  float nv=sat(dot(N,V)), F=pow(1.-nv,5.);
  vec3 am=abs(vM); vec2 q = am.y>.6 ? vP.xz : am.x>am.z ? vP.zy : vP.xy;
  vec2 gq=q*panel, id=floor(gq), f=fract(gq); float tn=h21(id+.5);
  vec2 fw=fwidth(gq)*1.1+.012; float ln = panel>0. ? max(smoothstep(fw.x,0.,min(f.x,1.-f.x)),smoothstep(fw.y,0.,min(f.y,1.-f.y)))*sat(1.4-max(fw.x,fw.y)*5.) : 0.;
  vec3 R=reflect(-V,normalize(N+(vec3(tn,h21(id+3.),h21(id+9.))-.5)*.022*step(.01,panel)));
  vec3 c;
  if(light>.5){
    float df=sat(dot(N,normalize(vec3(-.45,.8,.5)))*.5+.5);
    vec3 s=sqrt(mix(cC,cI,.25)); c = mix(mix(s,sqrt(cA),.45), vec3(1.), smoothstep(.12,.92,df)); c = mix(c, sqrt(cC), F*.55); c *= 1.-.12*ln;
    c += pow(sat(dot(R,normalize(vec3(-.4,.72,.56)))),40.)*.25; c = mix(c, sqrt(cC), edge*.8);
    o=vec4(c*fade,fade); return;
  }
  float df=sat(dot(N,normalize(vec3(-.4,.8,.45))));
  c = gloss*env(R)*(mix(.2,1.05,F)+tn*.13)*(.8+.4*tn) + tone*(df*.9+.12);
  c *= 1.-.6*ln; c += cA*.05*ln;
  c += tone*emis*(3.+sin(t*3.+vP.x*4.)*.5);
  float d=length(vP-fp), red=flaw*exp(-d*d*wide), Rr=seal*7.; red*=step(Rr,d);
  float lit=0.;
  if(win>0. && am.y<.5){
    vec2 wq=vec2(am.x>am.z?vP.z:vP.x, vP.y)*vec2(win,win*1.15), wi=floor(wq), wf=fract(wq); float r=h21(wi+floor(vP.x*3.)*7.);
    lit = step(.5,r)*step(.22,wf.x)*step(wf.x,.78)*step(.28,wf.y)*step(wf.y,.74)*(.12+.88*pow(h21(wi+2.),2.))*(.85+.15*sin(t*2.+r*40.));
    c += (cI*1.5+cA*.4)*lit*(1.-sat(red*2.)) + hot*lit*sat(red*2.)*5.;
  }
  if(flaw>0.){
    float v=vn3(vP*7.+t*.15), cr=smoothstep(.09,.0,abs(v-.5))+.18*smoothstep(.35,.7,vn3(vP*3.-t*.3));
    c = mix(c, c*vec3(1.2,.3,.2), sat(red)); c += hot*red*(cr*5.+.28+1.6*exp(-d*d*60.))*(.8+.2*sin(t*9.));
    if(seal>0.&&seal<1.){ float w=exp(-pow((d-Rr)*13.,2.))+.12*exp(-pow((d-Rr)*4.,2.)); c += (cI*.7+cA*1.9)*w; }
  }
  c += (cI*2.+cA*4.)*edge;
  float a=1.; if(mir>0.){ a=mir*(.5+.5*sat(1.-abs(vP.y)*.4)); c*=.75; }
  o=vec4(c*a*fade,a*fade);
}`;

/* ---- particles ---- */
const VERT = `#version 300 es
precision highp float;
layout(location=0) in vec3 a; layout(location=1) in vec3 na; layout(location=2) in vec2 ia;
layout(location=3) in vec3 b; layout(location=4) in vec3 nb; layout(location=5) in vec2 ib;
uniform mat4 P, M;
uniform float t, k, sz, asp, alpha, erode, flaw, seal, swirl, solid, wide, dof, focus, gain, clear;
uniform int mode;
uniform vec2 mouse;
uniform vec3 lo, hi, hot, fp, ell;
out vec4 col;
float h(float n){ return fract(sin(n*127.1)*43758.5453); }
float sat(float x){ return clamp(x,0.,1.); }
vec3 flow(vec3 p){                    // cheap divergence-free drift
  return vec3(sin(p.y*1.9+t*.7)+cos(p.z*2.3-t*.5), sin(p.z*1.7-t*.6)+cos(p.x*2.1+t*.4), sin(p.x*1.8+t*.5)+cos(p.y*2.2+t*.3))
       + .5*vec3(sin(p.z*4.3+1.)+cos(p.y*3.9), sin(p.x*4.1+2.)+cos(p.z*4.4), sin(p.y*3.7+3.)+cos(p.x*4.6));
}
void main(){
  float s = ia.y, s2 = h(s*91.7), s3 = h(s*37.3+2.);
  float e = smoothstep(s2*.45, s2*.45+.55, k), bump = sin(3.14159*e);
  vec3 p = mix(a,b,e), n = mix(na,nb,e);
  float shade = mix(ia.x, ib.x, e), al = 1., big = 1.;
  if(mode==1){                        // wind tunnel: air bending round the hull
    float x = 5.5 - mod(s*13. + t*(2.6+s3*.8), 13.);
    vec2 yz = a.yz; float back = max(2.05-x, 0.);
    float hull = min(back*.24, .62) * smoothstep(-6.,-2.,x);
    float rho = length(yz*vec2(1.35,1.)), push = sqrt(rho*rho + hull*hull*1.6)/max(rho,.001);
    yz *= push; yz += .035*sin(vec2(x*2.3+s2*6.,x*1.9+s3*6.)+t)*back*.5; p = vec3(x, yz);
    float squeeze = push-1.; shade = .22 + squeeze*2.2;
    al = (.16 + sat(squeeze*1.6)*.8) * smoothstep(-7.4,-3.,x)*(1.-smoothstep(3.5,5.4,x)); n = vec3(0);
  } else if(mode==2){                 // mach cone, breathing
    float g = fract(s*7.+t*.3), x = a.x - g*5.2, r = (a.x-x)*a.z + .02, w = 1.+.05*sin(a.y*5.+t*2.)+.05*sin(a.y*11.-t*3.);
    p = vec3(x, sin(a.y)*r*.62*w, cos(a.y)*r*w) + (vec3(s2,s3,s)-.5)*.05*g*4.; al = pow(1.-g,1.4)*.8; shade = 1.05-g*.8; n = vec3(0);
  } else if(mode==3){                 // engine plume with shock diamonds
    float g = fract(s*5.+t*(1.4+s3)); float r = a.y*(.11 + .045*abs(sin(g*22.)) + g*g*.5);
    p = vec3(-1.95-g*5.2, sin(a.z)*r+.02, a.x+cos(a.z)*r);
    al = pow(1.-g,1.5)*(.5+.8*abs(cos(g*22.))); shade = 1.2-g; big = 1.+g*.7; n = vec3(0);
  } else if(mode==4){                 // streaks rushing past the camera
    float z = -34. + mod(a.z + t*(3.+swirl*60.), 36.);
    p = vec3(cos(a.x)*a.y, sin(a.x)*a.y, z); al = smoothstep(-34.,-20.,z)*.75*shade; n = vec3(0);
  } else if(mode==5){                 // cloth
    float x = a.x-fp.x, amp = x*.17;
    p.z += sin(x*3.4 - t*3.6 + a.y*.8)*amp; p.y += sin(x*2.6 - t*3. )*amp*.35 - x*x*.03;
    shade *= .72+.45*sin(x*3.4 - t*3.6 + a.y*.8 + 1.2);
  } else if(mode==6){                 // pulse travelling out from the centre
    float d = length(p), w = fract(t*.3); al = .4 + 2.*exp(-pow((d-w*3.4)*6.,2.)); shade = max(shade, al-.6);
  } else if(mode==7){                 // messages and attacks: straight to the target, or off the shield
    float g = fract(h(a.x*3.1)+t*(.42+h(a.y)*.3)) - ia.x*.16;
    vec3 from = na, q = fp*.0 + from/length(from/ell)*1.02;
    if(seal>.02){ float r=.62; vec3 o1 = normalize(q/ell)*1.3 + (vec3(s,s2,s3)-.5)*1.5; p = g<r ? mix(from,q,max(g,0.)/r) : q+o1*(g-r)*2.6; al = g<r ? 1.-ia.x : pow(1.-(g-r)/(1.-r),2.)*1.4; }
    else { p = mix(from, fp, smoothstep(0.,1.,max(g,0.)*1.12)); al = 1.-ia.x*.9; }
    al *= smoothstep(0.,.12,g); shade = 1.-ia.x; big = 1.8-ia.x*1.2; n = vec3(0);
  } else if(mode==8){                 // shield skin, closing from the weak point outward
    float d8 = length(p-fp), R8 = seal*6.5;
    al = smoothstep(R8,R8-.25,d8)*(.6+.45*sin(p.x*5.-t*3.)*sin(p.y*7.+t)) + exp(-pow((d8-R8)*5.,2.))*2.*step(seal,.99);
  } else if(mode==9){                 // agents: fly in and circle the problem
    float id = floor(a.x), an = id/7.*6.2832 + t*1.5 - ia.x*.75, r = mix(4.2, .42+mod(id,3.)*.16, seal) + ia.x*.05;
    p = fp + vec3(cos(an)*r, .16+.12*sin(t*2.+id*2.)+(1.-seal)*1.6+mod(id,3.)*.12, sin(an)*r) + (vec3(s2,s3,h(s*11.))-.5)*.02;
    al = pow(1.-ia.x,2.)*1.4; shade = 1.; big = 1.5-ia.x; n = vec3(0);
  }
  if(bump>.001) p += flow(p*.8+s*2.)*bump*.62*swirl + (vec3(s2,s3,h(s*11.))-.5)*bump*swirl;
  float ang = bump*1.1*swirl*step(float(mode),.5); p.xz = mat2(cos(ang),-sin(ang),sin(ang),cos(ang))*p.xz;
  if(erode>0. && s2>.86){ float g = fract(s*31.+t*.5); p.x -= g*g*erode; p.y += (s3-.5)*g*.35; p.z += (s-.5)*g*.35; al *= 1.-g; }
  vec4 v = M*vec4(p,1.);
  if(dot(n,n)>.1){
    vec3 nn = normalize(mat3(M)*n); float f = dot(nn, normalize(-v.xyz));
    shade *= .16 + max(dot(nn, normalize(vec3(-.35,.85,.45))),0.)*.75 + pow(1.-abs(f),3.)*.7;
    al *= mix(f>0. ? 1. : .1, 1., bump);
  }
  gl_Position = P*v;
  vec2 q = gl_Position.xy/gl_Position.w - mouse; q.x*=asp; float md = exp(-dot(q,q)*22.);
  if(mode!=4) gl_Position.xy += normalize(q+1e-4)*vec2(1./asp,1.)*md*.075*gl_Position.w*(.35+s2);
  float ps = sz*big*(.65+s3*.7)/gl_Position.w;
  vec3 c = mix(lo,hi,sat(shade)); float d = length(p-fp);
  if(flaw>0. && mode<1){
    float R = seal*7., red = flaw*exp(-d*d*wide)*step(R,d);
    c = mix(c, hot, sat(red*1.6)); al += red*.9; ps *= 1.+red*.6;
    float fr = (seal>0.&&seal<1.) ? exp(-pow((d-R)*5.,2.)) : 0.; c += fr*.8*hi; al += fr*.7;
  }
  if(clear>0.){ vec2 o = gl_Position.xy/gl_Position.w; al *= 1.-clear*(1.-smoothstep(-.12,.12,o.x))*smoothstep(-.35,-.1,o.y); }
  float coc = abs(-v.z-focus)*dof*sz/gl_Position.w; float ps2 = ps+coc; al *= mix(1., ps*ps/(ps2*ps2), step(.01,coc));
  gl_PointSize = clamp(ps2, 1., 48.);
  col = vec4(c*gain, sat(al*alpha*(solid>0.?1.:(.28+shade*.9))));
}`;
const FRAG = `#version 300 es
precision mediump float; in vec4 col; out vec4 o;
void main(){ float d = length(gl_PointCoord-.5); float a = col.a*smoothstep(.5,.22,d); o = vec4(col.rgb*a, a); }`;

/* ---- lens and film ---- */
const DOWN = `#version 300 es
precision highp float; uniform sampler2D s; uniform vec2 px; uniform float first; out vec4 o; in vec2 vx;
void main(){ vec2 u=gl_FragCoord.xy*px*2.; vec3 c=texture(s,u).rgb*4.; vec2 d=px;
  c+=texture(s,u+d*vec2(1,1)).rgb+texture(s,u+d*vec2(-1,1)).rgb+texture(s,u+d*vec2(1,-1)).rgb+texture(s,u-d).rgb; c/=8.;
  if(first>0.){ c=min(c,vec3(9.)); float l=max(c.r,max(c.g,c.b)); c*=max(l-.42,0.)/max(l,.001); }
  o=vec4(c,1.); }`.replace(' in vec2 vx;', '');
const UP = `#version 300 es
precision highp float; uniform sampler2D s; uniform vec2 px; uniform float g; out vec4 o;
void main(){ vec2 u=gl_FragCoord.xy*px*.5, d=px*1.1; vec3 c=texture(s,u).rgb*4.;
  c+=2.*(texture(s,u+vec2(d.x,0)).rgb+texture(s,u-vec2(d.x,0)).rgb+texture(s,u+vec2(0,d.y)).rgb+texture(s,u-vec2(0,d.y)).rgb);
  c+=texture(s,u+d).rgb+texture(s,u-d).rgb+texture(s,u+vec2(d.x,-d.y)).rgb+texture(s,u+vec2(-d.x,d.y)).rgb; o=vec4(c/16.*g,1.); }`;
const BLIT = `#version 300 es
precision highp float; uniform sampler2D s; uniform vec2 px; out vec4 o; void main(){ o=texture(s,gl_FragCoord.xy*px); }`;
const FILM = `#version 300 es
precision highp float; uniform sampler2D s,b; uniform vec2 px; uniform float t,cs,expo,flash,dots,bloom; uniform vec3 cI; out vec4 o;
float rnd(uvec3 v){ v=v*1664525u+1013904223u; v.x+=v.y*v.z; v.y+=v.z*v.x; v.z+=v.x*v.y; v^=v>>16u; v.x+=v.y*v.z; v.y+=v.z*v.x; return float((v.x^v.y)>>8u)/16777216.; }
void main(){
  vec2 u=gl_FragCoord.xy*px, d=(u-.5); float r2=dot(d,d); vec2 ab=d*r2*.009;
  vec3 c=vec3(texture(s,u+ab).r,texture(s,u).g,texture(s,u-ab).b)+texture(b,u).rgb*bloom;
  c*=expo*(1.-r2*.55); c+=flash*(cI*1.6+.25);
  c=(c*(2.51*c+.03))/(c*(2.43*c+.59)+.14); c=pow(clamp(c,0.,1.),vec3(1./2.2));
  /* film: fine dots over every scene. They thin out evenly with brightness; integer noise keeps them the same on every
     graphics chip (a float hash once stopped at a hard line around each glow) */
  float L=max(c.r,max(c.g,c.b)); uvec2 q=uvec2(gl_FragCoord.xy/cs); uint f=uint(t*12.), k=uint(t*2.5+rnd(uvec3(q,3u))*9.);
  float g=step(rnd(uvec3(q,k+101u)),L*L*.9+L*.12); vec3 tint=c/max(L,.03);
  c=mix(c, tint*g*mix(.62,1.,L)+c*.35*(1.-g), dots*(1.-smoothstep(.8,1.,L)*.7));
  o=vec4(c+(rnd(uvec3(gl_FragCoord.xy,f+31u))-.5)/128.,1.);
}`;

const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
const stages = new Set();
let quality = matchMedia('(max-width:760px)').matches ? .55 : 1, resScale = 1, samples = 4, building = false, tier = null, clockFix = null;
const MAX_PIXELS = 3.7e6;   // about 2560 x 1440: a scene never draws more than this, whatever the screen
/* a first guess from the graphics chip, so a weak one never has to start by struggling */
const guess = gl => { let n = ''; try { const x = gl.getExtension('WEBGL_debug_renderer_info'); n = String(gl.getParameter(x ? x.UNMASKED_RENDERER_WEBGL : gl.RENDERER)); } catch { } tier = /swiftshader|llvmpipe|software|basic render/i.test(n) ? 0 : /intel|mali-[t4]|adreno.{0,6} [3-5]\d\d/i.test(n) && !/arc/i.test(n) ? 1 : 2; if (tier === 0) { resScale = .5; samples = 0; quality = Math.min(quality, .4); } else if (tier === 1) { resScale = .85; samples = 2; } };

class Stage {
  constructor(canvas, { fov = .62, dark = true, hdr = dark, size = 1, frame, host } = {}) {
    Object.assign(this, { c: canvas, fov, dark, hdr, size, frame, clouds: [], solids: [], mouse: [9, 9], goal: [9, 9], on: false, w: 0 });
    this.env = { gp: [.3, 0], gi: 1, orbit: 0, orbY: 2.6, sun: [.5, .1, -.86], sunI: 0, pl: 0, h: 1, wave: .2, speed: 0, hz: 0, cloud: 0, bright: 0, M: M4.t(0, 0, -6) };
    this.post = { expo: 1, flash: 0, dots: .5, bloom: .85 }; this.dof = 0; this.focus = 6.5;
    const gl = this.gl = canvas.getContext('webgl2', { antialias: !hdr, alpha: !hdr, powerPreference: 'high-performance' });
    if (!gl) return;
    if (tier === null) guess(gl);
    this.setup();
    canvas.addEventListener('webglcontextlost', e => { e.preventDefault(); this.lost = true; });
    canvas.addEventListener('webglcontextrestored', () => { this.lost = false; this.fb = null; this.setup(); this.clouds.forEach(c => { c.vbo = new Map(); }); this.solids.forEach(c => { c.vbo = null; }); this.resize(); });
    host = host || canvas.parentElement;
    host.addEventListener('pointermove', e => { const r = canvas.getBoundingClientRect(); this.goal = [(e.clientX - r.left) / r.width * 2 - 1, 1 - (e.clientY - r.top) / r.height * 2]; });
    host.addEventListener('pointerleave', () => { this.goal = [9, 9]; });
    this.io = new IntersectionObserver(es => { this.on = es[es.length - 1].isIntersecting; if (this.on) this.resize(); else { this.free(); canvas.width = canvas.height = 1; } }, { rootMargin: '200px' });
    this.io.observe(canvas);
    this.ro = new ResizeObserver(() => this.resize()); this.ro.observe(canvas);
    stages.add(this);
  }
  setup() {
    const gl = this.gl;
    /* the driver compiles in the background; nothing asks for a result until ready() says it is there */
    this.par = gl.getExtension('KHR_parallel_shader_compile'); this.linked = false;
    const link = (v, f) => { const p = gl.createProgram(), sh = [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]].map(([ty, src]) => { const s = gl.createShader(ty); gl.shaderSource(s, src); gl.compileShader(s); gl.attachShader(p, s); return s; }); gl.linkProgram(p); return { p, sh, u: null }; };
    this.pr = { pt: link(VERT, FRAG), so: link(SVERT, SFRAG) };
    if (this.hdr) { Object.assign(this.pr, { bg: link(QUAD, BGF), dn: link(QUAD, DOWN), up: link(QUAD, UP), bl: link(QUAD, BLIT), fi: link(QUAD, FILM) }); this.half = !!(gl.getExtension('EXT_color_buffer_float') || gl.getExtension('EXT_color_buffer_half_float')); }
    this.va = gl.createVertexArray(); this.ve = gl.createVertexArray();
  }
  ready() {
    if (this.linked) return true; const gl = this.gl, all = Object.values(this.pr);
    if (this.par && !all.every(q => gl.getProgramParameter(q.p, this.par.COMPLETION_STATUS_KHR))) return false;
    for (const q of all) {
      if (!gl.getProgramParameter(q.p, gl.LINK_STATUS) && !gl.isContextLost()) console.error(gl.getProgramInfoLog(q.p), ...q.sh.map(s => gl.getShaderInfoLog(s)));
      q.u = {}; const n = gl.getProgramParameter(q.p, gl.ACTIVE_UNIFORMS) || 0; for (let i = 0; i < n; i++) { const { name, type } = gl.getActiveUniform(q.p, i); q.u[name] = [gl.getUniformLocation(q.p, name), type]; }
    }
    return this.linked = true;
  }
  use(name, vals) {
    const gl = this.gl, { p, u } = this.pr[name]; gl.useProgram(p); let unit = 0;
    for (const n in vals) { const q = u[n]; if (!q) continue; const [l, ty] = q, v = vals[n]; ty === gl.FLOAT ? gl.uniform1f(l, v) : ty === gl.FLOAT_VEC2 ? gl.uniform2fv(l, v) : ty === gl.FLOAT_VEC3 ? gl.uniform3fv(l, v) : ty === gl.FLOAT_MAT4 ? gl.uniformMatrix4fv(l, false, v) : ty === gl.INT ? gl.uniform1i(l, v) : (gl.activeTexture(gl.TEXTURE0 + unit), gl.bindTexture(gl.TEXTURE_2D, v), gl.uniform1i(l, unit++)); }
  }
  resize() {
    const w = this.c.clientWidth, h = this.c.clientHeight; if (!w || !h || !this.on) return;
    const d = Math.min(devicePixelRatio || 1, this.hdr ? 1.75 : 2, Math.sqrt(MAX_PIXELS / (w * h))) * (this.hdr ? resScale : 1);
    const W = Math.round(w * d), H = Math.round(h * d); this.w = w; this.h = h; this.dpr = d; this.dirty = true;
    if (this.c.width !== W || this.c.height !== H) { this.c.width = W; this.c.height = H; this.free(); }
  }
  /* render targets live only while the stage is on screen */
  free() { const gl = this.gl, f = this.fb; if (!f) return; [f.scene, f.bg, ...f.mips].forEach(t => { gl.deleteTexture(t.tex); gl.deleteFramebuffer(t.f); }); gl.deleteRenderbuffer(f.rc); gl.deleteRenderbuffer(f.rd); gl.deleteFramebuffer(f.ms); this.fb = null; }
  alloc() {
    const gl = this.gl, W = this.c.width, H = this.c.height, IF = this.half ? gl.RGBA16F : gl.RGBA8, TY = this.half ? gl.HALF_FLOAT : gl.UNSIGNED_BYTE;
    const tex = (w, h) => { w = Math.max(1, w | 0); h = Math.max(1, h | 0); const x = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, x); gl.texImage2D(gl.TEXTURE_2D, 0, IF, w, h, 0, gl.RGBA, TY, null); for (const [k, v] of [[gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR], [gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE]]) gl.texParameteri(gl.TEXTURE_2D, k, v); const f = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, f); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, x, 0); return { tex: x, f, w, h }; };
    const n = Math.min(samples, gl.getParameter(gl.MAX_SAMPLES)), rb = fmt => { const r = gl.createRenderbuffer(); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, n, fmt, W, H); return r; };
    const fb = this.fb = { scene: tex(W, H), bg: tex(W / 2, H / 2), mips: [], rc: rb(IF), rd: rb(gl.DEPTH_COMPONENT24), ms: gl.createFramebuffer() };
    for (let i = 1; i < 7; i++) fb.mips.push(tex(W >> i, H >> i));
    gl.bindFramebuffer(gl.FRAMEBUFFER, fb.ms); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.RENDERBUFFER, fb.rc); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, gl.DEPTH_ATTACHMENT, gl.RENDERBUFFER, fb.rd);
  }
  add(o) { const c = { mode: 0, k: 0, size: 1, alpha: 1, erode: 0, flaw: 0, seal: 0, swirl: 0, wide: 9, gain: 1.5, clear: 0, ell: [2.5, 1, 1.75], fp: [0, 0, 0], lo: PAL.lo, hi: PAL.hi, M: M4.t(0, 0, -6), vbo: new Map(), ...o }; this.clouds.push(c); return c; }
  solid(o) { const c = { diss: 1, fade: 1, flaw: 0, wide: 9, seal: 0, win: 0, emis: 0, gloss: 1, panel: 5, mirror: 0, fp: [0, 0, 0], tone: COL.cM.map(v => v * .5), M: M4.t(0, 0, -6), ...o }; this.solids.push(c); return c; }
  buf(c, data) { const gl = this.gl; let b = c.vbo.get(data); if (!b) { b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b); gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW); c.vbo.set(data, b); } return b; }
  project(M, p) { const v = M4.apply(M4.mul(this.P, M), [...p, 1]); return [(v[0] / v[3] * .5 + .5) * this.w, (.5 - v[1] / v[3] * .5) * this.h]; }
  tri(target, w, h) { const gl = this.gl; gl.bindFramebuffer(gl.FRAMEBUFFER, target); gl.viewport(0, 0, w, h); gl.drawArrays(gl.TRIANGLES, 0, 3); }
  drawSolid(c, t, M, mir) {
    const gl = this.gl; if (!c.vbo) { c.vbo = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, c.vbo); gl.bufferData(gl.ARRAY_BUFFER, c.mesh, gl.STATIC_DRAW); }
    this.use('so', { ...COL, hot: HOT3, P: this.P, M, t, diss: c.diss, fade: c.fade, flaw: c.flaw, wide: c.wide, seal: c.seal, light: this.dark ? 0 : 1, win: c.win, emis: c.emis, gloss: c.gloss, mir, panel: c.panel, fp: c.fp, tone: c.tone });
    for (let i = 0; i < 6; i++) gl.disableVertexAttribArray(i);
    gl.bindBuffer(gl.ARRAY_BUFFER, c.vbo); for (let i = 0; i < 2; i++) { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 3, gl.FLOAT, false, 24, i * 12); }
    gl.drawArrays(gl.TRIANGLES, 0, c.mesh.length / 6);
  }
  draw(t) {
    const gl = this.gl; if (!this.w || this.lost || !this.ready()) { this.dirty = true; return; }
    for (let i = 0; i < 2; i++) this.mouse[i] = this.goal[0] > 5 || this.mouse[i] > 5 ? this.goal[i] : this.mouse[i] + (this.goal[i] - this.mouse[i]) * .12;
    const asp = this.asp = this.w / this.h, W = this.c.width, H = this.c.height; this.P = M4.persp(this.fov, asp);
    this.frame && this.frame(t, this);
    if (this.hdr && !this.fb) this.alloc();
    const fb = this.fb, E = this.env, tf = Math.tan(this.fov / 2);
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST); gl.depthMask(true); gl.bindVertexArray(this.ve);
    if (this.hdr) {
      const m = E.M, ax = [m[0], m[1], m[2]], pn = [m[4], m[5], m[6]], az = [m[8], m[9], m[10]], l = Math.hypot(...pn) || 1, N = v => v.map(x => x / l), p0 = M4.apply(m, [0, -E.h, 0, 1]).slice(0, 3), flat = E.pl > 0 || E.cloud > 0 || E.hz > 0, n = flat ? N(pn) : [0, 1, 0], sl = Math.hypot(...E.sun);
      this.use('bg', { ...COL, res: [fb.bg.w, fb.bg.h], gp: E.gp, gi: E.gi, t, tf, orbit: E.orbit, orbY: E.orbY, sun: E.sun.map(v => v / sl), sunI: E.sunI, pl: E.pl, pd: p0[0] * n[0] + p0[1] * n[1] + p0[2] * n[2], pn: n, ax: N(ax), az: N(az), p0, wave: E.wave, speed: E.speed, hz: E.hz, cloud: E.cloud, bright: E.bright });
      this.tri(fb.bg.f, fb.bg.w, fb.bg.h);
      this.use('bl', { s: fb.bg.tex, px: [1 / W, 1 / H] }); this.tri(fb.ms, W, H); gl.clear(gl.DEPTH_BUFFER_BIT);
    } else { gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.viewport(0, 0, W, H); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); }
    gl.bindVertexArray(this.va); gl.enable(gl.DEPTH_TEST);
    const live = this.solids.filter(c => c.diss > .01 && c.fade > .01 && !c.off);
    if (this.hdr && E.pl > .02) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); for (const c of live) if (c.mirror) this.drawSolid(c, t, M4.chain(c.M, M4.t(0, -2 * E.h, 0), M4.s(1, -1, 1)), c.mirror * E.pl); gl.clear(gl.DEPTH_BUFFER_BIT); }
    gl.enable(gl.POLYGON_OFFSET_FILL); gl.polygonOffset(1.5, 6);
    for (const c of live) { if (c.fade < 1) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA); } else gl.disable(gl.BLEND); this.drawSolid(c, t, c.M, 0); }
    gl.disable(gl.POLYGON_OFFSET_FILL); gl.enable(gl.BLEND); gl.depthMask(false); gl.blendFunc(gl.ONE, this.dark ? gl.ONE : gl.ONE_MINUS_SRC_ALPHA);
    for (const c of this.clouds) {
      if (c.alpha <= .003) continue;
      this.use('pt', { P: this.P, M: c.M, t, k: c.k, asp, alpha: c.alpha, erode: c.erode, flaw: c.flaw, seal: c.seal, swirl: c.swirl, wide: c.wide, dof: this.dof, focus: this.focus, gain: this.hdr ? c.gain : 1, clear: c.clear, solid: this.dark ? 0 : 1, mode: c.mode, mouse: this.mouse, lo: c.lo, hi: c.hi, fp: c.fp, ell: c.ell, hot: [1, .33, .2], sz: c.size * this.size * this.dpr * Math.min(this.h, this.w * 1.2) / 90 / tf * .36 });
      [c.a, c.b || c.a].forEach((data, j) => { gl.bindBuffer(gl.ARRAY_BUFFER, this.buf(c, data));[[3, 0], [3, 12], [2, 24]].forEach(([n, off], i) => { gl.enableVertexAttribArray(j * 3 + i); gl.vertexAttribPointer(j * 3 + i, n, gl.FLOAT, false, 32, off); }); });
      gl.drawArrays(gl.POINTS, 0, Math.floor(c.a.length / 8 * (c.fixed ? 1 : quality)));
    }
    gl.depthMask(true); if (!this.hdr) return;
    gl.disable(gl.BLEND); gl.disable(gl.DEPTH_TEST);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, fb.ms); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fb.scene.f); gl.blitFramebuffer(0, 0, W, H, 0, 0, W, H, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindVertexArray(this.ve); let src = fb.scene;
    fb.mips.forEach((m, i) => { this.use('dn', { s: src.tex, px: [1 / src.w, 1 / src.h], first: i ? 0 : 1 }); this.tri(m.f, m.w, m.h); src = m; });
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE);
    for (let i = fb.mips.length - 2; i >= 0; i--) { const a = fb.mips[i + 1], b = fb.mips[i]; this.use('up', { s: a.tex, px: [1 / a.w, 1 / a.h], g: .8 }); this.tri(b.f, b.w, b.h); }
    gl.disable(gl.BLEND); const p = this.post;
    this.use('fi', { s: fb.scene.tex, b: fb.mips[0].tex, px: [1 / W, 1 / H], t, cs: Math.max(1, Math.round(1.1 * this.dpr)), expo: p.expo, flash: p.flash, dots: p.dots, bloom: p.bloom, cI: COL.cI }); this.tri(null, W, H);
  }
}

/* one clock for everything on the page, at 60 to 90 frames a second however fast the screen is */
let last = 0, slow = 0, lastY = -1, floor = false;
/* slower device: fewer pixels first, then less smoothing, then fewer points, and last of all fewer frames */
const ease_off = () => { if (resScale > .5) resScale = Math.max(.5, resScale * .8); else if (samples) samples = 0; else if (quality > .35) quality *= .75; else { floor = true; return; } if (resScale <= .7 && samples > 2) samples = 2; stages.forEach(s => { s.free(); s.resize(); }); };
document.addEventListener('visibilitychange', () => { last = 0; slow = 0; });
function loop(ms) {
  requestAnimationFrame(loop);
  const dt = ms - last; if (last && dt < (floor ? 45 : 10)) return; const first = !last; last = ms;
  if (!first && !building && !reduced && !floor) { slow = dt > 26 ? slow + Math.min(5, dt / 26) : Math.max(0, slow - .5); if (slow > 24) { slow = 0; ease_off(); } }
  const t = clockFix ?? (reduced ? 8 : ms / 1000), moved = scrollY !== lastY; lastY = scrollY;
  for (const s of stages) if (s.on && s.frame && (!reduced || moved || s.dirty)) { s.dirty = !s.w; s.draw(t); }
}
requestAnimationFrame(loop);
