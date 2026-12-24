// After `vite build`: writes the finished HTML of every address into dist/, so a page can be read before any script runs, and by
// search engines and link previews. Also 404.html, sitemap.xml and robots.txt. Run: node scripts/prerender.mjs [dist] [server build]
import { mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const SITE = 'https://befui.vercel.app';
const [dist = 'dist', server = 'node_modules/.befui-server'] = process.argv.slice(2);
const { pages, render } = await import(pathToFileURL(resolve(server, 'entry-server.js')).href);
const template = readFileSync(`${dist}/index.html`, 'utf8');
const manifest = JSON.parse(readFileSync(`${dist}/.vite/manifest.json`, 'utf8'));
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** The scripts a page needs besides the first one, so the browser asks for them at once instead of one after the other. */
const PAGE = { '': ['home/landing'], docs: ['pages/getting-started'], components: ['pages/component-page', 'pages/components-index'], groups: ['pages/components-index'], blocks: ['pages/screens'], dashboards: ['pages/screens'], view: ['pages/screens'], recipes: ['pages/recipes-page'], html: ['docs/platform', 'pages/html-page'], flutter: ['docs/platform', 'pages/flutter-page'], ai: ['pages/ai-page'], changelog: ['pages/changelog-page'], icons: ['pages/icons-page'], fonts: ['pages/fonts-page'], themes: ['pages/themes-page'] };
const entry = Object.values(manifest).find((c) => c.isEntry);
const font = `<link rel="preload" as="font" type="font/woff2" crossorigin href="/${entry.assets.find((a) => /onest-latin-(?!ext)/.test(a))}">`; // the text font, before the stylesheet asks for it
function scripts(path) {
  const [, section, slug] = path.split('/');
  const wanted = PAGE[section] ?? [];
  const seen = new Set([entry.file]);
  const walk = (key) => { const c = manifest[key]; if (!c || seen.has(c.file)) return; seen.add(c.file); c.imports?.forEach(walk); };
  for (const w of wanted.length > 1 && section ? [wanted[slug ? 0 : 1]] : wanted) {
    // a page whose code other pages use too is listed by its name only
    const key = manifest[`src/site/${w}.tsx`] ? `src/site/${w}.tsx` : Object.keys(manifest).find((k) => k.startsWith(`_${w.split('/')[1]}-`) && k.endsWith('.js'));
    if (!key) throw new Error(`prerender: src/site/${w}.tsx is not in the build. Update PAGE in this file.`);
    walk(key);
  }
  walk('src/components/ui/overlays/tooltip.tsx');
  // the source, example and props of one component or screen come from its registry file
  const item = slug && (['components', 'html', 'flutter'].includes(section) ? slug : ['blocks', 'dashboards'].includes(section) ? `block-${slug}` : '');
  return [...seen].slice(1).map((f) => `<link rel="modulepreload" fetchpriority="low" crossorigin href="/${f}">`).join('') + (item ? `<link rel="preload" as="fetch" crossorigin href="/r/${item}.json">` : '');
}

const swap = (html, find, to) => { if (!find.test(html)) throw new Error(`prerender: index.html has no ${find}`); return html.replace(find, () => to); };
function page(p, body) {
  const image = p.image && `${SITE}/${p.image}`, title = esc(p.title), about = esc(p.description);
  let html = swap(template, /<title>.*?<\/title>/s, `<title>${title}</title>${p.path ? `<link rel="canonical" href="${SITE}${p.sameAs ?? p.path}">` : ''}${p.sameAs || !p.path ? '<meta name="robots" content="noindex">' : ''}`);
  html = swap(html, /<meta name="description"[^>]*>/, `<meta name="description" content="${about}">`);
  if (p.path !== '/') {
    html = swap(html, /<meta property="og:title"[^>]*>/, `<meta property="og:title" content="${title}">`);
    html = swap(html, /<meta property="og:description"[^>]*>/, `<meta property="og:description" content="${about}">`);
    if (image) for (const m of ['property="og:image"', 'name="twitter:image"']) html = swap(html, new RegExp(`<meta ${m}[^>]*>`), `<meta ${m} content="${image}">`);
  }
  html = swap(html, /<script type="module"/, '<script type="module" fetchpriority="low"'); // the page is readable and its links work without scripts, so text, font and pictures go first
  html = swap(html, /<\/head>/, `${font}${scripts(p.path)}</head>`);
  return swap(html, /<div id="root"><\/div>/, `<div id="root">${body}</div>`);
}

const started = Date.now();
let bytes = 0;
for (const p of pages) {
  const html = page(p, await render(p.path));
  const file = `${dist}${p.path === '/' ? '' : p.path}/index.html`;
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
  bytes += html.length;
}
writeFileSync(`${dist}/404.html`, page({ path: '', title: 'Page not found · befui', description: 'That page does not exist.' }, await render('/not-found')).replace('<div id="root">', '<div id="root" data-404>'));
writeFileSync(`${dist}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages.filter((p) => !p.sameAs).map((p) => `<url><loc>${SITE}${p.path}</loc></url>`).join('\n')}\n</urlset>\n`);
writeFileSync(`${dist}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${SITE}/sitemap.xml\n`);
rmSync(`${dist}/.vite`, { recursive: true });
console.log(`prerender: ${pages.length} pages, ${(bytes / 1e6).toFixed(1)} MB, ${((Date.now() - started) / 1000).toFixed(1)} s`);
process.exit(0); // a page may leave a timer running
