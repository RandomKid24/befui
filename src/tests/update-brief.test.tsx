import { fireEvent, render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { UpdateBrief } from '@/components/ui/update-brief';

it('shows only what it is given, and a button only when something happens on it', () => {
  const items = [{ title: 'Invoices', text: 'Tax fills in.' }];
  const { rerender } = render(<UpdateBrief date="Sunday" items={items} />);
  expect(screen.getByRole('heading', { name: 'Invoices' })).toBeInTheDocument();
  expect(screen.queryByRole('button')).toBeNull();
  const onDone = vi.fn();
  rerender(<UpdateBrief date="Sunday" items={items} todo="Finish counts" onDone={onDone} />);
  expect(screen.getByText('Finish counts')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('button', { name: 'Got it' }));
  expect(onDone).toHaveBeenCalledOnce();
});
