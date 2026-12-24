// What AI tools read: the props taken from the source, the llms.txt index and the MCP server. Run `npm run registry:build` first when a component changed.
import { spawn } from 'node:child_process';
import { existsSync, readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
// @ts-expect-error plain JS build script without types
import { componentProps } from '../../scripts/component-props.mjs';
import { uiFiles } from '../../scripts/source.mjs';

interface Prop { name: string; type: string; optional: boolean; default?: string; doc?: string }
interface Api { name: string; extends?: string[]; props: Prop[]; types?: { name: string; text: string }[] }
const read = (slug: string): Api[] => componentProps(readFileSync(uiFiles().get(slug)!, 'utf8'), slug);
const prop = (api: Api[], component: string, name: string) => api.find((c) => c.name === component)?.props.find((p) => p.name === name);

it('the "New" list starts with the last release that added a component, so it cannot go stale', () => {
  const json = (f: string) => JSON.parse(readFileSync(`src/registry/${f}.json`, 'utf8'));
  const releases: { entries: { kind: string; slugs?: string[] }[] }[] = json('changelog');
  const added = releases.map((r) => r.entries.filter((e) => e.kind === 'added').flatMap((e) => e.slugs ?? []).filter((s) => uiFiles().has(s)));
  const firstTime = added.map((slugs, i) => slugs.filter((s) => !added.slice(i + 1).flat().includes(s))).find((slugs) => slugs.length)!;
  expect(json('newest').slice(0, firstTime.length)).toEqual(firstTime);
});

describe('props from source', () => {
  it('lists cva variants with their values and defaults, and names the element behind the rest', () => {
    const api = read('button');
    expect(prop(api, 'Button', 'size')).toEqual({ name: 'size', type: "'xs' | 'sm' | 'md' | 'lg' | 'icon' | 'icon-sm'", optional: true, default: "'md'" });
    expect(prop(api, 'Button', 'variant')?.type).toContain("'destructive'");
    expect(api[0]!.extends).toEqual(['<button> attributes']);
  });

  it('reads inline types, defaults and comments, and brings the row shape along', () => {
    const api = read('data-table');
    expect(prop(api, 'DataTable', 'rows')).toMatchObject({ type: 'T[]', optional: false });
    expect(prop(api, 'DataTable', 'pageSize')).toMatchObject({ optional: true, default: '5' });
    expect(prop(api, 'DataTable', 'maxHeight')?.doc).toMatch(/header stays put/);
    expect(api[0]!.types?.[0]?.text).toMatch(/^interface Column<T> \{/);
  });

  it('follows a Radix part to its props, and leaves the rare ones out', () => {
    const api = read('dialog');
    expect(prop(api, 'Dialog', 'onOpenChange')?.type).toBe('(open: boolean) => void');
    expect(prop(api, 'SheetContent', 'side')).toMatchObject({ type: "'right' | 'left'", default: "'right'" });
    expect(prop(api, 'DialogContent', 'forceMount')).toBeUndefined();
  });

  it('handles forwardRef, intersections, unions, Omit and lists of values', () => {
    const api: Api[] = componentProps(`
      const tones = { good: 1, bad: 2 } as const;
      type Size = 'sm' | 'lg';
      interface Base { id: string; title?: string; size?: Size }
      type Mode = { multiple?: false; value: string } | { multiple: true; value: string[]; max?: number };
      export interface Row { id: string; parent?: Row }
      /** Picks a row. */
      export const Picker = React.memo(React.forwardRef<HTMLDivElement, Omit<Base, 'title'> & Mode & { tone?: keyof typeof tones; rows: Row[]; onPick?(row: Row): void } & React.HTMLAttributes<HTMLDivElement>>(
        function Picker(props, ref) { const { size = 'sm', max: limit = 3, ...rest } = props; return null; }));
      export function helper() {}
    `);
    expect(api).toHaveLength(1);
    expect(Object.fromEntries(api[0]!.props.map((p) => [p.name + (p.optional ? '?' : ''), p.type]))).toEqual({
      id: 'string', 'size?': "'sm' | 'lg'", 'multiple?': 'false | true', value: 'string | string[]', 'max?': 'number',
      'tone?': "'good' | 'bad'", rows: 'Row[]', 'onPick?': '(row: Row) => void',
    });
    expect(prop(api, 'Picker', 'max')?.default).toBe('3');
    expect(prop(api, 'Picker', 'size')?.default).toBe("'sm'");
    expect(api[0]).toMatchObject({ doc: 'Picks a row.', extends: ['<div> attributes'], types: [{ name: 'Row' }] });
  });
});

describe('llms.txt', () => {
  const index = readFileSync('public/llms.txt', 'utf8');
  const site = 'https://befui.vercel.app/';

  it('stays small enough to read in one go', () => expect(Buffer.byteLength(index)).toBeLessThan(64_000));

  it('links only to files that exist', () => {
    const links = [...index.matchAll(/\]\((https:[^)]+)\)/g)].map((m) => m[1]!).filter((l) => l.startsWith(site));
    expect(links.length).toBeGreaterThan(350);
    expect(links.filter((l) => !existsSync(`public/${l.slice(site.length)}`))).toEqual([]);
  });

  it('has a line for every component and screen in the registry', () => {
    const names = (JSON.parse(readFileSync('public/r/index.json', 'utf8')) as { name: string }[]).map((i) => i.name);
    expect(names.filter((n) => !index.includes(`- [${n}](`))).toEqual([]);
  });
});

