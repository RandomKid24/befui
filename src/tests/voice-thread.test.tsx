import { render, screen } from '@testing-library/react';
import { afterEach, expect, it, vi } from 'vitest';
import { VoiceThread } from '@/components/ui/voice-thread';

afterEach(() => vi.restoreAllMocks());

it('says what it is doing, and how far along a job is', () => {
  const { rerender } = render(<VoiceThread state="thinking" />);
  expect(screen.getByRole('img', { name: 'Thinking' })).toBeInTheDocument();
  rerender(<VoiceThread state="progress" done={0.42} />);
  expect(screen.getByRole('progressbar', { name: 'Working' })).toHaveAttribute('aria-valuenow', '42');
  rerender(<VoiceThread state="progress" done={7} />);
  expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
});

it('stops its animation when it is removed', () => {
  vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue({} as never);
  vi.spyOn(window, 'requestAnimationFrame').mockReturnValue(77);
  const cancel = vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(() => {});
  render(<VoiceThread />).unmount();
  expect(cancel).toHaveBeenCalledWith(77);
});
