// @vitest-environment node
// Next.js draws every page on the server first, where there is no window. Everything we ship has to survive that.
import * as React from 'react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it, vi } from 'vitest';

type Mod = { default?: React.ComponentType };
const all = { ...import.meta.glob<Mod>('/src/examples/*/*.tsx'), ...import.meta.glob<Mod>('/src/blocks/*.tsx'), ...import.meta.glob<Mod>('/src/dashboards/*.tsx') };

describe('draws on a server', () => {
  it('has no window to lean on', () => expect(typeof window).toBe('undefined'));
  it.each(Object.keys(all))('%s', async (path) => {
    const quiet = vi.spyOn(console, 'error').mockImplementation(() => {});
    const { default: Demo } = await all[path]!();
    if (Demo) expect(() => renderToString(<Demo />)).not.toThrow();
    quiet.mockRestore();
  });
});
