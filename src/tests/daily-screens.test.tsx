import type * as React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';
import AccountsOverview, { forecast, moves, type Accounts } from '@/dashboards/accounts-overview';
import HrOverview, { thinnest, type Staff } from '@/dashboards/hr-overview';
import OrdersOverview, { runway, type Stock } from '@/dashboards/orders-overview';
import SalesOverview, { isQuiet, type Deal } from '@/dashboards/sales-overview';

const TODAY = '2026-03-10';
const needs = () => within(screen.getByRole('complementary', { name: 'Needs you' }));
const figure = (name: RegExp) => screen.getByRole('tab', { name });

const deal = (d: Partial<Deal>): Deal => ({ id: 'D-1', company: 'Orbit', what: 'Desks', owner: 'Asha', amount: 100_000, stage: 'talking', since: '2026-03-01', spoke: '2026-03-09', ...d });
const chair: Stock = { id: 'S-1', item: 'Chair', branch: 'Pune', left: 20, perDay: 5, wait: 7, cost: 100 };
const empty: Accounts = { bank: 1000, invoices: [], bills: [], regular: [], lines: [], gst: [] };
const staff: Staff = {
  people: ['Asha', 'Ravi', 'Zoya', 'Joel'].map((name, i) => ({ id: `E-${i}`, name, team: 'Sales' })),
  leave: [{ id: 'L-1', person: 'E-0', kind: 'Holiday', from: '2026-03-12', to: '2026-03-13' }, { id: 'L-2', person: 'E-1', kind: 'Holiday', from: '2026-03-11', to: '2026-03-13', asked: true }],
  misses: [{ id: 'M-1', person: 'E-2', day: TODAY }], papers: [], roles: [],
};

describe('sales overview', () => {
  it('calls a deal quiet after two weeks without a word, unless a call is planned', () => {
    expect(isQuiet(deal({ spoke: '2026-02-24' }), TODAY)).toBe(true);
    expect(isQuiet(deal({ spoke: '2026-02-25' }), TODAY)).toBe(false);
    expect(isQuiet(deal({ spoke: '2026-01-01', next: '2026-03-20' }), TODAY)).toBe(false);
  });
  it('marks a call as made and tells your code', () => {
    const onAct = vi.fn();
    render(<SalesOverview deals={[deal({ next: '2026-03-08' })]} today={TODAY} target={0} onAct={onAct} />);
    expect(figure(/Calls to make/).textContent).toContain('1 should be done');
    fireEvent.click(needs().getByRole('button', { name: 'Called, Orbit' }));
    expect(onAct).toHaveBeenCalledWith('called', 'D-1');
    expect(figure(/Calls to make/).textContent).toContain('None today');
  });
});

describe('orders overview', () => {
  it('counts the days without an item, with and without a delivery on its way', () => {
    expect(runway(chair, TODAY)).toMatchObject({ lasts: 4, here: 7, without: 3, order: 85 });
    expect(runway(chair, TODAY, { id: 'P', supplier: 'X', stock: 'S-1', qty: 50, due: '2026-03-13', amount: 0 })).toMatchObject({ here: 3, without: 0 });
    expect(runway(chair, TODAY, { id: 'P', supplier: 'X', stock: 'S-1', qty: 50, due: '2026-03-01', amount: 0 }).here).toBe(1); // late: tomorrow at best
    expect(runway({ ...chair, perDay: 0 }, TODAY)).toMatchObject({ lasts: Infinity, without: 0 });
  });
  it('adds a delivery to the stock when it is received', () => {
    const { container } = render(<OrdersOverview orders={[]} stock={[chair]} purchases={[{ id: 'P-1', supplier: 'Wood Co', stock: 'S-1', qty: 80, due: TODAY, amount: 500 }]} today={TODAY} />);
    fireEvent.click(needs().getByRole('button', { name: 'Received, Wood Co' }));
    expect(container.querySelector('tbody')!.textContent).toContain('100');
    expect(figure(/Coming in/).textContent).toContain('0');
  });
});

