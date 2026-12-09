// Generates the PDF guide from the already built site (npm run build).
// Starts the preview server, reads the page order from the sidebar menu,
// prints every page with Chromium (Playwright) and merges them into a single PDF,
// between a cover and a back cover, and adds header and footer (with the page number)
// to the content pages. HTML templates in scripts/pdf-templates/:
//   cover.html, back.html  full-page covers
//   page.html              header and footer, laid over every content page
//
// All the texts of covers, header and footer (product, company, colors, logos, margins, file name)
// are in pdf.config.json: for another product, change only that file.
// {{version}} comes from "version" in package.json, {{date}} is the current month and year,
// {{page}} is the page number (cover = page 1, as in the Word template).
//
// Usage: npm run pdf [-- output-path.pdf | -- folder/]   (default: fileName in pdf.config.json)
//        npm run build:full   builds the site and writes the PDF into dist/ (as the deploy does)
import { spawn } from 'node:child_process';
import { readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { PDFDocument } from 'pdf-lib';

const ROOT = new URL('../', import.meta.url);
const TEMPLATES = new URL('./pdf-templates/', import.meta.url);
const readJson = async (path) => JSON.parse(await readFile(new URL(path, ROOT), 'utf-8'));

const config = await readJson('pdf.config.json');
const pkg = await readJson('package.json');

const PORT = 4399; // dedicated port, does not clash with `npm run dev`
const BASE = `http://localhost:${PORT}`;
// Output: path given as argument; if it is a folder (ends with / or \, e.g. "dist/"),
// the file is written there with the name in pdf.config.json
const arg = process.argv[2];
const OUT = !arg ? config.fileName : /[\\/]$/.test(arg) ? arg + config.fileName : arg;

// Values available in the templates as {{key}} or {{group.key}}
const dataUri = async (path) => 'data:image/png;base64,' + (await readFile(new URL(path, ROOT))).toString('base64');
const values = {
  ...config,
  version: pkg.version,
  date: new Date().toLocaleDateString(config.dateLocale || 'en-GB', { month: 'long', year: 'numeric' }),
  logo: await dataUri(config.style.logo),
  headerLogo: await dataUri(config.style.headerLogo),
};

const escapeHtml = (v) => String(v).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' })[c]);
const lookup = (path, extra) => path.split('.').reduce((obj, key) => obj?.[key], { ...values, ...extra });

// Replaces the {{...}} placeholders of an HTML fragment
function fill(html, name, extra = {}) {
  return html.replace(/\{\{([\w.]+)\}\}/g, (_, path) => {
    const value = lookup(path, extra);
    if (value === undefined) throw new Error(`${name}: {{${path}}} is not defined in pdf.config.json`);
    return String(value).startsWith('data:') ? value : escapeHtml(value);
  });
}

// Prints HTML on A4 pages without margins and returns the PDF bytes
async function printHtml(page, html, background = true) {
  await page.setContent(html, { waitUntil: 'load' });
  return page.pdf({ format: 'A4', printBackground: background, margin: { top: 0, bottom: 0, left: 0, right: 0 } });
}

const readTemplate = (name) => readFile(new URL(name, TEMPLATES), 'utf-8');
const printTemplate = async (page, name) => printHtml(page, fill(await readTemplate(name), name));

// Header and footer for the given page numbers: one transparent A4 page each
async function printPageFrames(page, numbers) {
  const tpl = await readTemplate('page.html');
  const [before, sheet, after] = tpl.split(/<!-- \/?sheet -->/);
  if (after === undefined) throw new Error('page.html: missing <!-- sheet --> ... <!-- /sheet --> markers');
  const sheets = numbers.map((n) => fill(sheet, 'page.html', { page: n })).join('');
  return printHtml(page, fill(before, 'page.html') + sheets + fill(after, 'page.html'), false);
}

const isWin = process.platform === 'win32';
const server = spawn('npx', ['astro', 'preview', '--port', String(PORT), '--ignore-lock'],
  { stdio: 'ignore', shell: isWin, detached: !isWin });
// stops the server and all its child processes
const stop = () => {
  try {
    if (isWin) spawn('taskkill', ['/pid', String(server.pid), '/T', '/F']);
    else process.kill(-server.pid);
  } catch {}
};

async function waitForServer() {
  for (let i = 0; i < 60; i++) {
    try { if ((await fetch(BASE)).ok) return; } catch {}
    await new Promise((r) => setTimeout(r, 500));
  }
  throw new Error('Preview server is not responding');
}

try {
  await waitForServer();
  const browser = await chromium.launch();
  const page = await browser.newPage();

  // Page order = sidebar menu order
  await page.goto(`${BASE}/`);
  const first = await page.$eval('a[href^="/guide/"]', (a) => a.getAttribute('href'));
  await page.goto(BASE + first);
  const paths = await page.$$eval('nav.sidebar a[href^="/"]', (as) => [...new Set(as.map((a) => a.getAttribute('href')))]);

  const merged = await PDFDocument.create();
  const append = async (bytes) => {
    const doc = await PDFDocument.load(bytes);
    (await merged.copyPages(doc, doc.getPageIndices())).forEach((pg) => merged.addPage(pg));
  };

  await append(await printTemplate(page, 'cover.html'));
  for (const p of paths) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.emulateMedia({ media: 'print' });
    const bytes = await page.pdf({
      format: 'A4', printBackground: true,
      margin: config.pageMargins,
    });
    await append(bytes);
    console.log('✓', p);
  }
  await page.emulateMedia({ media: 'screen' });
  await append(await printTemplate(page, 'back.html'));

  // Header and footer on every page except the covers (first and last)
  const contentPages = merged.getPages().slice(1, -1);
  const frames = await PDFDocument.load(await printPageFrames(page, contentPages.map((_, i) => i + 2)));
  const embedded = await merged.embedPages(frames.getPages());
  contentPages.forEach((pg, i) => pg.drawPage(embedded[i]));

  await writeFile(OUT, await merged.save());
  console.log(`PDF created: ${OUT} (${paths.length} chapters, version ${values.version}, ${values.date})`);
  await browser.close();
} finally {
  stop();
}
