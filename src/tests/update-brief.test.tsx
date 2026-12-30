import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { UpdateBrief, UpdateBriefDialog } from '@/components/ui/update-brief';

const releases = [{ version: 'v2', date: 'today', sections: [{ title: 'Leave', note: 'Add `/app/`', items: [{ title: 'Half days.', text: 'Morning or afternoon.' }] }] }];

it('shows the version, its sections and code, and a close button only when it can close', () => {
  const { rerender } = render(<UpdateBrief releases={releases} />);
  expect(screen.getByRole('heading', { name: 'v2' })).toBeInTheDocument();
  expect(screen.getByText('/app/').tagName).toBe('CODE');
  expect(screen.queryByRole('button', { name: 'Close' })).toBeNull();
  expect(screen.queryByText('Loading older versions')).toBeNull();
  rerender(<UpdateBrief releases={releases} onClose={() => {}} onMore={() => {}} />);
  expect(screen.getByRole('button', { name: 'Close' })).toBeInTheDocument();
  expect(screen.getByText('Loading older versions')).toBeInTheDocument();
});

it('the popup has a name and hands back that it was closed', () => {
  const onOpenChange = vi.fn();
  render(<UpdateBriefDialog open onOpenChange={onOpenChange} releases={releases} />);
  expect(screen.getByRole('dialog', { name: "What's new" })).toBeInTheDocument();
  fireEvent.click(screen.getAllByRole('button', { name: 'Close' })[0]!);
  expect(onOpenChange).toHaveBeenCalledWith(false);
});
