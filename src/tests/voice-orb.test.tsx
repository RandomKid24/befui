import { render, screen } from '@testing-library/react';
import { expect, it, vi } from 'vitest';
import { VoiceOrb, voiceOrbPalettes } from '@/components/ui/voice-orb';

it('says what it is doing, and how far along a job is', () => {
  const { rerender } = render(<VoiceOrb state="thinking" />);
  expect(screen.getByRole('img', { name: 'Thinking' })).toBeInTheDocument();
  rerender(<VoiceOrb state="progress" done={0.42} label="Moving the meeting" />);
  expect(screen.getByRole('progressbar', { name: 'Moving the meeting' })).toHaveAttribute('aria-valuenow', '42');
});

it('still shows its colours where WebGL is missing', () => {
  const getContext = vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockReturnValue(null);
  const { container } = render(<VoiceOrb palette="sunset" />);
  getContext.mockRestore();
  expect(container.querySelector('canvas')).toHaveClass('hidden');
  expect(container.querySelector('span')).toBeInTheDocument();
});

it('every palette is four full hex colours', () => {
  for (const colors of Object.values(voiceOrbPalettes)) {
    expect(colors).toHaveLength(4);
    for (const c of colors) expect(c).toMatch(/^#[0-9a-f]{6}$/);
  }
});
