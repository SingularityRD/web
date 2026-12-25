# Tools

Everything needed to rebuild and check the site. Nothing in this folder is deployed
(`.vercelignore`), but the repository is public: keep confidential material out.

## Product pages
The eight product pages (`autosecops.html`, `aidr.html`, `it-ops.html`, `breakpoint.html`,
`fennec.html`, `sonar.html`, `robodr.html`, `foundation-models.html`) are generated.

```
node tools/build-pages.js .
node tools/check-links.js .
```

Sources, per product, in `tools/pages/`:

| File | What it holds |
| --- | --- |
| `<slug>.json` | `<title>`, meta description, name, "built for" and "works with" chips |
| `<slug>.story.json` | the page itself: hook, stake, scene (without / with), chapters, before and after, limits, pilot, objections (also the FAQ JSON-LD), close |
| `<slug>.caps.json` | the full feature list and spec table, shown folded at the bottom and used as JSON-LD `featureList` |
| `<slug>.extra.html` | sections of their own, after the product window (AutoSecOps and AIDR only) |
| `live.json` | for every product: the 3D scene, the callout and the situations in the product window |

`tools/chrome.js` holds the menu, footer and contact form. `node tools/chrome.js .` refreshes them in the
hand-written pages, between the `<!-- nav -->` and `<!-- foot -->` markers.

## Search guides
`tools/guides/*.js` (Turkish, English, Korean) hold one entry per guide. `node tools/build-guides.js .` writes the pages. A new guide also needs a line in
`sitemap.xml`, `llms.txt`, the `routes` list in `vercel.json` and the footer (`tools/chrome.js`, `index.html`).

## Briefs for writing content
`tools/pages/STORY.md` (story copy), `CAPS.md` (feature lists) and `BRIEF.md` (page meta)
are the briefs used to write the content from the sales decks, with the confidentiality
and style rules. The decks themselves are **not** in the repository. To work from them,
extract their text locally into `tools/decks/` (git-ignored), for example:

```
"C:\Program Files\Git\ucrt64\bin\pdftotext.exe" -layout -enc UTF-8 deck.pdf tools/decks/deck.txt
```

## Visual checks (Windows)
- Start the preview server from `.claude/launch.json` (port 4321).
- `.\tools\shot.ps1 -Url http://localhost:4321/index.html -Name home -W 1440 -H 9000`
  then `.\tools\slice.ps1 -Name home` to cut it into readable slices (`tools/shots/`).
- Lower sections or phone width: open `tools/viewer.html?p=index.html&w=390&h=15000&y=0`
  in the screenshot script (the page sits in a tall iframe, offset by `y`).
- `tools/stills.html?m=plant` draws one industry picture (plant, lock, dog, frigate, racks, care) for `img/`.