/** Talks to the real server over stdio. */
function mcp(calls: [string, object][]): Promise<{ text: string; isError?: boolean }[]> {
  return new Promise((resolve, reject) => {
    const p = spawn(process.execPath, ['bin/befui.mjs', 'mcp', '--from', 'public/r']);
    const out: { text: string; isError?: boolean }[] = [];
    let buf = '';
    p.on('error', reject);
    p.stdout.on('data', (d) => {
      const lines = (buf += d).split('\n');
      buf = lines.pop()!;
      for (const l of lines) { const r = JSON.parse(l); out[r.id] = { text: r.result.content[0].text, isError: r.result.isError }; }
      if (Object.keys(out).length === calls.length) { p.kill(); resolve(out); }
    });
    calls.forEach(([name, args], id) => p.stdin.write(`${JSON.stringify({ jsonrpc: '2.0', id, method: 'tools/call', params: { name, arguments: args } })}\n`));
  });
}

describe('MCP server', () => {
  it('finds by all words in any order, best first, and says when nothing has them all', async () => {
    const first = (t: string) => t.split(' ')[0];
    const [a, b, c, d] = await mcp(['select tree', 'tree select', 'crm dashboard', 'invoice unicorn'].map((query) => ['list_components', { query }]));
    expect(first(a!.text)).toBe('tree-select');
    expect(b!.text).toBe(a!.text);
    expect(c!.text).toContain('block:crm-desk');
    expect(d!.text).toMatch(/^Nothing has all of/);
  });

  it('returns the page by default, the source only when asked, and helps with a wrong name', async () => {
    const [page, source, html, wrong] = await mcp([
      ['get_component', { name: 'hierarchy' }], ['get_component', { name: 'hierarchy', source: true }],
      ['get_component', { name: 'hierarchy', format: 'html' }], ['get_component', { name: 'crm-desk' }],
    ]);
    expect(page!.text).toContain('## Props');
    expect(page!.text).not.toContain('## Source');
    expect(source!.text).toContain('## Source (components/ui/hierarchy.tsx)');
    expect(html!.text).toContain('<bef-hierarchy');
    expect(wrong).toMatchObject({ isError: true, text: expect.stringContaining('block:crm-desk') });
  });
});

describe('index cards', () => {
  it('has a picture of every component and screen, in light and dark', () => {
    const names = (JSON.parse(readFileSync('public/r/index.json', 'utf8')) as { name: string }[]).map((i) => i.name).filter((n) => n !== 'icons'); // the icon set has its own page
    const missing = names.flatMap((n) => ['light', 'dark'].map((m) => `public/thumbs/${n.replace(':', '-')}-${m}.webp`)).filter((f) => !existsSync(f));
    expect(missing, 'run: node scripts/gen-thumbs.mjs <url> <slug>').toEqual([]);
  });
});
