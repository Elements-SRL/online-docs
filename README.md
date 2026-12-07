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
| `npm run build` | Generates the static site in `dist/` |
| `npm run preview` | Serve `dist/` locally, same as will appear online |
| `npm run pdf` | Generates the `EMCR-User-Guide.pdf` (remember to run `npm run build` and (one time), `npx playwright install chromium`) |

## Structure

```
src/content/docs/
├── index.mdx                  → home page
└── guide/                     → one file per chapter (menu generated on folder structure)
src/assets/brand/              → Elements' logos (chiaro / scuro)
src/assets/guide/              → screenshots
src/styles/elements.css        → custom theme for Elements (colors and styles as legacy word doc)
scripts/pdf.mjs                → generation of PDF
astro.config.mjs               → title, menu, domain
public/CNAME                   → custom domain for GitHub Pages
.github/workflows/             → deploy.yml (publication) & pdf.yml (PDF)
```

- File `.md`: pure Markdown. File `.mdx`: Markdown + components (JSX) (es. `<Steps>`).
- `sidebar: order: N` Customize the menu order in the header.
- Callout: `:::tip`, `:::note`, `:::caution`, `:::danger` … `:::`