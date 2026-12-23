// Generates src/html/demos/<slug>.html for every component by running the real React example with <bef-*> tag emitters (see vite.gen.config.ts).
// Run: npx vite-node -c vite.gen.config.ts scripts/gen-html-demos.tsx [slug ...]
import * as React from 'react';
import fs from 'node:fs';
import { renderToStaticMarkup } from 'react-dom/server';
import { finish, notes } from './gen/tag';
import { format, tidyAttrs } from './gen/format';
import { buildManifest } from './html-manifest.mjs';
import { buildScript } from './gen/script';
import { exampleFiles } from './source.mjs';

// JSX in the examples compiles to __h(...) / __Fragment (see vite.gen.config.ts)
(globalThis as unknown as Record<string, unknown>).__h = React.createElement;
(globalThis as unknown as Record<string, unknown>).__Fragment = React.Fragment;

const manifest = buildManifest() as Record<string, [string, string]>;
const examples = exampleFiles();
const slugs = process.argv.slice(2).length ? process.argv.slice(2) : [...examples.keys()].filter((s) => s !== 'motion-hooks').sort(); // hooks only, so there is no tag to show
fs.mkdirSync('src/html/demos', { recursive: true });
const report: Record<string, string[]> = {};
for (const slug of slugs) {
  notes.dropped.clear(); notes.scripts.length = 0; notes.n = 0;
  try {
    // hand-written demos (for the few that cannot be generated, like 100,000 rows) win over the generated one
    const overrideFile = `src/html/overrides/${slug}.html`;
    if (fs.existsSync(overrideFile)) { fs.copyFileSync(overrideFile, `src/html/demos/${slug}.html`); continue; }
    const mod = await import(/* @vite-ignore */ `/${examples.get(slug)}`);
    const Demo = mod.default as React.ComponentType;
    let markup = tidyAttrs(finish(renderToStaticMarkup(<Demo />)));
    const flags = [] as string[];
    let script = '';
    if (notes.scripts.length) {
      const built = await buildScript(slug, notes.scripts, manifest);
      flags.push(...built.flags);
      script = built.html;
      // ids were only added for tags that need script; drop the ones that ended up unused
      markup = markup.replace(/ id="(g\d+)"/g, (all, id) => (built.usedIds.has(id) ? all : ''));
    }
    const glueFile = `src/html/glue/${slug}.html`;
    const glue = fs.existsSync(glueFile) ? '\n' + fs.readFileSync(glueFile, 'utf8').trim() : '';
    const html = format(markup) + (script ? '\n' + script : '') + glue;
    fs.writeFileSync(`src/html/demos/${slug}.html`, html.replace(/\n+$/, '') + '\n');
    if (flags.length) report[slug] = flags;
  } catch (e) {
    report[slug] = [`ERROR ${(e as Error).message.slice(0, 120)}`];
  }
}
fs.writeFileSync('scripts/gen/report.json', JSON.stringify(report, null, 1));
console.log(`generated ${slugs.length}, ${Object.keys(report).length} need attention`);
