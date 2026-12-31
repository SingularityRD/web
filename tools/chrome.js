// The parts every inner page shares: head tags, menu, footer, contact form and scripts.
// build-pages.js uses them for the product pages. Run directly it refreshes the hand-written pages,
// between the markers <!-- nav --> … <!-- /nav --> and <!-- foot --> … <!-- /foot -->:
//   node tools/chrome.js .
const fs = require('fs'), path = require('path');
const SITE = 'https://www.singularityrd.com', CAL = 'https://calendly.com/anill-yagiz/singularity';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const PRODUCTS = [['autosecops', 'AutoSecOps', 'Agentic SOC and SecOps', 'Agentic SOC ve SecOps', 'Agentic SOC·SecOps'], ['aidr', 'AIDR', 'AI agent security', 'Yapay zekâ ajanı güvenliği', 'AI 에이전트 보안'], ['breakpoint', 'Breakpoint', 'AI pentester', 'Yapay zekâ sızma testi', 'AI 모의해킹'], ['it-ops', 'IT Ops', 'AI on-call engineer', 'Yapay zekâ nöbetçi mühendis', 'AI 장애 대응 엔지니어'],
  ['fennec', 'Fennec', 'Code security scanner', 'Kod güvenliği tarayıcısı', '코드 보안 스캐너'], ['sonar', 'Sonar', 'Factory network security', 'Fabrika ağı güvenliği', '공장 네트워크 보안'], ['robodr', 'RoboDR', 'Robot security', 'Robot güvenliği', '로봇 보안'], ['foundation-models', 'Foundation Models', 'Our own cybersecurity AI', 'Kendi siber güvenlik modelimiz', '자체 사이버 보안 AI']];
const T = {
  en: { skip: 'Skip to content', products: 'Products', model: 'Our AI model', why: 'Why us', research: 'Research', guide: 'What is an agentic SOC?', contact: 'Contact us', menu: 'Menu', main: 'Main', company: 'Company', learn: 'Learn', talk: 'Contact', line: 'Sovereign AI and cyber defence for nations and the deepest technologies they build.',
    f: ['Close', 'Start a conversation', 'Or write to', 'Name', 'Institution', 'Work email', 'About', 'A demo or a quote', 'The technical brief, under NDA', 'A national programme', 'A vulnerability', 'Joining the team', 'Message', 'Send'] },
  tr: { skip: 'İçeriğe geç', products: 'Ürünler', model: 'Yapay zekâ modelimiz', why: 'Neden biz', research: 'Araştırma', guide: 'Agentic SOC nedir?', contact: 'Bize yazın', menu: 'Menü', main: 'Ana menü', company: 'Şirket', learn: 'Rehberler', talk: 'İletişim', line: 'Ülkeler ve geliştirdikleri en ileri teknolojiler için yerli siber yapay zekâ ve siber savunma.',
    f: ['Kapat', 'Konuşalım', 'Ya da yazın:', 'Ad soyad', 'Kurum', 'İş e-postası', 'Konu', 'Demo veya teklif', 'NDA ile teknik doküman', 'Ulusal bir program', 'Bir güvenlik açığı', 'Ekibe katılmak', 'Mesaj', 'Gönder'] },
  ko: { skip: '본문으로 이동', products: '제품', model: '자체 AI 모델', why: '선택 이유', research: '연구', guide: '폐쇄망 AI 보안관제', contact: '문의하기', menu: '메뉴', main: '주 메뉴', company: '회사', learn: '안내', talk: '문의', line: '국가와 첨단 기술을 지키는 소버린 AI와 사이버 방어.',
    f: ['닫기', '상담 신청', '메일로도 문의할 수 있습니다:', '이름', '기관·회사', '업무용 이메일', '문의 내용', '데모 또는 견적', '기술 자료(NDA)', '국가 사업', '취약점 신고', '채용', '메시지', '보내기'] },
};

