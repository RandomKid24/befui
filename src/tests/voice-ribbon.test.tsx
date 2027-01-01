import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { VoiceRibbon } from '@/components/ui/voice-ribbon';

it('says what it is doing, and how far along a job is', () => {
  const { rerender } = render(<VoiceRibbon state="speaking" level={0.5} />);
  expect(screen.getByRole('img', { name: 'Speaking' })).toBeInTheDocument();
  rerender(<VoiceRibbon state="progress" done={0.42} />);
  expect(screen.getByRole('progressbar', { name: 'Working' })).toHaveAttribute('aria-valuenow', '42');
});

it('still shows its colours where WebGL is missing', () => {
  const getContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  const { container } = render(<VoiceRibbon />);
  getContext.mockRestore();
  expect(container.querySelector('canvas')).toHaveClass('hidden');
  expect(container.querySelector('span')).toBeInTheDocument();
});
