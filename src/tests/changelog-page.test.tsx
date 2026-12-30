import { fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { expect, it } from 'vitest';
import releases from '@/registry/changelog.json';
import { ChangelogPage } from '@/site/pages/changelog-page';

const find = (v: string) => fireEvent.change(screen.getByLabelText('Find a change'), { target: { value: v } });
const versions = () => screen.queryAllByRole('link', { name: /^Link to version/ }).map((a) => a.textContent);

it('shows every version, and links every component, block and dashboard it names', () => {
  render(<ChangelogPage />);
  expect(versions()).toEqual(releases.map((r) => r.version));
  for (const r of releases) {
    const row = document.getElementById(`v${r.version}`)!;
    const links = new Set([...row.querySelectorAll('a')].map((a) => a.getAttribute('href')!.split('/').pop()));
    for (const s of r.entries.flatMap((e) => (e as { slugs?: string[] }).slugs ?? [])) expect(links, `${r.version} ${s}`).toContain(s.replace('block:', ''));
    expect([...row.querySelectorAll('p')].some((p) => p.textContent!.includes('`')), r.version).toBe(false);
  }
});

it('finds a change by word, by component and by version, and offers a way back when nothing matches', () => {
  render(<ChangelogPage />);
  find('1.35.1');
  expect(versions()).toContain('1.35.1');
  expect(versions().length).toBeLessThan(releases.length);
  find('zzzz');
  expect(versions()).toEqual([]);
  fireEvent.click(screen.getByRole('button', { name: 'Show everything' }));
  expect(versions()).toHaveLength(releases.length);
});

it('shows only what is newer than the version you have', async () => {
  render(<ChangelogPage />);
  fireEvent.keyDown(screen.getByRole('combobox', { name: 'The version you have' }), { key: 'Enter' });
  fireEvent.keyDown(within(await screen.findByRole('listbox')).getByRole('option', { name: 'Newer than 1.39.0' }), { key: 'Enter' });
  expect(versions()).toEqual(releases.slice(0, releases.findIndex((r) => r.version === '1.39.0')).map((r) => r.version));
});

it('passes axe', async () => {
  const { container } = render(<ChangelogPage />);
  expect((await axe(container, { rules: { region: { enabled: false }, 'color-contrast': { enabled: false } } })).violations).toEqual([]);
}, 60000);
