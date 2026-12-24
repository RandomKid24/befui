// Builds public/r/*.json: one self-contained file per component and block, plus index.json.
// The CLI (bin/befui.mjs) reads these. Dependencies come from each file's real imports.
import { existsSync, mkdirSync, readFileSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { exampleFiles, published, registryText, screenFiles, screenParts, uiFiles } from './source.mjs';
import { RAW, jobsOf, readApi, writeAiDocs } from './ai-docs.mjs';
import { hasDirective, needsClient } from './use-client.mjs';

// Next.js App Router: a component with state, context, Radix, handlers or browser globals must say 'use client'.
const lacking = [...uiFiles().values(), ...screenFiles().values()].filter((path) => { const src = readFileSync(path, 'utf8'); return needsClient(src) && !hasDirective(src); });
if (lacking.length) throw new Error(`Missing 'use client' in: ${lacking.join(', ')}. Run node scripts/add-use-client.mjs`);

const out = 'public/r';

const reg = registryText();
const info = {};
for (const [, slug, name, cat, desc, rest] of reg.matchAll(/^\s*m\('([^']+)', '([^']+)', '([^']+)', '((?:[^'\\]|\\.)*)'(.*)$/gm)) info[`ui/${slug}`] = { name, group: cat, description: desc.replace(/\\'/g, "'"), keywords: [...(/keywords: \[([^\]]*)\]/.exec(rest)?.[1] ?? '').matchAll(/'((?:[^'\\]|\\.)*)'/g)].map((x) => x[1]) };
info['ui/icons'] = { name: 'Icons', group: 'Display', description: 'Every befui icon as a React component, drawn on one grid. They follow the text colour and size, and can redraw on hover.', keywords: ['icon', 'svg', 'symbol'] };
for (const [, slug, name, module, desc] of reg.matchAll(/slug: '([^']+)', name: '([^']+)', module: '([^']+)', description: '((?:[^'\\]|\\.)*)'/g)) info[`blocks/${slug}`] = { name, group: module, description: desc.replace(/\\'/g, "'") };

// Changelog: src/registry/changelog.json is the source for the docs page and CHANGELOG.md. Every slug must exist.
const releases = JSON.parse(readFileSync('src/registry/changelog.json', 'utf8'));
const nameOf = (slug) => (slug.startsWith('block:') ? info[`blocks/${slug.slice(6)}`] : info[`ui/${slug}`])?.name;
for (const r of releases) for (const e of r.entries) for (const slug of e.slugs ?? []) if (!nameOf(slug)) throw new Error(`changelog ${r.version}: unknown component "${slug}"`);

// everything above is checked before the old files go
rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });

const useIt = (r) => {
  const slugs = [...new Set(r.entries.flatMap((e) => e.slugs ?? []))];
  return slugs.length ? `\n\`\`\`bash\nnpx github:RandomKid24/befui add ${slugs.join(' ')} --force\nnpx github:RandomKid24/befui update\n\`\`\`\n` : '';
};
writeFileSync('CHANGELOG.md', `# Changelog

All notable changes to befui. Versions follow [semver](https://semver.org): new components are minor releases, breaking prop changes are major. The same list, with links to each component, is on the docs site under Changelog.
(Generated from src/registry/changelog.json by \`npm run registry:build\`. Edit the JSON, not this file.)

Each release ends with a command that copies its components into your app. \`--force\` replaces your copies of them **and of every component they depend on**, so commit first, or swap \`add\` for \`diff\` and drop \`--force\` to compare without changing anything. \`update\` adds any new animations to your \`index.css\`. The command always fetches the latest version of each file.

${releases.map((r) => `## ${r.version} - ${r.date}\n\n${r.title}\n\n${r.entries.map((e) => `- **${e.kind[0].toUpperCase()}${e.kind.slice(1)}:** ${e.text}${e.slugs?.length ? ` (${e.slugs.map(nameOf).join(', ')})` : ''}`).join('\n')}\n${useIt(r)}`).join('\n')}`);

const HELPERS = new Set(['react', 'react-dom', 'clsx', 'tailwind-merge', 'class-variance-authority']);

function analyse(src) {
  const deps = new Set();
  const requires = new Set();
  for (const [, spec] of src.matchAll(/from '([^']+)'/g)) {
    const ui = spec.match(/^(?:@\/components\/ui|\.)\/([\w-]+)$/);
    const screen = spec.match(/^@\/(?:blocks|dashboards)\/([\w-]+)$/);
    if (ui) requires.add(ui[1]);
    else if (screen) requires.add(`block:${screen[1]}`);
    else if (!spec.startsWith('.') && !spec.startsWith('@/') && !HELPERS.has(spec)) deps.add(spec);
  }
  return { deps: [...deps].sort(), requires: [...requires].sort() };
}

const items = [];
const docs = [];
const examples = exampleFiles();
for (const [kind, sources, prefix] of [['ui', uiFiles(), ''], ['blocks', screenFiles(), 'block:']]) {
  for (const [slug, file] of sources) {
    const text = readFileSync(file, 'utf8');
    const content = kind === 'ui' ? published(text) : text.replaceAll("'@/dashboards/", "'@/blocks/"); // in an app every screen lands in blocks/
    const meta = info[`${kind}/${slug}`] ?? { name: slug, group: kind, description: '' };
    const parts = kind === 'ui' ? [] : screenParts(slug).map((f) => ({ path: f.slice(4), content: readFileSync(f, 'utf8') }));
    const a = analyse([content, ...parts.map((p) => p.content)].join('\n'));
    const entry = {
      name: `${prefix}${slug}`,
      title: meta.name,
      group: meta.group,
      description: meta.description,
      deps: a.deps,
      requires: a.requires,
      files: [{ path: `${kind === 'ui' ? 'components/ui' : 'blocks'}/${slug}.tsx`, content }, ...parts],
    };
    const exportsList = [...content.matchAll(/^export (?:async )?(?:function|const|class) (\w+)/gm)].map((m) => m[1]);
    let example = '';
    if (kind === 'ui' && examples.has(slug)) example = readFileSync(examples.get(slug), 'utf8'); // blocks have no separate example
    if (slug === 'icons') example = `import { SearchIcon, ArrowRightIcon } from '@/components/ui/icons';\n\n<SearchIcon />                 // 16px, follows text color, static\n<SearchIcon className="size-6" />\n<ArrowRightIcon draw />        // opt-in: redraws on hover\n<SearchIcon weight={2.5} />     // heavier stroke\n\n// All ${exportsList.filter((e) => /^[A-Z]/.test(e) && e !== 'icons').length} icons: ${exportsList.filter((e) => /^[A-Z]/.test(e)).join(', ')}`;
    let htmlExample = '';
    try { htmlExample = readFileSync(`src/html/demos/${slug}.html`, 'utf8').trim(); } catch { /* blocks and the odd component have none */ }
    const tag = (n) => `bef-${n.replace(/([a-z0-9])([A-Z])/g, '$1-$2').replace(/([A-Z])([A-Z][a-z])/g, '$1-$2').toLowerCase()}`;
    const api = readApi(content, slug);
    const tags = htmlExample ? exportsList.filter((e) => /^[A-Z]/.test(e)).map(tag) : [];
    writeFileSync(`${out}/${prefix.replace(':', '-')}${slug}.json`, JSON.stringify({ ...entry, exports: exportsList, example: example.trim(), props: api.props, ...(htmlExample && { htmlExample, tags }) }));
    docs.push({ ...entry, kind, exports: exportsList, example, tags, ...api });
    // a screen has no keywords of its own: it is found by what it is and by the jobs it is listed under
    const keywords = kind === 'ui' ? meta.keywords ?? [] : [file.includes('/dashboards/') ? 'dashboard' : 'page', 'screen', ...jobsOf(entry.name)];
    items.push({ name: entry.name, title: entry.title, group: entry.group, description: entry.description, ...(keywords.length && { keywords }) });
  }
}

// Flutter: the widgets in flutter/lib/befui are added to the same registry. flutter-theme / flutter-core / flutter-icons are the shared files; each component's JSON gets a `flutter` object.
const FL = 'flutter/lib/befui';
const SHARED = { theme: 'Theme and colours', core: 'Core helpers', icons: 'Icons' };
const flutterItems = [];
if (existsSync(FL)) {
  const dartRequires = (src, self) => [...src.matchAll(/^import '([\w]+)\.dart';/gm)].map((m) => m[1]).filter((n) => n !== self).map((n) => (SHARED[n] ? `flutter-${n}` : n.replace(/_/g, '-')));
  for (const f of readdirSync(FL).filter((x) => x.endsWith('.dart')).sort()) {
    const base = f.replace(/\.dart$/, '');
    const content = readFileSync(`${FL}/${f}`, 'utf8');
    const requires = [...new Set(dartRequires(content, base))].sort();
    if (SHARED[base]) {
      writeFileSync(`${out}/flutter-${base}.json`, JSON.stringify({ name: `flutter-${base}`, title: SHARED[base], requires, files: [{ path: `befui/${f}`, content }] }));
      continue;
    }
    const slug = base.replace(/_/g, '-');
    const file = `${out}/${slug}.json`;
    if (!existsSync(file)) { console.warn(`flutter: no React component named ${slug}, skipped`); continue; }
    let example = '';
    try { example = readFileSync(`flutter/lib/examples/${base}.dart`, 'utf8').trim().replace(/'\.\.\/befui\//g, "'befui/"); } catch { /* no example yet */ } // the gallery lives one folder away from befui/; in an app the path is whatever suits the file
    const j = JSON.parse(readFileSync(file, 'utf8'));
    const classes = [...content.matchAll(/^(?:abstract |final )?class (Bef\w+)/gm)].map((m) => m[1]);
    j.flutter = { files: [{ path: `befui/${f}`, content }], requires, classes, example };
    writeFileSync(file, JSON.stringify(j));
    flutterItems.push({ slug, title: j.title, group: j.group, description: j.description, ...j.flutter });
  }
  for (const it of items) if (flutterItems.some((x) => x.slug === it.name)) it.flutter = true;
}

// The docs site lists "copy these files" and what a screen is built with from real imports, not hand-kept metadata (they drifted: 29 components were missing icons).
writeFileSync('src/registry/requires.json', JSON.stringify(Object.fromEntries(docs.map((d) => [d.name, d.requires]).sort(([a], [b]) => a.localeCompare(b))), null, 2) + '\n');
// The "New" ones on the docs site, newest first. A component is as new as the oldest release that lists it under "added" (the hand-kept list missed seven).
const born = new Map();
releases.forEach((r, i) => r.entries.forEach((e) => e.kind === 'added' && e.slugs?.forEach((s) => info[`ui/${s}`] && born.set(s, i))));
writeFileSync('src/registry/newest.json', JSON.stringify([...born].sort((a, b) => a[1] - b[1]).slice(0, 25).map(([s]) => s)) + '\n');
// The props tables of the docs site, loaded when a component page opens. Screens are not in it.
writeFileSync('src/registry/props.json', JSON.stringify(Object.fromEntries(docs.filter((d) => d.kind === 'ui').map((d) => [d.name, d.props]))));
writeFileSync(`${out}/index.json`, JSON.stringify(items));
// Theme presets: read by `befui init --theme` and the docs Themes page.
writeFileSync(`${out}/themes.json`, JSON.stringify(JSON.parse(readFileSync('src/registry/themes.json', 'utf8'))));
writeFileSync(`${out}/init.json`, JSON.stringify({
  name: 'init',
  deps: ['clsx', 'tailwind-merge', 'class-variance-authority', 'tailwindcss', '@tailwindcss/vite'],
  files: [
    { path: 'lib/utils.ts', content: readFileSync('src/lib/utils.ts', 'utf8') },
    { path: 'index.css', content: readFileSync('src/index.css', 'utf8') },
  ],
}));

// Agent-facing docs: see ai-docs.mjs.
const ui = docs.filter((d) => d.kind === 'ui');
const bl = docs.filter((d) => d.kind === 'blocks');
const iconNames = [...readFileSync('src/components/ui/icons.tsx', 'utf8').matchAll(/^export const (\w+Icon) = make/gm)].map((m) => m[1]);
const ORDER = [...readFileSync('src/registry/meta.ts', 'utf8').matchAll(/^  (\w+): \{ about/gm)].map((m) => m[1]); // the groups, in the order the site shows them
const rank = (g) => (ORDER.includes(g) ? ORDER.indexOf(g) : ORDER.length);
const byGroup = [...ui].sort((x, y) => rank(x.group) - rank(y.group) || x.name.localeCompare(y.name));
// README: the component catalog and the headline counts come from the registry so they cannot drift (CI fails if they do).
const catalog = ORDER.concat([...new Set(ui.map((d) => d.group))].filter((g) => !ORDER.includes(g)))
  .map((g) => ({ g, list: byGroup.filter((d) => d.group === g) }))
  .filter((x) => x.list.length)
  .map((x) => `<details>\n<summary><b>${ORDER.includes(x.g) ? x.g : 'Other'}</b> (${x.list.length})</summary>\n\n${x.list.map((d) => `\`${d.name}\``).join(' · ')}\n\n</details>`)
  .join('\n\n');
const readmeOld = readFileSync('README.md', 'utf8');
const icons = iconNames.length;
let readmeNew = readmeOld;
for (const [pattern, text] of [
  [/<!-- components:start -->[\s\S]*<!-- components:end -->/, `<!-- components:start -->\n### Components (${ui.length})\n\n${catalog}\n<!-- components:end -->`],
  [/<!-- blocks:start -->[\s\S]*<!-- blocks:end -->/, `<!-- blocks:start -->\n### Blocks (${bl.length})\n\nFull screens built from the components, with mock data you swap for your own API.\n\n| Block | Module | What it is |\n|---|---|---|\n${bl.map((d) => `| \`${d.name}\` | ${d.group} | ${d.description.replace(/\|/g, '\\|')} |`).join('\n')}\n<!-- blocks:end -->`],
  [/\d+ copy-paste React components, \d+ hand-drawn icons and \d+ full-page blocks/, `${ui.length - 1} copy-paste React components, ${icons} hand-drawn icons and ${bl.length} full-page blocks`],
  [/Plus \*\*\d+ Flutter widgets\*\*/, `Plus **${flutterItems.length} Flutter widgets**`],
  [/### Use in Flutter \(\d+ widgets\)/, `### Use in Flutter (${flutterItems.length} widgets)`],
  [/\d+ icons on one grid/, `${icons} icons on one grid`],
  [/### \d+ icons, drawn by us/, `### ${icons} icons, drawn by us`],
  [/Icons page with \d+ icons/, `Icons page with ${icons} icons`],
  [/### Icons \(\d+\)/, `### Icons (${icons})`],
]) {
  // A silent no-op here would let the README drift again, so a reworded line is an error, not a skip.
  if (!pattern.test(readmeNew)) throw new Error(`README.md has no text matching ${pattern}. Restore it, or update the pattern in scripts/build-registry.mjs.`);
  readmeNew = readmeNew.replace(pattern, () => text);
}
if (readmeNew !== readmeOld) writeFileSync('README.md', readmeNew);
// COMPONENTS.md: every component and block in one readable list, with which platforms have it. Generated, so it cannot drift.
{
  const fl = new Set(flutterItems.map((x) => x.slug));
  const cell = (d) => d.description.replace(/\|/g, '\\|').replace(/\n/g, ' ');
  const groups = ORDER.concat([...new Set(ui.map((d) => d.group))].filter((g) => !ORDER.includes(g)));
  const htmlCount = ui.filter((d) => existsSync(`src/html/demos/${d.name}.html`)).length;
  const md = [
    '# Components',
    '',
    `Every befui component and block. **${ui.length} React components**, **${htmlCount} with an HTML tag** (\`<bef-*>\`), **${flutterItems.length} Flutter widgets**, and **${bl.length} page blocks**.`,
    '(Generated from the registry by `npm run registry:build`. Do not edit by hand.)',
    '',
    'Install a React component with `npx github:RandomKid24/befui add <name>`, the Flutter version with `npx github:RandomKid24/befui add <name> --flutter`.',
    '',
    ...groups.flatMap((g) => {
      const list = byGroup.filter((d) => d.group === g);
      if (!list.length) return [];
      return [
        `## ${ORDER.includes(g) ? g : 'Other'} (${list.length}, ${list.filter((d) => fl.has(d.name)).length} on Flutter)`,
        '',
        '| Component | What it is | HTML | Flutter |',
        '|---|---|:-:|:-:|',
        ...list.map((d) => `| \`${d.name}\` | ${cell(d)} | ${existsSync(`src/html/demos/${d.name}.html`) ? '✓' : ''} | ${fl.has(d.name) ? '✓' : ''} |`),
        '',
      ];
    }),
    `## Blocks (${bl.length})`,
    '',
    'Full screens built from the components, with mock data you swap for your own API.',
    '',
    '| Block | Module | What it is |',
    '|---|---|---|',
    ...bl.map((d) => `| \`${d.name.replace(/^block:/, '')}\` | ${d.group} | ${cell(d)} |`),
    '',
  ].join('\n');
  writeFileSync('COMPONENTS.md', md);
}
const ai = writeAiDocs({
  docs, flutterItems, order: ORDER, out,
  dashboards: new Set(Object.keys(info).filter((k) => existsSync(`src/dashboards/${k.replace('blocks/', '')}.tsx`)).map((k) => k.replace('blocks/', ''))),
  design: readFileSync('scripts/design-rules.md', 'utf8').trim(),
  guides: JSON.parse(readFileSync('src/registry/chart-guides.json', 'utf8')),
});
// HTML/htmx build: tags, prop rules and the example from src/html/demos for every component
const htmlRules = `# befui for HTML and htmx

> Every befui component is a custom element in a plain HTML page: one CSS file and one script, no React in your app. Build them with \`npm run build:html\` (dist/html/befui.css and befui.js).

\`\`\`html
<link rel="stylesheet" href="/befui.css">
<script type="module" src="/befui.js"></script>
<bef-button variant="soft">Save</bef-button>
\`\`\`

## Rules
- Tag = \`bef-\` + kebab-case export name: Button -> <bef-button>, DataTable -> <bef-data-table>, DialogTrigger -> <bef-dialog-trigger>. Icons too: <bef-home-icon>.
- Props are attributes in kebab-case (default-value, as-child). A bare attribute is true. Strings are the default.
- JSON props use a colon: :value="40", :items='[{"id":"a","title":"T"}]'. Inside that JSON, a string that starts with a tag becomes content: {"icon":"<bef-home-icon></bef-home-icon>"}. A string like "~2026-12-31" becomes a Date.
- A child with slot="name" becomes the prop \`name\` (<bef-button slot="action">Undo</bef-button>). Other children are the component's children.
- Dates as plain attributes: ~to="2026-12-31T09:00", ~selected="now", ~at="now-14m" (also as "~now-14m" strings inside :json).
- Callbacks: emit="value-change open-change" fires bubbling events bef:value-change and bef:open-change (value in event.detail). The tag also writes the new value back to itself (:value, :open...), so controlled components work with no script; set :open="true" to open a controlled dialog.
- Props that are functions or JSX (render, columns, onSubmit, onApply) cannot be attributes: set them from a <script type="module">, element.props = { columns: [...], onSubmit: fn }. It also works on a tag inside another tag, and attribute changes on nested tags redraw them. A render function can return markup: befui.h('bef-badge', { variant: 'success' }, 'Active') or an HTML string.
- Content React draws outside the tag (dialogs, menus, sheets) is not inside it in the DOM: use befui.on(el, 'click', (e) => ...) for page-level listeners that go away with el.
- Always load befui.js as <script type="module">.
- style works on the outer tag. Do not invent Tailwind classes in HTML (they are not in the CSS); use inline style for layout.
- Works with htmx: elements added by a swap upgrade by themselves and hx-* attributes inside are processed. Radix inputs submit with the surrounding <form>.
- Dark mode: the dark class on <html>. Theme: the same CSS variables (--primary, ...).
- window.befui.toast.success('Saved') shows a toast when <bef-toaster> is on the page.

# Examples
`;
const demoDir = 'src/html/demos';
const htmlExamples = existsSync(demoDir) ? ui.filter((d) => existsSync(`${demoDir}/${d.name}.html`)).map((d) => `## ${d.title} (${d.name})\n${d.description}\n\`\`\`html\n${readFileSync(`${demoDir}/${d.name}.html`, 'utf8').trim()}\n\`\`\`\n`).join('\n') : '';
writeFileSync('public/llms-html.txt', htmlRules + '\n' + htmlExamples);
writeFileSync(`${out}/html.md`, htmlRules.replace(/\n# Examples\n$/, ''));
// Flutter (Android and iOS): rules plus every widget's example, for AI tools and for people.
const flutterRules = `# befui for Flutter

> The befui components as Flutter widgets for Android and iOS: the same design as the React ones (same colour tokens, radii, sizes, dark mode and ten palettes). Copy-paste: the CLI puts one Dart file per widget in your app, where you edit it like any other file. No package to depend on, no Tailwind, no React.

## Setup
- \`npx github:RandomKid24/befui add button --flutter\` copies \`lib/befui/button.dart\` plus the shared files it needs (\`theme.dart\`, \`core.dart\`, \`icons.dart\`). Several names are allowed. Run it in the folder with your \`pubspec.yaml\`.
- Wire the theme once, in your \`MaterialApp\`: \`theme: BefTheme.data()\`, \`darkTheme: BefTheme.data(brightness: Brightness.dark)\`, \`themeMode: ThemeMode.system\`. Pick a palette with \`BefTheme.data(palette: BefPalette.rose)\` (blue, indigo, violet, rose, red, emerald, teal, amber, orange, slate).
- Browse every widget with its example: ${RAW}/llms-flutter.txt (this file) or the Flutter section on each component page of the docs site.

## Rules
- Widgets are named \`Bef<Name>\` (BefButton, BefBadge) and their props mirror the React ones: \`variant\`, \`size\`, \`shape\` are enums (\`BefButtonVariant.soft\`), \`loading\`, \`onPressed\`.
- Colours come from the theme, never hard-coded: \`context.bef.primary\`, \`context.bef.mutedForeground\`, \`context.bef.border\` (same names as the CSS variables, camelCased). Text: \`BefText.style(context, size: 14, weight: FontWeight.w500)\`. Radii: \`BefRadius.md\`.
- Icons are our own set, painted without any package: \`BefIcon(BefIcons.search, size: 16)\`. Do not add an icon package.
- The font is Inter. Add it with google_fonts or as an asset and pass \`fontFamily\` to \`BefTheme.data\`; without it the platform font is used and everything still works.
- Edit the copied files freely. To get the latest version of one: \`add <name> --flutter --force\` (overwrites your edits).
- Need a widget that has no Flutter version yet? Say so rather than rebuilding it from Material defaults: the design would drift from the React and web versions.

## Widgets
`;
const flutterBody = flutterItems.map((w) => `### ${w.title} (\`${w.slug}\`)\n${w.description}\n- Add: \`npx github:RandomKid24/befui add ${w.slug} --flutter\`\n- Import: \`import 'befui/${w.slug.replace(/-/g, '_')}.dart';\` (classes: ${w.classes.join(', ')})\n${w.requires.length ? `- Also copies: ${w.requires.map((r) => (r.startsWith('flutter-') ? r.slice(8) + '.dart' : r.replace(/-/g, '_') + '.dart')).join(', ')}\n` : ''}${w.example ? `\nExample:\n\n\`\`\`dart\n${w.example}\n\`\`\`\n` : ''}`).join('\n');
writeFileSync('public/llms-flutter.txt', flutterRules + '\n' + flutterBody);
writeFileSync(`${out}/agents-flutter.md`, `## UI components (befui for Flutter)

This app uses [befui](https://github.com/RandomKid24/befui) for Flutter: copy-paste widgets (one Dart file each, in \`lib/befui/\`) with the same design as the befui React components.

Rules:
- Before building any UI, check whether a befui widget exists: ${RAW}/llms-flutter.txt (every widget with a working example). Browse them on the docs site too, in the Flutter section of each component page.
- Add a widget with the CLI, never by retyping it: \`npx github:RandomKid24/befui add <name> --flutter\` (run in the folder with pubspec.yaml). It also copies the shared \`theme.dart\`, \`core.dart\` and \`icons.dart\` when needed.
- Theme once in MaterialApp: \`theme: BefTheme.data()\`, \`darkTheme: BefTheme.data(brightness: Brightness.dark)\`. Read colours with \`context.bef.primary\` (never hard-code colours), text with \`BefText.style(context, size: 14)\`, icons with \`BefIcon(BefIcons.search)\`.
- If a befui MCP server is connected, use \`get_component\` with \`format: "flutter"\` and \`get_flutter_rules\` instead of guessing.
- Edit the copied files freely. \`add <name> --flutter --force\` overwrites local edits.
`);
// The sizes shown on the Use with AI page. In KB, so a small edit elsewhere does not change this file.
writeFileSync('src/registry/ai-files.json', JSON.stringify(Object.fromEntries(['llms.txt', 'llms-full.txt', 'llms-html.txt', 'llms-flutter.txt', 'r/button.md', 'r/design.md'].map((f) => [f, Math.max(1, Math.round(readFileSync(`public/${f}`).length / 1024))])), null, 2) + '\n');
console.log(`registry: ${items.length} items, llms.txt ${Math.round(ai.index.length / 1024)} KB, llms-full.txt ${Math.round(ai.full.length / 1024)} KB`);