describe('accounts overview', () => {
  it('puts every payment on the day it will really happen', () => {
    const list = moves({
      invoices: [{ id: 'I-1', customer: 'A', day: '2026-03-01', due: '2026-03-15', amount: 500, paid: 100, slow: 5 }, { id: 'I-2', customer: 'B', day: '2026-01-01', due: '2026-01-10', amount: 50, paid: 0 }],
      bills: [{ id: 'B-1', supplier: 'C', what: 'Wood', due: '2026-03-01', amount: 200, paid: 0 }],
      regular: [{ id: 'R', what: 'Rent', dayOfMonth: 31, amount: 300 }], gst: [{ month: '2026-02', charged: 90, credit: 40, due: '2026-03-20' }, { month: '2026-01', charged: 90, credit: 40, due: '2026-02-20', filed: true }],
    }, TODAY, '2026-04-30');
    expect(list.map((m) => [m.day, m.amount])).toEqual([['2026-03-10', -200], ['2026-03-17', 50], ['2026-03-20', 400], ['2026-03-20', -50], ['2026-03-31', -300], ['2026-04-30', -300]]);
    const { line, low } = forecast(250, list, TODAY, 52);
    expect(line[0]!.balance).toBe(50);
    expect(low).toEqual({ day: '2026-04-30', balance: -150 });
  });
  it('matching a bank line settles its bill, and paying a bill takes it off the bank', () => {
    const onAct = vi.fn();
    render(<AccountsOverview today={TODAY} safe={0} onAct={onAct} accounts={{ ...empty, bank: 900_000, invoices: [{ id: 'I-1', customer: 'Asha', day: '2026-02-01', due: '2026-03-01', amount: 100_000, paid: 0 }], bills: [{ id: 'B-1', supplier: 'Wood Co', what: 'Wood', due: TODAY, amount: 300_000, paid: 0 }], lines: [{ id: 'K-1', day: TODAY, text: 'NEFT', amount: 100_000, fits: 'I-1' }] }} />);
    expect(needs().queryByRole('button', { name: 'Remind, Asha' })).toBeNull(); // the bank already has the money
    fireEvent.click(needs().getByRole('button', { name: 'Match, Asha' }));
    expect(figure(/To collect/).textContent).toContain('₹0');
    fireEvent.click(needs().getByRole('button', { name: 'Paid, Wood Co' }));
    expect(figure(/In the bank/).textContent).toContain('₹6L');
    expect(onAct.mock.calls).toEqual([['match', 'K-1'], ['pay', 'B-1']]);
  });
});

describe('hr overview', () => {
  it('finds the day a leave would leave the fewest people', () => {
    expect(thinnest(staff.leave[1]!, staff)).toEqual({ day: '2026-03-12', left: 2, of: 4 });
  });
  it('counts who is here, and says yes or no to leave', () => {
    const onAct = vi.fn();
    render(<HrOverview staff={staff} today={TODAY} onAct={onAct} />);
    expect(figure(/Here today/).textContent).toContain('3 of 4');
    expect(figure(/Leave to decide/).textContent).toContain('1 would leave a team thin');
    fireEvent.click(needs().getByRole('button', { name: 'Say no, Ravi' }));
    expect(onAct).toHaveBeenCalledWith('refuse', 'L-2');
    expect(figure(/Leave to decide/).textContent).toContain('Nothing waiting');
  });
});

it.each<[string, React.ReactElement]>([['sales', <SalesOverview />], ['orders', <OrdersOverview />], ['accounts', <AccountsOverview />], ['hr', <HrOverview />], ['sales, empty', <SalesOverview deals={[]} />], ['orders, empty', <OrdersOverview orders={[]} stock={[]} purchases={[]} />], ['accounts, empty', <AccountsOverview accounts={empty} />], ['hr, empty', <HrOverview staff={{ people: [], leave: [], misses: [], papers: [], roles: [] }} />]])('%s: every figure opens and has no accessibility faults', async (_, ui) => {
  const { container } = render(ui);
  for (const tab of screen.getAllByRole('tab')) { fireEvent.click(tab); expect(container.textContent).not.toMatch(/NaN|undefined|Infinity|Invalid/); }
  expect((await axe(container)).violations).toEqual([]);
}, 20_000);
