/**
 * Renders the app icon (public/icons/streiter.svg) into the PNG sizes of
 * public/icons with the Chromium of Playwright:
 *   node scripts/icons.mjs
 * Playwright is not a dependency of the app; it runs where it is installed
 * (in the Claude session it is). The maskable icon shows the same sign at
 * 80 % on the same ground, so the mask never cuts the sun or the sword.
 */
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';

// Loaded with require: the session's global Playwright is found that way.
const { chromium } = createRequire(import.meta.url)('playwright');

const out = new URL('../public/icons/', import.meta.url);
const svg = readFileSync(new URL('streiter.svg', out), 'utf8');
const inner = svg.replace('<svg ', '<svg x="51.2" y="51.2" width="409.6" height="409.6" ');
const maskable =
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" fill="#F6F4EF"/>${inner}</svg>`;

const jobs = [
  ['favicon-64.png', svg, 64],
  ['apple-touch-icon.png', svg, 180],
  ['icon-192.png', svg, 192],
  ['icon-512.png', svg, 512],
  ['icon-maskable-512.png', maskable, 512],
];

const browser = await chromium.launch();
for (const [file, source, size] of jobs) {
  const page = await browser.newPage({ viewport: { width: size, height: size }, deviceScaleFactor: 1 });
  const sized = source.replace('<svg ', `<svg width="${size}" height="${size}" `);
  await page.setContent(`<html><body style="margin:0">${sized}</body></html>`);
  await page.locator('svg').first().screenshot({ path: new URL(file, out).pathname });
  await page.close();
  console.log(file, size);
}
await browser.close();
