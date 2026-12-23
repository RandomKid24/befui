import { act, fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import { Link, useRoute } from '@/site/shell/router';
import { item } from '@/registry';
import { pages, titleOf } from '@/site/routes';

function Site() {
  const path = useRoute();
  return (
    <>
      <output>{path}</output>
      <Link to="/components/button">button</Link>
      <a href="/llms.txt">file</a>
      <a href="#install">section</a>
      <a href="https://example.com/docs">elsewhere</a>
      <a href="/docs" target="_blank">tab</a>
      <div data-stage><a href="/">in a demo</a></div>
    </>
  );
}
const where = () => screen.getByRole('status').textContent;
/** True when the router took the click over from the browser. */
const taken = (name: string, init = {}) => { let went = true; act(() => { went = fireEvent.click(screen.getByText(name), init); }); return !went; };

beforeEach(() => { window.scrollTo = vi.fn() as typeof window.scrollTo; history.replaceState(null, '', '/docs/'); });

test('a click on a page changes the page without a reload', () => {
  render(<Site />);
  expect(where()).toBe('/docs'); // a slash at the end is the same page
  expect(taken('button')).toBe(true);
  expect(where()).toBe('/components/button');
  expect(location.pathname).toBe('/components/button');
});

test('files, sections, other sites, new tabs and modified clicks stay with the browser', () => {
  render(<Site />);
  for (const name of ['file', 'section', 'elsewhere', 'tab']) expect(taken(name), name).toBe(false);
  expect(taken('button', { metaKey: true })).toBe(false);
  expect(where()).toBe('/docs');
});

test('a link inside a running demo leads nowhere', () => {
  render(<Site />);
  expect(taken('in a demo')).toBe(true);
  expect(where()).toBe('/docs');
});

test('going back puts the page and the scroll position back', () => {
  render(<Site />);
  act(() => { history.replaceState({ y: 640 }, '', '/icons'); window.dispatchEvent(new PopStateEvent('popstate')); });
  expect(where()).toBe('/icons');
  expect(window.scrollTo).toHaveBeenLastCalledWith({ top: 640 });
});

test('every page has its own address, title and description', () => {
  expect(new Set(pages.map((p) => p.path)).size).toBe(pages.length);
  for (const p of pages) { expect(p.path, p.path).toMatch(/^\/[a-z0-9/-]*$/); expect(p.title, p.path).toBeTruthy(); expect(p.description.length, p.path).toBeGreaterThan(10); }
  const open = pages.filter((p) => !p.sameAs);
  expect(new Set(open.map((p) => p.title)).size).toBe(open.length);
  expect(titleOf('/nope')).toBe('Page not found · befui');
});

test('a file that cannot be read is asked for once, not on every drawing of the page', async () => {
  const ask = vi.spyOn(globalThis, 'fetch').mockRejectedValue(new Error('offline'));
  const first = item('nothing-here');
  expect((await first).files[0]!.content).toBe('');
  expect(item('nothing-here')).toBe(first);
  expect(ask).toHaveBeenCalledTimes(1);
  ask.mockRestore();
});
