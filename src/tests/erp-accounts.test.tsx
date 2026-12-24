import { fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';
import AccountsOverview, { forecast, moves, type Accounts } from '@/blocks/erp-starter/accounts';

const TODAY = '2026-03-10';
const needs = () => within(screen.getByRole('complementary', { name: 'Needs you' }));
const figure = (name: RegExp) => screen.getByRole('tab', { name });

const empty: Accounts = { bank: 1000, invoices: [], bills: [], regular: [], lines: [], gst: [] };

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

it('the accounts hold with nothing in them', async () => {
  const { container } = render(<AccountsOverview accounts={empty} today={TODAY} />);
  for (const tab of screen.getAllByRole('tab')) { fireEvent.click(tab); expect(container.textContent).not.toMatch(/NaN|undefined|Infinity|Invalid/); }
  expect((await axe(container)).violations).toEqual([]);
}, 20_000);
