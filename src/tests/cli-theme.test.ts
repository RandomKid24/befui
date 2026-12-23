// Runs the real CLI against the generated registry in public/r, inside a throwaway project folder.
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readFileSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';

const root = process.cwd();
const from = join(root, 'public/r');
const themes = JSON.parse(readFileSync(join(from, 'themes.json'), 'utf8'));

function init(args: string[], css?: string) {
  const project = mkdtempSync(join(tmpdir(), 'befui-theme-'));
  const src = join(project, 'src');
  if (css !== undefined) { mkdirSync(src, { recursive: true }); writeFileSync(join(src, 'index.css'), css); }
  const run = spawnSync(process.execPath, [join(root, 'bin/befui.mjs'), 'init', ...args, '--from', from, '--dir', src, '--no-install'], { cwd: project, encoding: 'utf8' });
  const file = join(src, 'index.css');
  return { ...run, file, css: existsSync(file) ? readFileSync(file, 'utf8') : undefined };
}

const block = (css: string, selector: string) => css.slice(css.indexOf(selector), css.indexOf('}', css.indexOf(selector)));
const token = (css: string, selector: string, name: string) => new RegExp(`--${name}:\\s*(#[0-9a-fA-F]{6})`).exec(block(css, selector))?.[1];

describe('befui init --theme', () => {
  it('rewrites the five tokens in both the light and dark blocks', () => {
    const r = init(['--theme', 'rose']);
    expect(r.status).toBe(0);
    for (const [mode, selector] of [['light', ':root, .light {'], ['dark', '.dark {']] as const)
      for (const t of ['primary', 'primary-foreground', 'accent', 'accent-foreground', 'ring'])
        expect(token(r.css!, selector, t), `${mode} ${t}`).toBe(themes.rose[mode][t]);
    expect(token(r.css!, ':root, .light {', 'primary')).not.toBe(themes.blue.light.primary);
  });

  it('keeps the default (blue) when no theme is given', () => {
    const r = init([]);
    expect(r.status).toBe(0);
    expect(token(r.css!, ':root, .light {', 'primary')).toBe(themes.blue.light.primary);
    expect(token(r.css!, '.dark {', 'primary-foreground')).toBe(themes.blue.dark['primary-foreground']);
  });

  it('rejects an unknown name, lists the valid ones and writes nothing', () => {
    const r = init(['--theme', 'nope']);
    expect(r.status).not.toBe(0);
    for (const name of Object.keys(themes)) expect(r.stderr).toContain(name);
    expect(r.css).toBeUndefined();
  });

  it('rejects --theme with no value', () => {
    for (const args of [['--theme'], ['--theme', '--force']]) {
      const r = init(args);
      expect(r.status).not.toBe(0);
      expect(r.stderr).toMatch(/--theme/);
      expect(r.css).toBeUndefined();
    }
  });

  it('refuses an index.css without the token blocks and leaves it untouched', () => {
    const mine = '/* my own styles */\nbody { margin: 0; }\n';
    const r = init(['--theme', 'rose'], mine);
    expect(r.status).not.toBe(0);
    expect(r.css).toBe(mine);
  });
});

describe('befui init in a Next.js app', () => {
  const project = () => {
    const dir = mkdtempSync(join(tmpdir(), 'befui-next-'));
    mkdirSync(join(dir, 'src/app'), { recursive: true });
    writeFileSync(join(dir, 'src/app/globals.css'), 'body { margin: 0 }');
    const run = (...args: string[]) => spawnSync(process.execPath, [join(root, 'bin/befui.mjs'), 'init', ...args, '--from', from, '--no-install'], { cwd: dir, encoding: 'utf8' });
    const update = (...args: string[]) => spawnSync(process.execPath, [join(root, 'bin/befui.mjs'), 'update', ...args, '--from', from], { cwd: dir, encoding: 'utf8' });
    return { run, update, file: join(dir, 'src/app/globals.css'), css: () => readFileSync(join(dir, 'src/app/globals.css'), 'utf8'), stray: () => existsSync(join(dir, 'src/index.css')) };
  };

  it('leaves your globals.css alone unless told otherwise', () => {
    const p = project();
    expect(p.run().stdout).toContain('skip src/app/globals.css');
    expect(p.css()).toBe('body { margin: 0 }');
    expect(p.stray()).toBe(false);
  });

  it('writes the theme into globals.css with --force, and no second file', () => {
    const p = project();
    expect(p.run('--force', '--theme', 'rose').status).toBe(0);
    expect(token(p.css(), ':root, .light {', 'primary')).toBe(themes.rose.light.primary);
    expect(p.stray()).toBe(false);
  });

  // without this Tailwind only reads src/app, and every component comes out without styles
  it('makes Tailwind look in the folder the components are in, and update repairs an older file', () => {
    const p = project();
    p.run('--force');
    expect(p.css()).toContain("@import 'tailwindcss' source('..')");
    writeFileSync(p.file, p.css().replace("source('..')", "source('.')"));
    expect(p.update('--check').status).toBe(1);
    expect(p.update().status).toBe(0);
    expect(p.css()).toContain("@import 'tailwindcss' source('..')");
    expect(p.update().stdout).not.toContain('covers');
    // a theme from before the readable status text gets those lines, inside @theme, once
    writeFileSync(p.file, p.css().replace(/^\s*--text-color-.*\n/gm, ''));
    expect(p.css()).not.toContain('--text-color-');
    expect(p.update().stdout).toContain('text-color-warning');
    expect(p.css().match(/--text-color-warning:/g)).toHaveLength(1);
    expect(p.update().stdout).toContain('up to date');
  });
});
