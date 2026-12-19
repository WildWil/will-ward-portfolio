// node scripts/make-pictures.mjs
// Redraws the share picture (public/og.jpg) and every icon size from public/favicon.svg.
// Needs Chrome and ImageMagick on this computer. Run it after changing favicon.svg or share-picture.html.
import { chromium } from 'playwright';
import { execFileSync } from 'node:child_process';
import { readFileSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';

// a real folder path: .pathname would turn a space in the repo's folder name into %20 and write the pictures somewhere else
const root = fileURLToPath(new URL('..', import.meta.url));
const browser = await chromium.launch({ channel: 'chrome' });

const share = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await share.goto(pathToFileURL(`${root}scripts/share-picture.html`).href);
await share.evaluate(() => document.fonts.ready);
// a font file that moved would quietly draw the headline in Times, so stop instead
const missing = await share.evaluate(() => [
  ...[...document.fonts].filter((f) => f.status !== 'loaded').map((f) => `font ${f.family}`),
  ...[...document.images].filter((i) => !i.naturalWidth).map((i) => `picture ${i.getAttribute('src')}`),
]);
if (missing.length) { await browser.close(); throw new Error(`share-picture.html could not load: ${missing.join(', ')}`); }
const tmp = mkdtempSync(`${tmpdir()}/pictures-`);
await share.screenshot({ path: `${tmp}/og.png` });
execFileSync('magick', [`${tmp}/og.png`, '-strip', '-quality', '86', `${root}public/og.jpg`]);

// Icons. Phones round the corners themselves, so the big ones are drawn as a full square.
const svg = readFileSync(`${root}public/favicon.svg`, 'utf8');
const icon = async (file, size, square) => {
  const page = await browser.newPage({ viewport: { width: size, height: size } });
  await page.setContent(`<style>html,body{margin:0;background:transparent}svg{display:block;width:${size}px;height:${size}px}</style>${square ? svg.replace('rx="14"', 'rx="0"') : svg}`);
  await page.screenshot({ path: file, omitBackground: true });
  await page.close();
};
await icon(`${root}public/favicon-96x96.png`, 96, false);
await icon(`${root}public/apple-touch-icon.png`, 180, true);
await icon(`${root}public/web-app-manifest-192x192.png`, 192, true);
await icon(`${root}public/web-app-manifest-512x512.png`, 512, true);
for (const s of [16, 32, 48]) await icon(`${tmp}/${s}.png`, s, false);
execFileSync('magick', [`${tmp}/16.png`, `${tmp}/32.png`, `${tmp}/48.png`, `${root}public/favicon.ico`]);

await browser.close();
rmSync(tmp, { recursive: true });
console.log('made public/og.jpg and the icons');
