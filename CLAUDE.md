# Singularity website (www.singularityrd.com)

Static site, no build step. Vercel deploys `main` to www.singularityrd.com within minutes.
**This repository is public, and Vercel serves every file in it** except what `.vercelignore`
lists. Nothing confidential may ever be committed: no sales or investor decks, no prices,
revenue, valuation or fundraising figures, no customer or pilot names, no roadmap.

## Working with the founder (Anıl)
- He writes casual Turkish; answer in Turkish. Site copy is English, except the Turkish and Korean search guides.
- The bar is "god tier": a top-tier lab's site, inspired by https://0.security/ but never a copy.
- Copy is short and clear. A visitor should understand fast and want to buy.
- Sell with story, not feature lists: scenes, before/after, outcomes. Full feature lists may
  exist, but folded away. He rejected bullet lists of features on the homepage cards.
- Every page has the homepage's look: one 3D object on dark blue water or sky, white sections in between,
  Inter, the same menu and footer. No second style, no Google Fonts.
- For big passes: homepage story first, then the inner pages. He likes independent
  subagent review passes on big changes.
- Work on a `claude/*` branch and push it. He opens and merges the PR himself (the
  GitHub CLI may not be installed). Commit or push only when he asks.

## What the site says (rules he set)
- Hero and share text: "We break in first. So no one else can." Always say it is done with authorization.
- Proof numbers: they found critical flaws in software that runs on 5B+ devices and is used by 1B+ people (founder, December 2026). Never write that the devices were attacked.
- Portfolio: the Singularity Foundation Models (Cyber, General, Frontier Cyber) and seven
  products: AutoSecOps, AIDR, IT Ops, Breakpoint, Fennec, Sonar, RoboDR. Other products
  exist but stay off the site until he decides.
- Only AutoSecOps, AIDR, IT Ops and Breakpoint run on the model. Never write that all seven do.
- The homepage has a scene for our own cyber AI model (`#model`). In benchmark copy, name the
  compared models and the date; no undated superlatives.
- Never write the size (parameter count) of Singularity Frontier, and never call it the largest (founder, December 2026).
- Benchmarks are internal measurements and are labelled that way. Do not add new reference
  models or benchmarks without him.
- Artificial Analysis card: paid closed models only (Claude Opus, Sonnet, Haiku; GPT Sol,
  Astra, Terra), each at **medium** reasoning effort, Intelligence Index **v5**, Singularity
  at 44 (his internal estimate, labelled "not listed by Artificial Analysis"). Before
  changing it, re-read the live leaderboard and use the current model versions.
- AutoSecOps is an **agentic SOC / agentic SecOps** platform; say so wherever it is introduced. 2,000+ integrations; a workflow platform for every team (IT, finance, RevOps,
  people, legal, engineering). Do not name competing workflow platforms in copy.
- AIDR must match its decks: kernel-level checking is a Linux preview; named agents are
  Claude Code, Codex, OpenCode and OpenClaw plus MCP tools; Cursor and VS Code Copilot are
  preview. No "any agent", "no code changes" or agent frameworks the decks do not name.
- RoboDR: rules limit dangerous commands automatically; pausing the robot, a safe state or
  a rollback needs two people. It is not a safety-rated component.
- Product pages explain what each product does end to end, but nothing a competitor could
  steal: no architecture, component names, model details or sizes, prices, counts, customers.
  Depth is offered as a technical brief under NDA.
- Legal entities: Singularity Research and Development Inc. (Delaware, US); Singularity Arge
  Siber Güvenlik ve Yapay Zeka Teknoloji A.Ş. (Türkiye); Singularity Korea (South Korea).
- `agentic-soc.html` and `secure-ai-coding-agents.html` are the search guides: useful first, one product section at the end. FAQ data must match the visible text.
- Search guides: `tools/guides/*.js` (Turkish, English, Korean), built by `node tools/build-guides.js .` (never edit the pages by hand). One guide per
  search. Turkish and Korean guides never name a commercial competitor (Turkish ad rules, lawyer check pending); English ones may, with the
  vendor's own page as source, a date and a fair "when to choose them". `yerli-agentic-soc.html` is hand-written; keep it in step with `agentic-soc.html`.
- Every product runs in the cloud or on-premises (founder, December 2026). "Data never leaves" is said only of on-premises.
- We do both security for AI (AIDR, Breakpoint) and security with AI (AutoSecOps, IT Ops, Breakpoint). No training data poisoning scans.
- `rss.xml` is the Korean feed for Naver: `node tools/build-rss.js .` after any change to a Korean guide.
- Offices: Delaware, İstanbul, Seoul.
- Share image: `assets/og-v4.jpg` (every page). `<32 hex>.txt` in the root is the IndexNow key; keep it. Keep the `google-site-verification` tag in `index.html` too (Search Console).
- SEO/GEO: canonical host is www; JSON-LD on every page; the homepage FAQPage mirrors the
  visible FAQ; `llms.txt`, `robots.txt` and `sitemap.xml` are kept current. His SEO/GEO
  strategy doc: https://claude.ai/artifact/AfQsdqWLa2r8g7jRAvx3UM

## Code map
- `index.html`, `css/style.css`, `js/`, `img/`, `fonts/`: homepage (v4). `js/engine.js` is the WebGL2 engine,
  `js/models.js` the 3D models, `js/main.js` the scenes and product texts (`PRODUCTS`). Colours are the
  custom properties at the top of `css/style.css`; the scenes read them too (6-digit hex only).
- `js/kit.js`: helpers, build queue, menu and contact form, shared by every page.
- Inner pages: `css/page.css` on top of `css/style.css`, `js/page.js` (scenes, picked with `<body data-scene>`,
  the pinned story, the product window) and `js/objects.js` (racks, fennec, plant, robot dog).
- `tools/chrome.js`: menu, footer and contact form of the inner pages. After changing it run
  `node tools/chrome.js .` (hand-written pages) and `node tools/build-pages.js .` (product pages).
- The eight product pages are **generated**: edit `tools/pages/*` and run
  `node tools/build-pages.js .`, never edit `aidr.html` etc. by hand. See `tools/README.md`.

## Checking work
- `node tools/seo-audit.js . --list` before every merge; it should stay at 100%.
- `node tools/check-links.js .` after any change (links, anchors, ids, JSON-LD, files).
- Preview server: `.claude/launch.json` (`python -m http.server 4321`).
- Screenshots: `tools/shot.ps1` (headless Edge) and `tools/slice.ps1`; `tools/viewer.html`
  for lower sections or phone width; `tools/stills.html` draws the industry pictures in `img/`.
- In the Bash tool, heredocs with an apostrophe fail; write scripts to files instead.

## Files for AI agents

`md/`, `data/` and `.well-known/` are generated. After any copy change run `node tools/build-agents.js`
and commit the result. `api/mcp.js` is a public, read-only MCP server at `/mcp`; it may only return what the
site already says. `vercel.json` uses `routes`, so new redirects go there, above `handle: filesystem`.
