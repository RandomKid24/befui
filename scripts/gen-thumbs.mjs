// Photographs every component demo for the index cards, and every block and dashboard (block-<slug>), once per theme: public/thumbs/<slug>-light.webp and -dark.webp.
// Needs the dev server and cwebp. Run: node scripts/gen-thumbs.mjs [url] [slug ...]
import { chromium } from '@playwright/test';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, readFileSync, rmSync } from 'node:fs';

const [url = 'http://localhost:3010', ...only] = process.argv.slice(2);
const slugs = only.length ? only : JSON.parse(readFileSync('public/r/index.json', 'utf8')).map((i) => i.name);
mkdirSync('public/thumbs', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 448, height: 280 }, deviceScaleFactor: 2, reducedMotion: 'reduce' });
await page.goto(`${url}/thumb/${slugs[0]}`);
for (const slug of slugs) {
  const screen = slug.startsWith('block:');
  await page.setViewportSize(screen ? { width: 1360, height: 860 } : { width: 448, height: 280 });
  await page.evaluate((s) => { history.pushState(null, '', `/thumb/${s}`); dispatchEvent(new PopStateEvent('popstate')); }, slug);
  const el = await page.waitForSelector(`[data-thumb="${slug}"][data-missing], [data-thumb="${slug}"] [data-ready]`, { state: 'attached', timeout: 15000 });
  if (await el.getAttribute('data-missing') !== null) continue;
  // a sign-in form is lost in a wide picture: step closer until the page fills most of the frame. A dashboard always gets its wide layout.
  if (screen && !existsSync(`src/dashboards/${slug.slice(6)}.tsx`)) for (const w of [1360, 1080, 860, 700]) {
    await page.setViewportSize({ width: w, height: Math.round(w * 860 / 1360) });
    await page.waitForTimeout(120);
    if (await page.evaluate(() => Math.max(...[...document.querySelectorAll('[data-ready] *')].filter((e) => !e.children.length).map((e) => e.getBoundingClientRect().bottom)) > innerHeight * 0.8)) break;
  }
  for (const mode of ['light', 'dark']) {
    await page.evaluate((d) => document.documentElement.classList.toggle('dark', d), mode === 'dark');
    await page.waitForTimeout(700); // charts and counters settle
    const png = `public/thumbs/${slug.replace(':', '-')}-${mode}.png`;
    await page.screenshot({ path: png });
    execFileSync('cwebp', ['-quiet', '-q', '55', ...(screen ? ['-resize', '1020', '0'] : []), png, '-o', png.replace('.png', '.webp')]);
    rmSync(png);
  }
}
await browser.close();
console.log('thumbs done');
