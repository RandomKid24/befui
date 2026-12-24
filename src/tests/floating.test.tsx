import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { keepInside } from '@/components/ui/floating-stage';
import RevenueStudio, { bestStep, whatIf } from '@/dashboards/revenue-studio';

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
const h1 = () => screen.getByRole('heading', { level: 1 });
afterEach(cleanup);

describe('floating stage', () => {
  it('a panel stops at the edge of its stage', () => {
    const home = { left: 16, top: 16, width: 200, height: 100 }, stage = { width: 1000, height: 600 };
    expect(keepInside({ x: 50, y: 20 }, home, stage)).toEqual({ x: 50, y: 20 });
    expect(keepInside({ x: -900, y: -900 }, home, stage)).toEqual({ x: -8, y: -8 });
    expect(keepInside({ x: 9000, y: 9000 }, home, stage)).toEqual({ x: 776, y: 476 });
  });
});

describe('floating dashboards', () => {
  it('revenue studio: a better step carries through to the money, and the best step really is the best', () => {
    const now = [640, 410, 190, 62, 48];
    expect(whatIf(now, 2, 0)).toEqual(now);
    expect(whatIf(now, 2, 5)).toEqual([640, 410, 190, 72, 55]);
    expect(whatIf(now, 3, 100).at(-1)).toBe(62); // never more than went in
    const best = bestStep(now, 5);
    for (let i = 0; i < 4; i++) expect(whatIf(now, best, 5).at(-1)!).toBeGreaterThanOrEqual(whatIf(now, i, 5).at(-1)!);
    render(<RevenueStudio />);
    click(/^New leads/);
    expect(h1()).toHaveTextContent('36 of every 100 new leads never get a first talk');
    click(/Find the step/);
    expect(h1()).toHaveTextContent('quotes never get a yes');
  });

});

// your own rows: none yet, far more than the demo has, and every change handed to your code
describe('floating dashboards with your data', () => {
  it('stand with nothing in them', () => {
    render(<RevenueStudio steps={[]} />);
    expect(document.body.textContent).not.toMatch(/NaN|undefined|Infinity/);
  });

  it('revenue studio: other steps, other money', () => {
    const onRemind = vi.fn();
    render(<RevenueStudio steps={[{ name: 'Visits', many: 'visits', next: 'an order', n: 48_000, waiting: [900, 400, 120], why: [] }, { name: 'Orders', many: 'orders', next: 'paid', n: 0, waiting: [0, 0], why: [] }, { name: 'Paid', many: '', next: '', n: 0, waiting: [], why: [] }]} deal={1200} goal={5_000_000} period="January" onRemind={onRemind} />);
    expect(document.body.textContent).not.toMatch(/NaN|undefined|Infinity/);
    expect(screen.getByRole('button', { name: 'Nobody waits that long' })).toBeDisabled();
    click(/^Visits/);
    click('Send a reminder to 120');
    expect(onRemind).toHaveBeenCalledWith('Visits');
  });

});
