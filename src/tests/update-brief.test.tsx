import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { UpdateBrief } from '@/components/ui/update-brief';

const base = {
  title: 'Update', live: '2027-01-10', today: '2027-01-05',
  tasks: [{ id: 'a', area: 'Accounts', text: 'Post drafts', due: '2027-01-08' }, { id: 's', area: 'Stock', text: 'Finish counts', due: '2027-01-04' }],
  changes: [{ id: 'c', area: 'Accounts', screen: 'Invoice', now: 'Tax fills in' }],
};

it('puts the most urgent first, says what is late, and hands every tick back', () => {
  const onTaskChange = vi.fn();
  render(<UpdateBrief {...base} onTaskChange={onTaskChange} />);
  expect(screen.getByText(/in 5 days/)).toBeInTheDocument();
  expect(screen.getAllByRole('checkbox').map((c) => c.closest('li')!.textContent)).toEqual([expect.stringMatching(/Late, was due Mon,? 4 Jan/), expect.stringContaining('Post drafts')]);
  fireEvent.click(screen.getByRole('checkbox', { name: 'Finish counts' }));
  expect(onTaskChange).toHaveBeenCalledWith('s', true);
  expect(screen.getByText('1 of 2 done')).toBeInTheDocument();
  expect(screen.queryByText(/Late/)).toBeNull();
});

it('opens on the reader\'s department, says so when nothing concerns it, and shows all for an unknown one', () => {
  const { unmount } = render(<UpdateBrief {...base} defaultArea="Stock" />);
  expect(screen.queryByText('Post drafts')).toBeNull();
  expect(screen.getByText('No screen changes for Stock.')).toBeInTheDocument();
  unmount();
  render(<UpdateBrief {...base} defaultArea="Legal" />);
  expect(screen.getAllByRole('checkbox')).toHaveLength(2);
});

it('confirms once, and only asks when someone wants to know', () => {
  const onRead = vi.fn();
  const { rerender } = render(<UpdateBrief {...base} />);
  expect(screen.queryByRole('button', { name: 'I have read this' })).toBeNull();
  rerender(<UpdateBrief {...base} onRead={onRead} />);
  fireEvent.click(screen.getByRole('button', { name: 'I have read this' }));
  expect(onRead).toHaveBeenCalledOnce();
  expect(screen.getByText(/You have confirmed/)).toBeInTheDocument();
});
