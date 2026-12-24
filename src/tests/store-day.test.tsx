import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import StoreDay, { counter, demoDay, doneBy, gaps, halves, pace, shelf, usualDay, whoStays, type Bill, type StoreDayData } from '@/dashboards/store-day';

afterEach(cleanup);
const bill = (id: string, at: number, amount: number, more: Partial<Bill> = {}): Bill => ({ id, shop: 'a', at, amount, pay: 'cash', items: [], ...more });
// a small shop that is open from 10 am to 2 pm and sells the same every half hour
const small: StoreDayData = {
  day: '2026-03-10', now: 720, open: 600, close: 840, usual: { a: [Array(8).fill(100)], b: [Array(8).fill(100)] },
  shops: [{ id: 'a', name: 'North', float: 500 }, { id: 'b', name: 'South', float: 0 }],
  bills: [bill('1', 605, 300, { items: [['Milk', 8]] }), bill('2', 700, 200, { pay: 'upi' }), bill('3', 710, -50), bill('4', 715, 90, { shop: 'b', pay: 'card' })],
  shifts: [{ id: 's1', who: 'Ana', shop: 'a', from: 600, to: 780 }],
  stock: [{ id: 'm', item: 'Milk', shop: 'a', had: 10, usual: 16 }, { id: 'n', item: 'Milk', shop: 'b', had: 90, usual: 10 }],
};
const flat = (t: number) => (t - 600) / 240;

describe('store day rules', () => {
  it('adds sales up by half hour, and keeps a late bill in the last one', () => expect(halves([bill('1', 600, 10), bill('2', 629, 5), bill('3', 999, 7)], 600, 720)).toEqual([15, 0, 0, 7]));
  it('finds the usual day in past weeks', () => expect(usualDay([[4], [10], [6], [8]], 2)).toEqual([{ lo: 4, mid: 7, hi: 10 }, { lo: 0, mid: 0, hi: 0 }]));
  it('counts a started half hour in part', () => expect(doneBy([100, 100, 100], 600, 645)).toBe(150));
  it('does not trust the first bill of the morning', () => {
    expect(pace(500, 0, 1000)).toBe(6);
    expect(pace(1000, 500, 1000)).toBeCloseTo(1.83, 2);
    expect(pace(5, 0, 0)).toBe(1);
  });
  it('says when the shelf is empty and how many are missing', () => {
    const s = small.stock[0]!, r = shelf(s, [{ at: 605, qty: 8 }], 720, 600, 840, flat);
    expect(r.left).toBe(2); // 8 of 16 went in half the day, so 8 more are wanted and 6 are missing
    expect(r.out).toBeCloseTo(750, 5);
    expect(r.lack).toBeCloseTo(6, 5);
    const helped = shelf({ ...s, comes: [{ at: 735, qty: 20 }] }, [{ at: 605, qty: 8 }], 720, 600, 840, flat);
    expect(helped.out).toBeUndefined();
    expect(helped.spare).toBeGreaterThan(0);
    expect(shelf(s, [{ at: 660, qty: 10 }], 720, 600, 840, flat).out).toBe(660);
  });
  it('joins short hours, and only asks someone who is there and under ten hours', () => {
    const shifts = [{ id: '1', who: 'A', shop: 'a', from: 600, to: 660 }, { id: '2', who: 'B', shop: 'a', from: 540, to: 720 }, { id: '3', who: 'C', shop: 'a', from: 60, to: 700 }];
    expect(gaps(counter(shifts, [30, 31, 70, 80], 600, 30), 600)).toEqual([{ from: 660, to: 720, more: 1 }, { from: 720, to: 840, more: 3 }]);
    expect(whoStays(shifts, { to: 780 }, 690)?.who).toBe('B');
    expect(whoStays(shifts, { to: 780 }, 730)).toBeUndefined();
  });
});

