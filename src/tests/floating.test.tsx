import * as React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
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
    const t = trail({ qty: 10, price: 100, stock: 0, trips: [{ id: 'a', qty: 4, day: '', bill: { id: 'i', paid: 100, late: 0 } }, { id: 'b', qty: 3, day: '' }] });
    expect(t).toMatchObject({ value: 1000, sent: 7, billed: 4, paid: 100, toSend: 300, toBill: 300, toCollect: 300 });
    render(<OrderTrail />);
    click('Make the invoice');
    click('Send');
    click('Make the invoice');
    for (let b; (b = screen.queryAllByRole('button', { name: /^Record/ })[0]); ) fireEvent.click(b);
    expect(h1()).toHaveTextContent('This order is finished');
  });

  it('deal radar: silence halves the chance, a call brings it back', () => {
    const d = { id: 'a', who: '', what: '', rep: 0, value: 1000, days: 10, quiet: 20, stage: '', odds: 0.5, next: '' };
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
    expect(h1()).toHaveTextContent('Salaries on 30 January are covered');
  });
});
