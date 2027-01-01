import { render, screen } from '@testing-library/react';
import { expect, it } from 'vitest';
import { VoiceBraid, VoiceDots, VoiceRing } from '@/components/ui/voice-shapes';

it.each([['ring', VoiceRing], ['braid', VoiceBraid], ['dots', VoiceDots]])('the %s says what it is doing, and how far along a job is', (_, Shape) => {
  const { rerender } = render(<Shape state="thinking" />);
  expect(screen.getByRole('img', { name: 'Thinking' })).toBeInTheDocument();
  rerender(<Shape state="progress" done={0.42} label="Importing" />);
  expect(screen.getByRole('progressbar', { name: 'Importing' })).toHaveAttribute('aria-valuenow', '42');
  rerender(<Shape state="progress" done={-3} />);
  expect(screen.getByRole('progressbar', { name: 'Working' })).toHaveAttribute('aria-valuenow', '0');
});
