import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { Changelog } from '@/components/ui/changelog';
import { VersionLog } from '@/components/ui/version-log';

const releases = ['3', '2', '1'].map((version) => ({ version, date: 'today', changes: [{ type: 'new' as const, text: `Thing: use \`x${version}\`` }] }));

it('Changelog marks where the reader left off, and nothing when they are up to date or new', () => {
  const { rerender } = render(<Changelog releases={releases} seen="2" />);
  const mark = screen.getByText('You have read everything below');
  expect(mark.nextElementSibling).toHaveTextContent('Version 2');
  for (const seen of ['3', undefined, 'gone']) {
    rerender(<Changelog releases={releases} seen={seen} />);
    expect(screen.queryByText('You have read everything below')).toBeNull();
  }
  expect(screen.getByText('x3').tagName).toBe('CODE');
});

it('VersionLog opens every release that has the kind you ask for', () => {
  const entry = (kind: 'added' | 'fixed', text: string) => ({ kind, text });
  render(<VersionLog releases={[{ version: '3', date: 'a', entries: [entry('added', 'one')] }, { version: '2', date: 'b', entries: [entry('fixed', 'two')] }, { version: '1', date: 'c', entries: [entry('added', 'three'), entry('fixed', 'four')] }]} />);
  const rows = () => screen.getAllByRole('button', { name: /Version/ }).map((b) => b.getAttribute('aria-expanded'));
  expect(rows()).toEqual(['true', 'false', 'false']);
  fireEvent.click(screen.getByText('Fixed', { selector: 'button, button *, [role=radio], [role=radio] *, label' }));
  expect(rows()).toEqual(['true', 'true']);
  expect(screen.queryByText('one')).toBeNull();
});
