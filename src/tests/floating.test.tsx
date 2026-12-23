import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { keepInside } from '@/components/ui/floating-stage';
import DealRadar, { chance, forecast } from '@/dashboards/deal-radar';
import InvoiceDeck, { cash, nextStep, worthChasing, type Invoice } from '@/dashboards/invoice-deck';
import OrderTrail, { trail } from '@/dashboards/order-trail';
import PeopleWall, { lacking, nextFit } from '@/dashboards/people-wall';
import RevenueStudio, { bestStep, whatIf } from '@/dashboards/revenue-studio';
import WarehouseFloor, { advice } from '@/dashboards/warehouse-floor';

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
  it('warehouse floor: a rack is late only when new stock cannot come in time, and an order never overfills it', () => {
    const rack = { id: 'X', item: '', from: '', stock: 30, room: 240, use: 10, wait: 5, cost: 1, box: 12, idle: 0 };
    expect(advice(rack).days).toBe(3);
    expect(advice(rack).state).toBe('late');
    expect(advice({ ...rack, stock: 200 }).state).toBe('fine');
    expect(advice(rack).order + 30).toBeLessThanOrEqual(240);
    render(<WarehouseFloor />);
    click(/^Add all/);
    click('Place the order');
    expect(h1()).not.toHaveTextContent('2 racks');
  });

  it('order trail: only sent goods can be billed, and only billed ones collected', () => {
    const t = trail({ qty: 10, price: 100, trips: [{ id: 'a', qty: 4, day: '', bill: { id: 'i', paid: 100, late: 0 } }, { id: 'b', qty: 3, day: '' }] });
    expect(t).toMatchObject({ value: 1000, sent: 7, billed: 4, paid: 100, toSend: 300, toBill: 300, toCollect: 300 });
    render(<OrderTrail />);
    click('Make the invoice');
    click('Send');
    click('Make the invoice');
    for (let b; (b = screen.queryAllByRole('button', { name: /^Record/ })[0]); ) fireEvent.click(b);
    expect(h1()).toHaveTextContent('This order is finished');
  });

  it('deal radar: silence halves the chance, a call brings it back', () => {
    const d = { id: 'a', who: '', what: '', rep: 'Asha', value: 1000, days: 10, quiet: 20, stage: '', odds: 0.5, next: '' };
    expect(chance(d)).toBe(0.25);
    expect(forecast([d, { ...d, quiet: 0 }, { ...d, days: 31 }])).toBe(750);
    render(<DealRadar />);
    const before = h1().textContent;
    click('I called');
    expect(h1().textContent).not.toBe(before);
  });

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

  it('people wall: finds the first dates that keep the team covered', () => {
    const t = { id: 'A', size: 4, need: 3 };
    const booked = [{ who: 'x', team: 'A', from: 2, days: 2, why: '' }];
    const ask = { who: 'y', team: 'A', from: 1, days: 2, why: '' };
    expect(lacking([...booked, ask], t, 1)).toBe(0);
    expect(lacking([...booked, ask], t, 2)).toBe(1);
    expect(nextFit(booked, ask, t)).toBe(4);
    expect(nextFit([{ ...booked[0]!, days: 8 }], ask, t)).toBeUndefined();
    render(<PeopleWall />);
    click(/^Offer/);
    expect(screen.getByRole('heading', { name: /4 people wait for an answer/ })).toBeInTheDocument();
    for (let i = 0; i < 4; i++) fireEvent.click(screen.queryByRole('button', { name: /^Offer/ }) ?? screen.getByRole('button', { name: /^Say yes/ }));
    expect(screen.getByRole('heading', { name: 'All answered' })).toBeInTheDocument();
  });

  it('invoice deck: only promises count, and the fewest invoices that close the gap come first', () => {
    const inv = (id: string, amount: number, late: number, promised?: number): Invoice => ({ id, who: id, what: '', amount, late, reminded: 0, promised });
    expect(cash([inv('a', 500_000, 9)], 1_000_000)[2]).toBe(-140_000);
    expect(cash([inv('a', 500_000, 9, 2)], 1_000_000).map((n) => n > 0)).toEqual([true, true, true, true, true, true]);
    expect(worthChasing([inv('a', 100, 5), inv('b', 300, 5), inv('c', 900, -2), inv('d', 200, 5, 1)], 350).map((i) => i.id)).toEqual(['b', 'a']);
    expect(worthChasing([inv('a', 100, 5)], 0)).toEqual([]);
    expect([inv('a', 1, 3), inv('a', 1, 20), inv('a', 1, 40), inv('a', 1, -3), inv('a', 1, 40, 0)].map(nextStep)).toEqual(['kind', 'firm', 'call', 'wait', 'wait']);
    render(<InvoiceDeck />);
    expect(h1()).toHaveTextContent('short');
    fireEvent.click(screen.getByRole('radio', { name: '30 Jan' }));
    fireEvent.click(within(screen.getByRole('region', { name: 'Chase these first' })).getAllByRole('button', { name: /Nova|Orbit/ })[0]!);
    fireEvent.click(screen.getByRole('radio', { name: '23 Jan' }));
    expect(h1()).toHaveTextContent('Salaries on 30 Jan are covered');
  });
});

