// Writes public/quotation-pdf/<slug>.pdf from the /quotation/<slug> page's print stylesheet,
// so the "Download PDF" button serves a real file with selectable text.
//
//   npm run build && npm start            # in one terminal
//   npm run quotation:pdf -- jewellery    # in another
//
// Uses an installed Chrome/Chromium: set CHROME_PATH, or it tries the system Chrome.
// BASE_URL defaults to http://localhost:3000.
import { chromium } from 'playwright-core';
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { mkdirSync, readFileSync } from 'node:fs';

const slug = process.argv[2];
if (!slug) {
  console.error('usage: npm run quotation:pdf -- <slug>');
  process.exit(1);
}
const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const dir = path.join(root, 'public', 'quotation-pdf');
const out = path.join(dir, `${slug}.pdf`);
const base = process.env.BASE_URL || 'http://localhost:3000';
mkdirSync(dir, { recursive: true });

const browser = await chromium.launch(
  process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : { channel: 'chrome' },
);
const page = await browser.newPage();
await page.emulateMedia({ media: 'print', reducedMotion: 'reduce' });
const res = await page.goto(`${base}/quotation/${slug}`, { waitUntil: 'networkidle' });
if (!res || !res.ok()) {
  await browser.close();
  console.error(`/quotation/${slug} returned ${res ? res.status() : 'no response'}`);
  process.exit(1);
}
await page.evaluate(() => document.fonts.ready);
await page.pdf({ path: out, preferCSSPageSize: true, printBackground: true });
await browser.close();

const pages = (readFileSync(out, 'latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
console.log(`wrote ${path.relative(root, out)} (${pages} page${pages === 1 ? '' : 's'})`);
