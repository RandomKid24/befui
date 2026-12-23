import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';

const css = readFileSync('src/index.css', 'utf8');
const block = (sel: string) => css.split(sel)[1].split('}')[0];
const tok = (b: string, name: string) => b.match(new RegExp(`--${name}: (#[0-9a-f]{6})`, 'i'))![1];
const lum = (h: string) => {
  const [r, g, b] = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((c) => (c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4));
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const ratio = (a: string, b: string) => {
  const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p);
  return (x + 0.05) / (y + 0.05);
};

describe('muted-foreground contrast', () => {
  for (const [mode, sel] of [['light', ':root, .light {'], ['dark', '.dark {']] as const) {
    it(`${mode}: >= 4.5 on background, card, muted, secondary`, () => {
      const b = block(sel);
      for (const bg of ['background', 'card', 'muted', 'secondary']) {
        expect(ratio(tok(b, 'muted-foreground'), tok(b, bg)), bg).toBeGreaterThanOrEqual(4.5);
      }
    });
  }
});

// text-warning and the like, on a card and on their own 10% tint (badges)
describe('status text contrast', () => {
  const rgb = (h: string) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
  const mix = (a: string, b: string, part: number) => `#${rgb(a).map((v, i) => Math.round(v * part + rgb(b)[i]! * (1 - part)).toString(16).padStart(2, '0')).join('')}`;
  for (const [mode, sel] of [['light', ':root, .light {'], ['dark', '.dark {']] as const) {
    it(`${mode}: >= 4.5`, () => {
      const b = block(sel);
      for (const name of ['success', 'warning', 'destructive', 'info']) {
        const part = Number(css.match(new RegExp(`--text-color-${name}: color-mix\\(in srgb, var\\(--${name}\\) (\\d+)%`))?.[1] ?? 100) / 100;
        const text = mix(tok(b, name), tok(b, 'foreground'), part);
        for (const bg of [tok(b, 'card'), mix(tok(b, name), tok(b, 'card'), 0.1)]) expect(ratio(text, bg), `${name} on ${bg}`).toBeGreaterThanOrEqual(4.5);
      }
    });
  }
});
