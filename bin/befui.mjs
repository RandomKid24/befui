#!/usr/bin/env node
// befui add button       copy a component (and the components it needs) into your project
// befui add all            copy every component
// befui add block:sign-in copy a block
// befui init             add the theme CSS and cn() helper
// befui update           add what newer components need to your index.css (animations, readable status text); --check only reports
// befui list             show everything available
// befui diff <name...>   show how your copy of a component differs from the latest
// befui remove <name...> delete a component's files (refuses while other files import it, unless --force)
// befui add button --flutter   copy the Flutter widget (and its theme, core and icon files) into lib/befui of your app
// befui init --flutter    add the Flutter theme and AI rules
// befui mcp              run the MCP server (AI tools fetch exact component source)
// Flags: --dir <src>  --from <url-or-folder>  --css <file>  --force  --no-install  --check
import { existsSync, mkdirSync, readdirSync, readFileSync, unlinkSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { spawnSync } from 'node:child_process';

const VERSION = JSON.parse(readFileSync(new URL('../package.json', import.meta.url), 'utf8')).version;
const DEFAULT_FROM = 'https://raw.githubusercontent.com/RandomKid24/befui/main/public/r';
const argv = process.argv.slice(2);
const flag = (n, d) => { const i = argv.indexOf(`--${n}`); return i < 0 ? d : argv[i + 1]; };
const has = (n) => argv.includes(`--${n}`);
const valueFlags = new Set(['--dir', '--from', '--css', '--theme']);
const pos = argv.filter((a, i) => !a.startsWith('--') && !valueFlags.has(argv[i - 1]));
const [cmd, ...names] = pos;

/** The project's main CSS file: the one named, or the usual place in Vite and Next.js. */
const cssPath = () => flag('css') ?? [join(dir, 'index.css'), join(dir, 'app/globals.css'), join(dir, 'styles/globals.css'), 'src/index.css', 'app/globals.css'].find(existsSync);

const from = (flag('from') ?? process.env.BEFUI_URL ?? DEFAULT_FROM).replace(/\/$/, '');
const dir = flag('dir', existsSync('src') ? 'src' : '.');

/** Tailwind has to look where the components are. In Next.js the CSS sits one folder deeper, so source('.') would miss them all and the page has no styles. */
const scansApp = (css, file) => css.replace(/(@import\s+['"]tailwindcss['"]\s+source\()['"]\.['"]\)/, `$1'${relative(dirname(file), dir).replaceAll('\\', '/') || '.'}')`);

const die = (m) => { console.error(`\x1b[31m✗\x1b[0m ${m}`); process.exit(1); };
const ok = (m) => console.log(`\x1b[32m✓\x1b[0m ${m}`);

async function load(name) {
  const file = `${name.replace(':', '-')}.json`;
  try {
    if (/^https?:/.test(from)) {
      const r = await fetch(`${from}/${file}`);
      if (!r.ok) throw new Error(String(r.status));
      return await r.json();
    }
    return JSON.parse(readFileSync(join(from, file), 'utf8'));
  } catch (e) {
    die(`Could not load "${name}" from ${from} (${e.message}). Run "befui list" to see names.`);
  }
}

/** Rewrites the five theme tokens inside the `:root, .light {` and `.dark {` blocks. Returns { css } or { error }; never writes. */
function themeCss(css, preset) {
  let out = css;
  for (const [mode, selector] of [['light', ':root, .light {'], ['dark', '.dark {']]) {
    const start = out.indexOf(selector);
    if (start < 0) return { error: `no "${selector}" block` };
    const end = out.indexOf('}', start);
    let block = out.slice(start, end);
    for (const [token, value] of Object.entries(preset[mode])) {
      const re = new RegExp(`(--${token}:\\s*)#[0-9a-fA-F]{3,8}`);
      if (!re.test(block)) return { error: `no --${token} in the "${selector}" block` };
      block = block.replace(re, `$1${value}`);
    }
    out = out.slice(0, start) + block + out.slice(end);
  }
  return { css: out };
}

/** Unified diff of two texts (line based, 3 lines of context). Empty when they match once CRLF is normalised. */
function unifiedDiff(a, b, labelA, labelB) {
  const x = a.replace(/\r\n/g, '\n').split('\n');
  const y = b.replace(/\r\n/g, '\n').split('\n');
  if (x.join('\n') === y.join('\n')) return '';
  const n = x.length;
  const m = y.length;
  const lcs = Array.from({ length: n + 1 }, () => new Uint32Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) lcs[i][j] = x[i] === y[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
  const ops = [];
  for (let i = 0, j = 0; i < n || j < m; ) {
    if (i < n && j < m && x[i] === y[j]) { ops.push([' ', x[i]]); i++; j++; }
    else if (i < n && (j === m || lcs[i + 1][j] >= lcs[i][j + 1])) ops.push(['-', x[i++]]);
    else ops.push(['+', y[j++]]);
  }
  const keep = ops.map(([t], k) => t !== ' ' || ops.slice(Math.max(0, k - 3), k + 4).some(([u]) => u !== ' '));
  const out = [`--- ${labelA}`, `+++ ${labelB}`];
  for (let k = 0; k < ops.length; ) {
    if (!keep[k]) { k++; continue; }
    let end = k;
    while (end < ops.length && keep[end]) end++;
    const hunk = ops.slice(k, end);
    const before = ops.slice(0, k);
    const aStart = before.filter(([t]) => t !== '+').length + 1;
    const bStart = before.filter(([t]) => t !== '-').length + 1;
    out.push(`@@ -${aStart},${hunk.filter(([t]) => t !== '+').length} +${bStart},${hunk.filter(([t]) => t !== '-').length} @@`);
    for (const [t, line] of hunk) out.push(t + line);
    k = end;
  }
  return out.join('\n');
}

/** A registry name: lower-case letters, digits and dashes, optionally prefixed block:. Anything else could point outside the folder. */
const validName = (n) => /^(block:)?[a-z0-9-]+$/.test(n);

function sourceFiles(root) {
  if (!existsSync(root)) return [];
  return readdirSync(root, { withFileTypes: true }).flatMap((e) => (e.name === 'node_modules' || e.name.startsWith('.') ? [] : e.isDirectory() ? sourceFiles(join(root, e.name)) : /\.(tsx?|jsx?)$/.test(e.name) ? [join(root, e.name)] : []));
}

function write(files) {
  const written = [];
  for (const f of files) {
    const dest = join(dir, f.path);
    if (existsSync(dest) && !has('force')) { console.log(`  skip ${dest} (exists, use --force)`); continue; }
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, f.content);
    written.push(dest);
  }
  return written;
}

/** Files you already have are kept. When a new one imports a name that yours does not export, say so here and not in the build. */
function warnOlder(written) {
  const lacks = new Map();
  for (const file of written) {
    for (const [, names, slug] of readFileSync(file, 'utf8').matchAll(/import \{([^}]+)\} from '@\/components\/ui\/([a-z0-9-]+)'/g)) {
      const own = join(dir, 'components/ui', `${slug}.tsx`);
      const text = existsSync(own) ? readFileSync(own, 'utf8') : 'export *';
      if (text.includes('export *')) continue;
      for (const n of names.split(',').map((x) => x.trim().replace(/^type\s+/, '').split(/\s/)[0]).filter(Boolean)) {
        if (!new RegExp(`export (?:async )?(?:const|let|function|class|interface|type|enum) ${n}\\b|export (?:type )?\\{[^}]*\\b${n}\\b`).test(text)) lacks.set(slug, (lacks.get(slug) ?? new Set()).add(n));
      }
    }
  }
  for (const [slug, names] of lacks) console.log(`  Your ${slug}.tsx is older and has no ${[...names].join(', ')}. See what changed: befui diff ${slug}. Replace it: befui add ${slug} --force`);
}

function install(deps) {
  const have = existsSync('package.json') ? JSON.parse(readFileSync('package.json', 'utf8')) : {};
  const installed = { ...have.dependencies, ...have.devDependencies };
  const need = [...deps].filter((d) => !installed[d]);
  if (!need.length) return;
  if (has('no-install')) return console.log(`  install: ${need.join(' ')}`);
  const pm = existsSync('pnpm-lock.yaml') ? ['pnpm', 'add'] : existsSync('yarn.lock') ? ['yarn', 'add'] : existsSync('bun.lockb') || existsSync('bun.lock') ? ['bun', 'add'] : ['npm', 'i'];
  console.log(`  ${pm.join(' ')} ${need.join(' ')}`);
  if (spawnSync(pm[0], [...pm.slice(1), ...need], { stdio: 'inherit' }).status !== 0) die('Dependency install failed.');
}


/** Pulls `--animate-*` and `--text-color-*` theme lines and `@keyframes` blocks out of a stylesheet. */
function animationsIn(css) {
  const vars = new Map([...css.matchAll(/^\s*--((?:animate|text-color)-[\w-]+):[^;]+;/gm)].map((m) => [m[1].replace('animate-', ''), m[0].trim()]));
  const frames = new Map();
  for (const m of css.matchAll(/@keyframes\s+([\w-]+)\s*\{/g)) {
    let i = m.index + m[0].length, depth = 1;
    while (i < css.length && depth) depth += css[i] === '{' ? 1 : css[i] === '}' ? -1 : 0, i++;
    frames.set(m[1], css.slice(m.index, i));
  }
  return { vars, frames };
}

/** Compares the project's CSS with befui's and returns the animations it is missing. */
async function missingAnimations() {
  const file = cssPath();
  const reg = (await load('init')).files.find((f) => f.path === 'index.css')?.content ?? '';
  if (!file) return { file: null, missing: null, reg };
  const mine = animationsIn(readFileSync(file, 'utf8'));
  const want = animationsIn(reg);
  return {
    file,
    reg,
    missing: {
      vars: [...want.vars].filter(([k]) => !mine.vars.has(k)),
      frames: [...want.frames].filter(([k]) => !mine.frames.has(k)),
    },
  };
}

async function update() {
  const { file, missing } = await missingAnimations();
  if (!file) die('No index.css found. Run "befui init" first, or pass --css <file>.');
  const now = readFileSync(file, 'utf8'), fixed = scansApp(now, file);
  if (fixed !== now) {
    console.log(`  ${file} does not look for classes in your components, so they have no styles.`);
    if (has('check')) { console.log('  Run "befui update" to fix it.'); process.exit(1); }
    writeFileSync(file, fixed);
    ok(`${file} now covers your components.`);
  }
  const n = missing.vars.length + missing.frames.length;
  if (!n) return ok('Your theme is up to date.');
  console.log(`  ${file} is missing ${missing.vars.length} theme line${missing.vars.length === 1 ? '' : 's'}: ${missing.vars.map(([k]) => k).join(', ') || '(keyframes only)'}`);
  if (has('check')) { console.log('  Run "befui update" to add them.'); process.exit(1); }
  let css = readFileSync(file, 'utf8');
  if (missing.vars.length) {
    const lines = missing.vars.map(([, l]) => `  ${l}`).join('\n');
    const theme = /@theme[^{]*\{/.exec(css);
    if (theme) {
      let i = theme.index + theme[0].length, depth = 1;
      while (i < css.length && depth) depth += css[i] === '{' ? 1 : css[i] === '}' ? -1 : 0, i++;
      css = `${css.slice(0, i - 1).trimEnd()}\n${lines}\n${css.slice(i - 1)}`;
    } else css += `\n@theme inline {\n${lines}\n}\n`;
  }
  if (missing.frames.length) css += `\n/* added by befui update */\n${missing.frames.map(([, f]) => f).join('\n')}\n`;
  writeFileSync(file, css);
  ok(`Added ${n} theme rule${n === 1 ? '' : 's'} to ${file}.`);
}

/** After "add": warn when a copied component uses an animate-* class the project's CSS does not define, or when that CSS does not cover the components at all. */
async function warnAnimations(items) {
  const css = cssPath(), text = css && readFileSync(css, 'utf8');
  if (text && scansApp(text, css) !== text) console.log(`\x1b[33m!\x1b[0m ${css} does not look for classes in your components, so they have no styles. Run "befui update".`);
  const used = new Set(items.flatMap((i) => i.files.flatMap((f) => [...f.content.matchAll(/animate-([\w-]+)/g)].map((m) => m[1]))));
  const { missing } = await missingAnimations().catch(() => ({ missing: null }));
  const need = missing?.vars.map(([k]) => k).filter((k) => used.has(k));
  if (need?.length) console.log(`\x1b[33m!\x1b[0m These components use animations your index.css does not have yet (${need.join(', ')}). Run "befui update".`);
}

/** Adds (or refreshes) a marked befui section in AGENTS.md so AI coding agents know how to use the library. */
async function writeAgentRules(source = 'agents.md', tag = 'befui') {
  try {
    const text = /^https?:/.test(from) ? await (await fetch(`${from}/${source}`)).text() : readFileSync(join(from, source), 'utf8');
    const re = new RegExp(`<!-- ${tag}:start -->[\\s\\S]*<!-- ${tag}:end -->\\n?`);
    const block = `<!-- ${tag}:start -->\n${text.trim()}\n<!-- ${tag}:end -->\n`;
    const file = 'AGENTS.md';
    const old = existsSync(file) ? readFileSync(file, 'utf8') : '';
    const next = re.test(old) ? old.replace(re, block) : `${old}${old && !old.endsWith('\n\n') ? (old.endsWith('\n') ? '\n' : '\n\n') : ''}${block}`;
    writeFileSync(file, next);
    ok('AI rules written to AGENTS.md (Claude Code reads CLAUDE.md: add "@AGENTS.md" to it).');
  } catch {
    console.log('  skipped AGENTS.md (could not load the rules)');
  }
}

/** Registers the befui MCP server in .mcp.json so Claude Code, Cursor etc. can fetch exact component source. */
function writeMcpConfig() {
  const file = '.mcp.json';
  const cfg = existsSync(file) ? JSON.parse(readFileSync(file, 'utf8')) : {};
  cfg.mcpServers = { ...cfg.mcpServers, befui: { command: 'npx', args: ['-y', 'github:RandomKid24/befui', 'mcp'] } };
  writeFileSync(file, JSON.stringify(cfg, null, 2) + '\n');
  ok('MCP server registered in .mcp.json (restart your AI tool to pick it up).');
}

/**
 * Every word must appear in the name, title, keywords, group or description, in any order; where it appears decides the
 * rank. When nothing has all the words, the entries with most of them come back, marked `near`.
 */
function search(items, query) {
  const words = query.toLowerCase().split(/[^a-z0-9]+/).filter(Boolean).map((w) => (w.length > 3 ? w.replace(/(?<!s)s$/, '') : w));
  if (!words.length) return items;
  const scored = items.map((i) => {
    const name = i.name.replace('block:', '');
    const fields = [[`${name} ${name.replaceAll('-', '')}`, 8], [i.title, 6], [(i.keywords ?? []).join(' '), 4], [i.group, 3], [i.description, 1]].map(([t, points]) => [t.toLowerCase(), points]);
    // short words ("ui", "map") only count at the start of a word, and a whole word beats a part of one
    const points = words.map((w) => Math.max(0, ...fields.map(([t, p]) => ((w.length > 3 ? t.includes(w) : new RegExp(`\\b${w}`).test(t)) ? p + (new RegExp(`\\b${w}s?\\b`).test(t) ? 1 : 0) : 0))));
    const exact = name === query.trim().toLowerCase().replace(/ +/g, '-') ? 100 : 0;
    return { i, hits: points.filter(Boolean).length, score: exact + points.reduce((a, b) => a + b, 0) };
  });
  const most = Math.max(...scored.map((s) => s.hits));
  if (!most) return [];
  return scored.filter((s) => s.hits === most).sort((a, b) => b.score - a.score || a.i.name.length - b.i.name.length).map((s) => ({ ...s.i, near: most < words.length }));
}

/** Minimal MCP server over stdio (newline-delimited JSON-RPC): lets an AI list, read and add befui components. */
async function mcp() {
  const read = async (file) => {
    if (!/^https?:/.test(from)) return readFileSync(join(from, file), 'utf8');
    const r = await fetch(`${from}/${file}`);
    if (!r.ok) throw new Error(`${file}: ${r.status}`);
    return r.text();
  };
  const index = async () => JSON.parse(await read('index.json'));
  const text = (t) => ({ content: [{ type: 'text', text: t }] });
  const line = (i) => `${i.name} (${i.group}): ${i.description}`;
  const tools = {
    list_components: {
      description: 'Find befui components, dashboards and blocks. Pass a few words for what you need ("date range", "tree select", "crm dashboard"); all words must match, in any order, best match first. Without a query it lists everything, which is long.',
      schema: { type: 'object', properties: { query: { type: 'string', description: 'a few words for the job, e.g. "table filter" or "stock dashboard"' } } },
      run: async ({ query }) => {
        const found = search(await index(), query ?? '');
        if (!found.length) return text(`Nothing matches "${query}". Try one word for the job, or read https://befui.vercel.app/llms.txt.`);
        if (found[0].near) return text(`Nothing has all of "${query}". Closest:\n${found.slice(0, 12).map(line).join('\n')}`);
        return text(found.map(line).join('\n'));
      },
    },
    get_component: {
      description: 'Everything needed to use one befui component: when to use it, import, props with their types and defaults, and a working example (dashboards and blocks are "block:<name>"). Pass source: true only when you must read or change the file itself. Pass format "html" for plain HTML/htmx projects (the <bef-*> tags and an HTML example) or "flutter" for Android and iOS apps (the Dart widget, its example and how to add it).',
      schema: { type: 'object', properties: { name: { type: 'string' }, format: { type: 'string', enum: ['react', 'html', 'flutter'], description: 'react (default), html or flutter (Android and iOS widgets)' }, source: { type: 'boolean', description: 'add the full source file (React only)' } }, required: ['name'] },
      run: async ({ name, format, source }) => {
        const all = await index();
        if (!validName(name) || !all.some((i) => i.name === name)) {
          const block = all.some((i) => i.name === `block:${name}`) ? [{ name: `block:${name}` }] : [];
          const near = [...new Set([...block, ...search(all, String(name))].map((i) => i.name))].slice(0, 6);
          return { ...text(`No component is named "${name}".${near.length ? ` Did you mean: ${near.join(', ')}?` : ''} Search with list_components.`), isError: true };
        }
        if (!format || format === 'react') {
          const page = await read(`${name.replace(':', '-')}.md`);
          if (!source) return text(page);
          const c = await load(name);
          return text(`${page}${c.files.map((f) => `\n## Source (${f.path})\n\n\`\`\`tsx\n${f.content}\n\`\`\`\n`).join('')}`);
        }
        const c = await load(name);
        if (format === 'flutter') {
          if (!c.flutter) return { ...text(`"${name}" has no Flutter version yet. Use list_components to see which have one (flutter: true).`), isError: true };
          return text(`# ${c.title} (${c.name}), Flutter\n${c.description}\n\nAdd: npx github:RandomKid24/befui add ${c.name} --flutter\nFiles: ${[...c.flutter.files.map((f) => f.path), ...c.flutter.requires.map((r) => r.replace(/^flutter-/, 'befui/') + '.dart')].join(', ')}\nClasses: ${c.flutter.classes.join(', ')}\n\nExample:\n\n\`\`\`dart\n${c.flutter.example}\n\`\`\`\n\nWidget source (${c.flutter.files[0].path}):\n\n\`\`\`dart\n${c.flutter.files[0].content}\n\`\`\`\n\nCall get_flutter_rules for the theme setup and conventions.`);
        }
        if (format === 'html') {
          if (!c.htmlExample) return { ...text(`"${name}" has no HTML example (blocks are React only). Use format "react".`), isError: true };
          return text(`# ${c.title} (${c.name}), HTML\n${c.description}\n\nTags: ${c.tags.map((t) => `<${t}>`).join(' ')}\n\nExample:\n\n\`\`\`html\n${c.htmlExample}\n\`\`\`\n\nProps are attributes in kebab-case; :name="json" for non-strings; function props need element.props. Call get_html_rules for the full rules.`);
        }
        return { ...text(`Unknown format "${format}". Use react, html or flutter.`), isError: true };
      },
    },
    get_html_rules: {
      description: 'How to use befui in plain HTML or htmx (no React): the <bef-*> tag rules, props as attributes, :json, slots, events, htmx. Read once before writing HTML.',
      schema: { type: 'object', properties: {} },
      run: async () => {
        try {
          return text(/^https?:/.test(from) ? await (await fetch(`${from}/html.md`)).text() : readFileSync(join(from, 'html.md'), 'utf8'));
        } catch (e) { return { ...text(`Could not load the HTML rules: ${e.message}`), isError: true }; }
      },
    },
    get_design_rules: {
      description: 'How to compose a befui screen that looks designed, not bland: picking a layout, when a floating one fits, hierarchy, surfaces, colour for status, empty states, rows, demo data. Read once before building any page or dashboard.',
      schema: { type: 'object', properties: {} },
      run: async () => {
        try {
          return text(/^https?:/.test(from) ? await (await fetch(`${from}/design.md`)).text() : readFileSync(join(from, 'design.md'), 'utf8'));
        } catch (e) { return { ...text(`Could not load the design rules: ${e.message}`), isError: true }; }
      },
    },
    get_flutter_rules: {
      description: 'How to use befui in a Flutter app (Android and iOS): copy-paste widgets, the theme setup, colours, text and icons. Read once before writing Flutter UI.',
      schema: { type: 'object', properties: {} },
      run: async () => {
        try {
          return text(/^https?:/.test(from) ? await (await fetch(`${from}/agents-flutter.md`)).text() : readFileSync(join(from, 'agents-flutter.md'), 'utf8'));
        } catch (e) { return { ...text(`Could not load the Flutter rules: ${e.message}`), isError: true }; }
      },
    },
    add_components: {
      description: 'Copy befui components (and what they depend on) into the current project and install npm packages. Dashboards and blocks are "block:<name>". Same as "befui add".',
      schema: { type: 'object', properties: { names: { type: 'array', items: { type: 'string' } }, force: { type: 'boolean' } }, required: ['names'] },
      run: async ({ names, force }) => {
        const r = spawnSync(process.execPath, [process.argv[1], 'add', ...names, ...(force ? ['--force'] : []), ...(has('from') ? ['--from', from] : []), ...(has('dir') ? ['--dir', dir] : [])], { encoding: 'utf8' });
        return { ...text((r.stdout + r.stderr).replace(/\x1b\[\d+m/g, '')), isError: r.status !== 0 };
      },
    },
  };
  const send = (m) => process.stdout.write(JSON.stringify({ jsonrpc: '2.0', ...m }) + '\n');
  let buf = '';
  process.stdin.setEncoding('utf8');
  process.stdin.on('data', async (chunk) => {
    buf += chunk;
    let nl;
    while ((nl = buf.indexOf('\n')) >= 0) {
      const line = buf.slice(0, nl).trim();
      buf = buf.slice(nl + 1);
      if (!line) continue;
      const { id, method, params } = JSON.parse(line);
      if (id === undefined) continue; // notifications
      try {
        if (method === 'initialize') send({ id, result: { protocolVersion: params?.protocolVersion ?? '2024-11-05', capabilities: { tools: {} }, serverInfo: { name: 'befui', version: VERSION } } });
        else if (method === 'tools/list') send({ id, result: { tools: Object.entries(tools).map(([name, t]) => ({ name, description: t.description, inputSchema: t.schema })) } });
        else if (method === 'tools/call') send({ id, result: await tools[params.name].run(params.arguments ?? {}) });
        else send({ id, result: {} });
      } catch (e) {
        send({ id, error: { code: -32000, message: e.message } });
      }
    }
  });
}


// ---- Flutter (Android and iOS) ----
const flutterDir = flag('dir', 'lib');
/** Loads a Flutter widget (or the shared flutter-theme / flutter-core / flutter-icons files) from the registry. */
async function loadFlutter(name) {
  const item = await load(name);
  if (name.startsWith('flutter-')) return item;
  if (!item.flutter) die(`"${name}" has no Flutter version yet. Run "befui list --flutter" to see what is available.`);
  return { name: item.name, title: item.title, requires: item.flutter.requires, files: item.flutter.files };
}
function writeFlutter(files) {
  const written = [];
  for (const f of files) {
    const dest = join(flutterDir, f.path);
    if (existsSync(dest) && !has('force')) { console.log(`  skip ${dest} (exists, use --force)`); continue; }
    mkdirSync(dirname(dest), { recursive: true });
    writeFileSync(dest, f.content);
    written.push(dest);
  }
  return written;
}
function needPubspec() {
  if (!existsSync('pubspec.yaml') && !has('dir')) die('No pubspec.yaml here. Run this in your Flutter project folder (or pass --dir <lib folder>).');
}
const THEME_HINT = `  Wire the theme once in your MaterialApp:
    theme: BefTheme.data(),
    darkTheme: BefTheme.data(brightness: Brightness.dark),
    themeMode: ThemeMode.system,
  (import 'befui/theme.dart'; pick a palette with BefTheme.data(palette: BefPalette.rose))`;

if (has('version') || cmd === 'version') {
  console.log(VERSION);
} else if (cmd === 'mcp') {
  // load() calls die() (exit) on failure; keep the server alive instead
  process.exit = ((exit) => (c) => { if (c) throw new Error('component not found, call list_components'); exit(c); })(process.exit);
  console.error = () => {};
  await mcp();
} else if (cmd === 'list') {
  const idx = await (async () => /^https?:/.test(from) ? (await fetch(`${from}/index.json`)).json() : JSON.parse(readFileSync(join(from, 'index.json'), 'utf8')))();
  let g = '';
  for (const i of idx.filter((x) => !has('flutter') || x.flutter).sort((a, b) => a.group.localeCompare(b.group))) {
    if (i.group !== g) console.log(`\n\x1b[1m${(g = i.group)}\x1b[0m`);
    console.log(`  ${i.name.padEnd(22)} ${i.description}`);
  }
} else if (cmd === 'update') {
  await update();
} else if (cmd === 'init' && has('flutter')) {
  needPubspec();
  for (const n of ['flutter-theme', 'flutter-core']) { const w = writeFlutter((await loadFlutter(n)).files); if (w.length) ok(`${n.slice(8)} → ${w[0]}`); }
  await writeAgentRules('agents-flutter.md', 'befui-flutter');
  writeMcpConfig();
  console.log(THEME_HINT);
} else if (cmd === 'init') {
  const themeName = flag('theme');
  if (has('theme') && (!themeName || themeName.startsWith('--'))) die('Usage: befui init --theme <name>  (see the Themes page for names)');
  const init = await load('init');
  const css = cssPath() ?? join(dir, 'index.css'), next = css.endsWith('globals.css');
  let themed;
  if (has('theme')) {
    // Check everything before writing anything, so a bad name or an unusual index.css leaves the project untouched.
    const themes = await load('themes');
    if (!themes[themeName]) die(`Unknown theme "${themeName}". Choose one of: ${Object.keys(themes).join(', ')}.`);
    const target = css;
    const base = existsSync(target) && !has('force') ? readFileSync(target, 'utf8') : init.files.find((f) => f.path === 'index.css').content;
    const result = themeCss(base, themes[themeName]);
    if (result.error) die(`Could not apply the theme to ${target}: ${result.error}. Run init --force to start from befui's index.css.`);
    themed = { target, css: result.css };
  }
  write(init.files.map((f) => (f.path === 'index.css' ? { ...f, path: relative(dir, css), content: scansApp(f.content, css) } : f)));
  if (themed) { writeFileSync(themed.target, scansApp(themed.css, themed.target)); ok(`Theme "${themeName}" applied to ${themed.target}.`); }
  install(new Set(init.deps.filter((d) => !next || d !== '@tailwindcss/vite')));
  ok('Theme and helpers added.');
  await writeAgentRules();
  writeMcpConfig();
  if (!next) console.log(`  Remaining: import ${css} in your entry file, and point "@" to ${dir} (tsconfig paths + vite resolve.alias).`);
} else if (cmd === 'diff' && names.length) {
  for (const n of names) if (!validName(n)) die(`"${n}" is not a component name. Run "befui list" to see names.`);
  for (const n of names) {
    const item = await load(n);
    let changed = false;
    for (const f of item.files) {
      const dest = join(dir, f.path);
      if (!existsSync(dest)) { console.log(`  ${n} is not installed (${dest} is missing)`); changed = true; continue; }
      const diff = unifiedDiff(readFileSync(dest, 'utf8'), f.content, `yours ${f.path}`, `latest ${f.path}`);
      if (diff) { console.log(diff); changed = true; }
    }
    if (!changed) ok(`${n} is up to date`);
  }
} else if (cmd === 'remove' && names.length) {
  for (const n of names) if (!validName(n)) die(`"${n}" is not a component name. Run "befui list" to see names.`);
  const plan = [];
  const removing = [];
  for (const n of names) {
    const item = await load(n);
    removing.push(...item.files.map((f) => join(dir, f.path)));
    const own = item.files.map((f) => join(dir, f.path)).filter((p) => existsSync(p));
    if (!own.length) { console.log(`  ${n} is not installed, nothing to remove`); continue; }
    // Which other local files import it? Any source file under --dir counts (pages, libs, blocks), except files being removed now.
    const slug = n.replace(/^block:/, '');
    const re = new RegExp(`['"][^'"]*/${slug}(\\.tsx?)?['"]`);
    const users = sourceFiles(dir).filter((f) => !removing.includes(f) && re.test(readFileSync(f, 'utf8')));
    if (users.length && !has('force')) die(`${n} is still used by: ${users.map((p) => p.replace(`${dir}/`, '')).join(', ')}. Remove those first, or pass --force.`);
    plan.push({ n, own });
  }
  for (const { n, own } of plan) { for (const p of own) unlinkSync(p); ok(`${n} removed (${own.length} file${own.length > 1 ? 's' : ''}). Packages it needed are left alone.`); }
} else if (cmd === 'add' && names.length && has('flutter')) {
  needPubspec();
  const seen = new Map();
  const visit = async (n) => {
    if (seen.has(n)) return;
    const item = await loadFlutter(n);
    seen.set(n, item);
    for (const r of item.requires) await visit(r);
  };
  let wanted = names;
  if (names.includes('all')) {
    const idx = /^https?:/.test(from) ? await (await fetch(`${from}/index.json`)).json() : JSON.parse(readFileSync(join(from, 'index.json'), 'utf8'));
    wanted = idx.filter((i) => i.flutter).map((i) => i.name);
  }
  for (const n of wanted) await visit(n);
  const first = !existsSync(join(flutterDir, 'befui/theme.dart'));
  for (const item of seen.values()) { const w = writeFlutter(item.files); if (w.length) ok(`${item.name.replace(/^flutter-/, '')} → ${w[0]}`); }
  ok(`Done. ${seen.size} file${seen.size > 1 ? 's' : ''} added.`);
  if (first) console.log(THEME_HINT);
} else if (cmd === 'add' && names.length) {
  const seen = new Map();
  const visit = async (n) => {
    if (seen.has(n)) return;
    const item = await load(n);
    seen.set(n, item);
    for (const r of item.requires) await visit(r);
  };
  let wanted = names;
  if (names.includes('all')) {
    const idx = /^https?:/.test(from) ? await (await fetch(`${from}/index.json`)).json() : JSON.parse(readFileSync(join(from, 'index.json'), 'utf8'));
    wanted = idx.map((i) => i.name).filter((n) => !n.startsWith('block:'));
  }
  for (const n of wanted) await visit(n);
  const deps = new Set(['clsx', 'tailwind-merge', 'class-variance-authority']);
  for (const item of seen.values()) item.deps.forEach((d) => deps.add(d));
  // starter files are only filled in where missing: --force is about components and must never replace your theme (index.css)
  if (!existsSync(join(dir, 'lib/utils.ts'))) write((await load('init')).files.filter((f) => !existsSync(join(dir, f.path))));
  const added = [];
  for (const item of seen.values()) { const w = write(item.files); added.push(...w); if (w.length) ok(`${item.name} → ${w[0]}`); }
  install(deps);
  await warnAnimations([...seen.values()]);
  warnOlder(added);
  ok(`Done. ${added.length} file${added.length === 1 ? '' : 's'} added.`);
} else {
  console.log('Usage: befui <add|diff|remove|init|update|list|mcp> [names] [--flutter] [--dir src] [--from url-or-folder] [--force] [--no-install] [--theme name (init)]');
}