const head = d => `<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${esc(d.title)}</title>
<meta name="description" content="${esc(d.description)}" />
<link rel="canonical" href="${SITE}/${d.file}" />
${d.alternates || ''}<meta name="robots" content="index, follow, max-snippet:-1, max-image-preview:large, max-video-preview:-1" />
<meta name="author" content="Singularity Research and Development Inc." />
<meta name="theme-color" content="#030b16" />
<meta name="color-scheme" content="dark" />
<meta property="og:type" content="${d.type || 'website'}" />
<meta property="og:site_name" content="Singularity" />
<meta property="og:locale" content="${{ tr: 'tr_TR', ko: 'ko_KR' }[d.lang] || 'en_US'}" />
<meta property="og:url" content="${SITE}/${d.file}" />
<meta property="og:title" content="${esc(d.share)}" />
<meta property="og:description" content="${esc(d.description)}" />
<meta property="og:image" content="${SITE}/assets/og-v4.jpg" />
<meta property="og:image:type" content="image/jpeg" />
<meta property="og:image:width" content="1200" />
<meta property="og:image:height" content="630" />
<meta property="og:image:alt" content="A dark aircraft above the earth, with the words: We break in first. So no one else can." />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="${esc(d.share)}" />
<meta name="twitter:description" content="${esc(d.description)}" />
<meta name="twitter:image" content="${SITE}/assets/og-v4.jpg" />
<link rel="icon" href="img/favicon.svg" type="image/svg+xml">
<link rel="icon" href="assets/icon-96.png" sizes="96x96" type="image/png">
<link rel="apple-touch-icon" href="assets/icon-180.png">
<link rel="sitemap" type="application/xml" href="/sitemap.xml">
<link rel="ai-catalog" href="/.well-known/ai-catalog.json">
<link rel="preload" href="fonts/inter.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="css/style.css">
<link rel="stylesheet" href="css/page.css">`;

const nav = (file, lang = 'en') => { const t = T[lang], here = f => f === file ? ' aria-current="page"' : '', guide = { tr: 'yerli-agentic-soc.html', ko: 'ko-ai-soc.html' }[lang] || 'agentic-soc.html';
  return `<!-- nav -->
<a class="skip" href="#main">${t.skip}</a>
<header id="nav" data-tone="dark">
  <a class="logo" href="index.html" aria-label="Singularity home"><i></i></a>
  <nav id="menu" aria-label="${t.main}">
    <details><summary>${t.products}</summary><div class="pop">${PRODUCTS.map(p => `<a href="${p[0]}.html"${here(p[0] + '.html')}><b>${p[1]}</b><span>${p[{ tr: 3, ko: 4 }[lang] || 2]}</span></a>`).join('')}</div></details>
    <a href="foundation-models.html"${here('foundation-models.html')}>${t.model}</a><a href="why-singularity.html"${here('why-singularity.html')}>${t.why}</a><a href="${guide}"${here(guide)}>${t.guide}</a>
  </nav>
  <button class="pill" data-contact>${t.contact}</button>
  <button id="burger" aria-expanded="false" aria-controls="menu" aria-label="${t.menu}"><i></i><i></i></button>
</header>
<!-- /nav -->`; };

