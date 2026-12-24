import { describe, expect, it } from 'vitest';
import { keepInside } from '@/components/ui/floating-stage';

describe('floating stage', () => {
  it('a panel stops at the edge of its stage', () => {
    const home = { left: 16, top: 16, width: 200, height: 100 }, stage = { width: 1000, height: 600 };
    expect(keepInside({ x: 50, y: 20 }, home, stage)).toEqual({ x: 50, y: 20 });
    expect(keepInside({ x: -900, y: -900 }, home, stage)).toEqual({ x: -8, y: -8 });
    expect(keepInside({ x: 9000, y: 9000 }, home, stage)).toEqual({ x: 776, y: 476 });
  });
});
