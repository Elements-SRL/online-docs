// Generates "EMCR-User-Guide.pdf" (or the path given as first argument) from the already built site (npm run build).
// Starts the preview server, reads the page order from the sidebar menu,
// prints every page with Chromium (Playwright) and merges them into a single PDF.
import { spawn } from 'node:child_process';
import { writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';
import { PDFDocument } from 'pdf-lib';

const PORT = 4399; // dedicated port, does not clash with `npm run dev`
const BASE = `http://localhost:${PORT}`;
const OUT = process.argv[2] || 'EMCR-User-Guide.pdf';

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
  for (const p of paths) {
    await page.goto(BASE + p, { waitUntil: 'networkidle' });
    await page.emulateMedia({ media: 'print' });
    const bytes = await page.pdf({
      format: 'A4', printBackground: true,
      margin: { top: '18mm', bottom: '18mm', left: '15mm', right: '15mm' },
    });
    const doc = await PDFDocument.load(bytes);
    (await merged.copyPages(doc, doc.getPageIndices())).forEach((pg) => merged.addPage(pg));
    console.log('✓', p);
  }
  await writeFile(OUT, await merged.save());
  console.log(`PDF created: ${OUT} (${paths.length} chapters)`);
  await browser.close();
} finally {
  stop();
}
