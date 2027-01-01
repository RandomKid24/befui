import fs from 'node:fs';
import { expect, it } from 'vitest';
import { NAV, section } from '@/site/shell/layout';

it('every header link lights up on its own page and has its own hover', () => {
  const css = fs.readFileSync('src/site/shell/site.css', 'utf8');
  const moves = NAV.map(([to]) => {
    expect(section(to)).toBe(to);
    return css.match(new RegExp(`data-word='${to.slice(1)}'\\] \\{ --word: ([\\w-]+)`))?.[1];
  });
  for (const move of moves) expect(css).toContain(`@keyframes ${move} `);
  expect(new Set(moves).size).toBe(NAV.length);
});