const foot = (lang = 'en') => { const t = T[lang], pick = (en, tr, ko) => ({ tr, ko }[lang] || en);
  return `<!-- foot -->
<footer class="foot2" data-tone="dark">
  <div class="wrap cols">
    <div><p>${t.line}</p><p style="margin-top:26px"><small>United States · Delaware<br>Singularity Research and Development Inc.</small><small>Türkiye · İstanbul<br><span lang="tr">Singularity Arge Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş.</span></small><small>South Korea · Seoul<br>Singularity Korea</small></p></div>
    <div><b>${t.products}</b>${PRODUCTS.map(p => `<a href="${p[0]}.html">${p[1]}</a>`).join('')}</div>
    <div><b>${t.company}</b><a href="why-singularity.html">${t.why}</a><a href="why-singularity.html#industries">${pick('Industries', 'Sektörler', '산업')}</a><a href="why-singularity.html#compare">${pick('Compare', 'Karşılaştırma', '비교')}</a><a href="why-singularity.html#pricing">${pick('Pricing', 'Fiyatlandırma', '가격')}</a><a href="customer-success.html">${pick('Customers', 'Müşteriler', '고객')}</a><a href="https://www.linkedin.com/company/singularityrd" rel="me">LinkedIn</a><button data-contact>${t.contact}</button><button data-contact="disclosure">${pick('Report a vulnerability', 'Açık bildirin', '취약점 신고')}</button><b lang="ko">한국어</b><a href="singularity-korea.html" hreflang="ko" lang="ko">싱귤래리티 코리아</a><a href="ko-ai-security.html" hreflang="ko" lang="ko">AI 보안이란?</a><a href="ko-ai-soc.html" hreflang="ko" lang="ko">폐쇄망 AI 보안관제</a><a href="ko-cyber-ai-model.html" hreflang="ko" lang="ko">보안 특화 AI 모델</a><a href="ko-ai-agent-security.html" hreflang="ko" lang="ko">AI 에이전트 보안</a><a href="ko-ai-pentest.html" hreflang="ko" lang="ko">AI 모의해킹</a><a href="ko-crypto-inventory.html" hreflang="ko" lang="ko">양자내성암호 전환</a><a href="ko-aiops.html" hreflang="ko" lang="ko">AIOps 장애 대응</a><a href="ko-ot-security.html" hreflang="ko" lang="ko">OT 보안</a><a href="ko-robot-security.html" hreflang="ko" lang="ko">로봇 보안</a></div>
    <div><b>${t.learn}</b><a href="agentic-soc.html" hreflang="en">What is an agentic SOC?</a><a href="blog-singularity-frontier.html">Singularity Frontier</a><a href="ai-model-turkiye.html">Türkiye’s AI model</a><a href="vulnerability-research.html">Vulnerability research</a><a href="sovereign-ai.html">Sovereign AI</a><a href="air-gapped-soc.html">Air-gapped AI SOC</a><a href="cybersecurity-ai-model.html">Cybersecurity AI models</a><a href="claude-code-security.html">Claude Code security</a><a href="prompt-injection-testing.html">Prompt injection testing</a><a href="crypto-inventory-cbom.html">CBOM and crypto inventory</a><a href="what-is-aidr.html">What is AIDR?</a><a href="security-for-ai-and-with-ai.html">Security for AI and with AI</a><a href="ai-security.html">AI security</a><a href="ai-penetration-testing.html">AI penetration testing</a><a href="ot-security.html">OT security</a><a href="robot-security.html">Robot security</a><a href="agentic-soc-tools.html">Agentic SOC tools compared</a><a href="singularity-vs-sentinelone.html">Singularity vs SentinelOne</a><a href="secure-ai-coding-agents.html">Securing AI coding agents</a><a href="blog-runtime-security.html">Controls for running agents</a><a href="blog-security-operations.html">One rhythm for the SOC</a><a href="blog-cybench.html">Small models on Cybench</a><a href="blog-edr-telemetry-benchmark.html">EDR telemetry benchmark</a></div>
    <div lang="tr"><b>Türkçe</b><a href="turkiyenin-yapay-zekasi.html" hreflang="tr" lang="tr">Türkiye’nin yapay zekâsı</a><a href="turkce-yapay-zeka-modelleri.html" hreflang="tr" lang="tr">Türkçe yapay zekâ modelleri</a><a href="yapay-zeka-nedir.html" hreflang="tr" lang="tr">Yapay zekâ nedir?</a><a href="yerli-yapay-zeka.html" hreflang="tr" lang="tr">Yerli yapay zekâ</a><a href="yapay-zeka-guvenligi.html" hreflang="tr" lang="tr">Yapay zekâ güvenliği</a><a href="yapay-zeka-icin-ve-yapay-zeka-ile-guvenlik.html" hreflang="tr" lang="tr">Yapay zekâ için ve ile güvenlik</a><a href="yerli-agentic-soc.html" hreflang="tr" lang="tr">Yerli agentic SOC</a><a href="yapay-zeka-sizma-testi.html" hreflang="tr" lang="tr">Yapay zekâ ile sızma testi</a><a href="kod-guvenligi-taramasi.html" hreflang="tr" lang="tr">Kod güvenliği taraması</a><a href="ot-guvenligi.html" hreflang="tr" lang="tr">OT güvenliği</a><a href="robot-guvenligi.html" hreflang="tr" lang="tr">Robot güvenliği</a><a href="yapay-zeka-it-operasyonlari.html" hreflang="tr" lang="tr">AIOps ve BT operasyonları</a><a href="yerli-siber-yapay-zeka.html" hreflang="tr" lang="tr">Yerli siber yapay zekâ</a><a href="kapali-ag-yapay-zeka-soc.html" hreflang="tr" lang="tr">Kapalı ağda yapay zekâ SOC</a><a href="kriptografik-envanter.html" hreflang="tr" lang="tr">Kriptografik envanter</a><a href="guvenlik-acigi-arastirmasi.html" hreflang="tr" lang="tr">Güvenlik açığı araştırması</a></div>
  </div>
  <div class="mark" aria-hidden="true"></div>
  <p class="wrap legal">© 2026 Singularity Research and Development Inc. All rights reserved.</p>
</footer>

<dialog id="contact" aria-labelledby="ct">
  <form id="cform" novalidate>
    <button type="button" class="x" aria-label="${t.f[0]}">×</button>
    <h2 id="ct">${t.f[1]}</h2>
    <p>${t.f[2]} <a href="mailto:anil@singularityrd.com">anil@singularityrd.com</a></p>
    <label for="f-name">${t.f[3]}<input id="f-name" name="name" autocomplete="name" required></label>
    <label for="f-org">${t.f[4]}<input id="f-org" name="org" autocomplete="organization" required></label>
    <label for="f-mail">${t.f[5]}<input id="f-mail" name="email" type="email" autocomplete="email" required></label>
    <label for="f-topic">${t.f[6]}<select id="f-topic" name="topic"><option value="demo">${t.f[7]}</option><option value="brief">${t.f[8]}</option><option value="general">${t.f[9]}</option><option value="disclosure">${t.f[10]}</option><option value="careers">${t.f[11]}</option></select></label>
    <label for="f-msg">${t.f[12]}<textarea id="f-msg" name="message" rows="3"></textarea></label>
    <button class="pill solid">${t.f[13]}</button><p id="fout" role="status"></p>
  </form>
</dialog>

<script src="js/engine.js"></script>
<script src="js/models.js"></script>
<script src="js/objects.js"></script>
<script src="js/kit.js"></script>
<script src="js/page.js"></script>
<script src="js/agents.js" defer></script>
<!-- /foot -->`; };

module.exports = { SITE, CAL, esc, head, nav, foot, PRODUCTS };

if (require.main === module) {
  const root = process.argv[2] || '.';
  for (const f of fs.readdirSync(root).filter(f => f.endsWith('.html'))) {
    const s = fs.readFileSync(path.join(root, f), 'utf8'); if (!s.includes('<!-- nav -->')) continue;
    const lang = (s.match(/<html lang="(\w+)/) || [])[1] || 'en', nl = s.includes('\r\n') ? '\r\n' : '\n', eol = t => t.replace(/\n/g, nl);
    const abs = f === '404.html' ? t => t.replace(/(href|src)="(?!https?:|#|\/|mailto:)/g, '$1="/') : t => t;
    const n = s.replace(/<!-- nav -->[\s\S]*?<!-- \/nav -->/, () => eol(abs(nav(f, lang)))).replace(/<!-- foot -->[\s\S]*?<!-- \/foot -->/, () => eol(abs(foot(lang))));
    if (n !== s) { fs.writeFileSync(path.join(root, f), n); console.log('updated', f); }
  }
}