const time = () => screen.getByRole('slider', { name: 'Time of day' });
const pick = (name: string) => fireEvent.click(screen.getByRole('button', { name }));
describe('store day', () => {
  it('goes back in time everywhere at once', () => {
    render(<StoreDay data={small} />);
    const paper = screen.getByRole('complementary', { name: 'Receipt of the day' });
    expect(within(paper).getByText('₹540')).toBeTruthy();
    fireEvent.change(time(), { target: { value: '660' } });
    expect(within(paper).getAllByText('₹300').length).toBe(2);
    expect(screen.queryByRole('button', { name: /^Bring/ })).toBeNull(); // the past cannot be changed
    fireEvent.click(screen.getByRole('button', { name: 'Back to 12 pm' }));
    fireEvent.change(time(), { target: { value: '830' } }); // the future cannot be read
    expect(time().getAttribute('aria-valuetext')).toBe('12 pm, ₹540 sold');
  });
  it('takes stock from the shop that has some to spare', () => {
    const onAct = vi.fn();
    render(<StoreDay data={small} onAct={onAct} />);
    fireEvent.click(screen.getByRole('button', { name: 'Bring 10 Milk for North' }));
    expect(onAct).toHaveBeenCalledWith({ kind: 'bring', item: 'Milk', qty: 10, from: 'b', to: 'a' });
    expect(screen.queryByText(/Gone about/)).toBeNull();
    expect(screen.getByText('10 more at 12:45 pm')).toBeTruthy();
  });
  it('changes a shift with the keys and reports it once', () => {
    const onAct = vi.fn();
    render(<StoreDay data={small} onAct={onAct} />);
    pick('North');
    const end = screen.getByRole('slider', { name: 'Ana works until' });
    fireEvent.change(end, { target: { value: '840' } });
    fireEvent.keyUp(end, { key: 'ArrowRight' }); fireEvent.blur(end);
    expect(onAct.mock.calls).toEqual([[{ kind: 'shift', shift: 's1', until: 840 }]]);
    fireEvent.change(end, { target: { value: '610' } }); // not before now
    expect(end.getAttribute('aria-valuetext')).toBe('12:30 pm');
  });
  it('closes a shop with the difference in its drawer', () => {
    const onAct = vi.fn();
    render(<StoreDay data={{ ...small, now: 840 }} onAct={onAct} />);
    pick('North');
    expect((screen.getByRole('button', { name: 'Close North for the day' }) as HTMLButtonElement).disabled).toBe(true);
    fireEvent.change(screen.getByLabelText('Cash you counted'), { target: { value: '700' } });
    expect(screen.getByText('₹50 short')).toBeTruthy(); // 500 at opening, 300 taken, 50 given back
    fireEvent.click(screen.getByRole('button', { name: 'Close North for the day' }));
    expect(onAct).toHaveBeenCalledWith({ kind: 'close', shop: 'a', counted: 700, short: 50 });
    expect(screen.getByText('Closed')).toBeTruthy();
  });
  it('lists the bills behind a line of the receipt', () => {
    render(<StoreDay data={small} />);
    fireEvent.click(screen.getByRole('button', { name: /^Cash/ }));
    expect(within(screen.getByRole('dialog')).getAllByRole('listitem').map((l) => l.textContent)).toEqual(['311:50 am, North, Cash-₹50', '110:05 am, North, Cash₹300']);
  });
  it('shows new data, asks for another day, and holds with nothing', () => {
    const onDay = vi.fn(), { rerender } = render(<StoreDay data={small} onDay={onDay} />);
    fireEvent.click(screen.getByRole('button', { name: 'Day before' }));
    expect(onDay).toHaveBeenCalledWith('2026-03-09');
    rerender(<StoreDay data={{ ...small, bills: [...small.bills, bill('5', 719, 1000)] }} onDay={onDay} />);
    expect(time().getAttribute('aria-valuetext')).toBe('12 pm, ₹1,540 sold');
    rerender(<StoreDay data={{ ...small, shops: [], bills: [], shifts: [], stock: [], usual: {} }} />);
    expect(screen.getByText('No shops yet.')).toBeTruthy();
    expect(screen.getByText('No items to watch yet.')).toBeTruthy();
    expect(document.body.textContent).not.toMatch(/NaN|Infinity|undefined/);
  });
  it('stays quick and short with sixty shops', () => {
    const d = demoDay('2026-12-24'), many = Array.from({ length: 15 }, (_, i) => i);
    const big: StoreDayData = { ...d, shops: many.flatMap((i) => d.shops.map((s) => ({ ...s, id: s.id + i }))), bills: many.flatMap((i) => d.bills.map((b) => ({ ...b, id: b.id + i, shop: b.shop + i }))), shifts: many.flatMap((i) => d.shifts.map((s) => ({ ...s, id: s.id + i, shop: s.shop + i }))), stock: many.flatMap((i) => d.stock.map((s) => ({ ...s, id: s.id + i, shop: s.shop + i }))), usual: Object.fromEntries(many.flatMap((i) => Object.entries(d.usual).map(([k, v]) => [k + i, v]))) };
    render(<StoreDay data={big} />);
    const from = performance.now();
    act(() => { fireEvent.change(time(), { target: { value: '800' } }); });
    expect(performance.now() - from).toBeLessThan(1000);
    expect(screen.getAllByRole('img').length).toBe(8);
    expect(screen.getByText('and 48 more shops')).toBeTruthy();
  });
  it('has no accessibility faults, for all shops and for one', async () => {
    const { container } = render(<StoreDay />);
    expect((await axe(container)).violations).toEqual([]);
    pick('Baner');
    expect((await axe(container)).violations).toEqual([]);
  });
});