// your own rows: none yet, far more than the demo has, and every change handed to your code
describe('floating dashboards with your data', () => {
  const many = <T,>(n: number, make: (i: number) => T) => Array.from({ length: n }, (_, i) => make(i));

  it('stand with nothing in them', () => {
    render(<><WarehouseFloor racks={[]} /><DealRadar deals={[]} /><RevenueStudio steps={[]} /><PeopleWall teams={[]} booked={[]} asks={[]} /><InvoiceDeck invoices={[]} plan={[]} /></>);
    expect(document.body.textContent).not.toMatch(/NaN|undefined|Infinity/);
  });

  it('invoice deck: shows seven of many, and tells your code who promised, was reminded and paid', () => {
    const on = { onRemind: vi.fn(), onPromise: vi.fn(), onPaid: vi.fn() };
    const invoices = many(60, (i): Invoice => ({ id: `I-${i}`, who: `Customer ${i}`, what: 'Chairs', amount: 10_000 + i, late: 60 - i, reminded: 0 }));
    render(<InvoiceDeck invoices={invoices} bank={0} big="Rent" plan={[{ label: '2 Jan', out: 100 }, { label: '9 Jan', out: 45_000 }]} {...on} />);
    expect(h1()).toHaveTextContent('Rent on 9 Jan are ₹45.1K short');
    expect(screen.getByText('7 of 60 unpaid invoices, the latest first')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('radio', { name: '2 Jan' }));
    click(/Remind them anyway/);
    click('It is paid');
    expect(on.onPromise).toHaveBeenCalledWith('I-0', 0);
    expect(on.onRemind).toHaveBeenCalledWith('I-0');
    expect(on.onPaid).toHaveBeenCalledWith('I-0', true);
  });

  it('people wall: many teams and big ones fit, other dates are handed over, and new rows replace the old', () => {
    const onAnswer = vi.fn(), teams = many(14, (i) => ({ id: `Team ${i}`, size: 45, need: 40 }));
    const booked = many(5, (i) => ({ id: `b${i}`, who: 'Same Name', team: 'Team 9', from: 0, days: 2, why: '' })), asks = [{ id: 'x', who: 'Same Name', team: 'Team 9', from: 0, days: 2, why: 'Trip' }];
    const { rerender } = render(<PeopleWall teams={teams} booked={booked} asks={asks} monday="2026-03-30" onAnswer={onAnswer} />);
    expect(screen.getByText('8 more teams with enough people')).toBeInTheDocument();
    expect(screen.getByText(/1 short, needs 40/)).toBeInTheDocument(); // the one team in trouble is on the wall
    click('Offer Wed 1 to Thu 2 April');
    expect(onAnswer).toHaveBeenCalledWith({ ...asks[0], from: 2 }, true);
    rerender(<PeopleWall teams={teams} booked={booked} asks={[{ ...asks[0]!, id: 'y', who: 'Someone Else' }]} monday="2026-03-30" onAnswer={onAnswer} />);
    expect(screen.getByRole('button', { name: /^Someone Else/ })).toBeInTheDocument();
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

  it('warehouse floor and deal radar take hundreds', () => {
    const onOrder = vi.fn(), onCalled = vi.fn();
    render(<WarehouseFloor racks={many(80, (i) => ({ id: `R${i}`, item: `Item ${i}`, stock: i ? 200 : 5, room: 240, use: 10, wait: 5, box: 4, cost: 100, idle: 0, from: 'Supplier' }))} onOrder={onOrder} />);
    click(/^Add/);
    click('Place the order');
    expect(onOrder).toHaveBeenCalledWith([expect.objectContaining({ id: 'R0' })], true);
    cleanup();
    render(<DealRadar deals={many(150, (i) => ({ id: `D${i}`, who: `Company ${i}`, what: 'Desks', rep: `Rep ${i % 7}`, value: 1000 * (i + 1), days: i % 90, quiet: i % 25, stage: 'Quote', odds: 0.4, next: 'Call' }))} target={1000} onCalled={onCalled} />);
    click('I called');
    expect(onCalled).toHaveBeenCalledTimes(1);
  });
});
