# Online Docs

Online documentation portal for Elements software.
Currently in early preview phase.
Built using [Astro Starlight](https://starlight.astro.build).

> Currently Only EMCR software is documented.

## Local development

Requires: [Node.js 22 LTS](https://nodejs.org)

```bash
npm install            # one time install for dependancies in node_modules/
npm run dev            # live view server → http://localhost:4321
```

Commands:

| Command | Effect |
|---|---|
| `npm run dev`| Starts the dev mode with hot-reload. PDF not generated nor served.|
| `npm run build` | Generates the static site in `dist/` |
| `npm run preview` | Serve `dist/` locally, same as will appear online |
| `npm run pdf` | Generates the `EMCR-User-Guide.pdf` (remember to run `npm run build` and (one time), `npx playwright install chromium`) |
| `npm run build:full`  `npm run preview` | *ALL IN ONE COMMAND* - Generates the site + pdf in preview mode - as will appear online. Serve the site from `dist/` folder|

## Structure

```
src/content/docs/
├── index.mdx                  → home page
└── guide/                     → one file per chapter (menu generated on folder structure)
src/assets/brand/              → Elements' logos (chiaro / scuro)
src/assets/guide/              → screenshots
src/styles/elements.css        → custom theme for Elements (colors and styles as legacy word doc)
scripts/pdf.mjs                → generation of PDF
scripts/pdf-templates/         → PDF layout: cover, back cover, header/footer (HTML)
pdf.config.json                → PDF texts, colors, logos, margins, file name
astro.config.mjs               → title, menu, domain
public/CNAME                   → custom domain for GitHub Pages
.github/workflows/             → deploy.yml (publication) & pdf.yml (PDF)
```

- File `.md`: pure Markdown. File `.mdx`: Markdown + components (JSX) (es. `<Steps>`).
- `sidebar: order: N` Customize the menu order in the header.
- Callout: `:::tip`, `:::note`, `:::caution`, `:::danger` … `:::`

## PDF and templates

The PDF is printed from the built site (`dist/`) with Chromium: chapters in menu order, between a cover and a back cover, with header and footer on every content page (layout of the Word template *2026 Template Guide Elements*).

- `scripts/pdf-templates/cover.html`, `back.html` → cover and back cover (full page)
- `scripts/pdf-templates/page.html` → header and footer, laid over every content page (page number included)
- `pdf.config.json` → all the variable parts: product name and tagline, company data, colors, font, logos, page margins, PDF file name

Templates contain only the layout: texts come from placeholders such as `{{product.name}}` or `{{company.website}}`, filled in from `pdf.config.json`. Extra placeholders: `{{version}}` (`version` in `package.json`), `{{date}}` (current month), `{{page}}` (page number; the cover is page 1). A placeholder missing from the config stops the script with an error.

>**For another product, change only `pdf.config.json`**

Version: `version` in `package.json` is the only source. When releasing, create the tag `vX.Y.Z` with the same number: the PDF workflow fails if they differ.

On GitHub:
- `deploy.yml`: at each push on `main` runs `npm run build:full` and publishes site + PDF (the home "Download PDF" button points to it).
- `pdf.yml`: manual run (PDF in the run's *Artifacts*) or tag `v*` (PDF attached to the GitHub Release).
