import * as React from 'react';
import { fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';
import OwnerOverview, { periodOf, stockAdvice, type Books } from '@/dashboards/owner-overview';
import { csvCell } from '@/components/ui/work-screen';

const none: Books = { invoices: [], payments: [], orders: [], stock: [], approvals: [] };
const books: Books = {
  invoices: [
    { id: 'I-1', customer: 'Asha', branch: 'Pune', day: '2026-03-02', due: '2026-03-12', amount: 1000, paid: 400 },
    { id: 'I-2', customer: 'Ravi', branch: 'Mumbai', day: '2026-03-20', due: '2026-04-19', amount: 3000, paid: 3000 },
    { id: 'I-3', customer: 'Joel', branch: 'Pune', day: '2026-02-01', due: '2026-02-01', amount: 2000, paid: 2000 },
  ],
  payments: [{ id: 'P-1', invoice: 'I-2', customer: 'Ravi', branch: 'Mumbai', day: '2026-03-21', way: 'UPI', amount: 3000 }],
  orders: [{ id: 'O-1', customer: 'Zoya', branch: 'Pune', promised: '2026-03-30', items: '2 desks', amount: 500 }],
  stock: [{ id: 'S-1', item: 'Chair', branch: 'Pune', left: 10, perDay: 5, wait: 4 }],
  approvals: [{ id: 'A-1', what: 'Paint', from: 'Colour Co', amount: 700 }],
};
const show = (props: Partial<React.ComponentProps<typeof OwnerOverview>> = {}) => render(<OwnerOverview books={books} today="2026-03-31" target={0} {...props} />);
const tab = (name: RegExp) => screen.getByRole('tab', { name });

describe('owner overview', () => {
  it('compares with the same days before, also after a short month or over a new year', () => {
    expect(periodOf('month', '2026-03-31')).toMatchObject({ from: '2026-03-01', end: '2026-03-31', was: '2026-02-01', wasTo: '2026-02-28' });
    expect(periodOf('month', '2026-01-10')).toMatchObject({ from: '2026-01-01', end: '2026-01-31', was: '2025-12-01', wasTo: '2025-12-10', wasEnd: '2025-12-31' });
    expect(periodOf('last', '2026-03-05')).toMatchObject({ from: '2026-02-01', to: '2026-02-28', was: '2026-01-01', wasTo: '2026-01-31' });
    expect(periodOf('week', '2026-03-03')).toMatchObject({ from: '2026-02-25', to: '2026-03-03', was: '2026-02-18', wasTo: '2026-02-24' });
  });

  it('says when stock runs out too soon and how much to order', () => {
    expect(stockAdvice(books.stock[0]!)).toEqual({ days: 2, short: true, order: 80 });
    expect(stockAdvice({ ...books.stock[0]!, ordered: true }).short).toBe(false);
    expect(stockAdvice({ ...books.stock[0]!, perDay: 0 })).toEqual({ days: Infinity, short: false, order: 0 });
  });

  it('adds the figures up from the rows, for all branches and for one', () => {
    show();
    expect(tab(/^Sales/)).toHaveTextContent('₹4K');
    expect(tab(/^Sales/)).toHaveTextContent('100% more than Feb');
    expect(tab(/^Money received/)).toHaveTextContent('₹3K');
    expect(tab(/^Unpaid/)).toHaveTextContent('₹600');
    expect(tab(/^Orders/)).toHaveTextContent('1 should have gone');
    expect(tab(/^Low stock/)).toHaveTextContent('1');
  });

  it('a figure opens its rows, a column narrows them, and search works inside that', () => {
    show();
    const table = () => within(screen.getByRole('table')).getAllByRole('row').length - 1;
    expect(table()).toBe(2);
    fireEvent.click(screen.getByRole('button', { name: /^Fri,? 20 Mar/ }));
    expect(table()).toBe(1);
    fireEvent.click(tab(/^Unpaid/));
    expect(screen.getByRole('table')).toHaveTextContent('19 days late');
    fireEvent.change(screen.getByLabelText('Search unpaid bills'), { target: { value: 'nobody' } });
    expect(screen.getByRole('table')).toHaveTextContent('Nothing matches');
  });

  it('every action tells the app which row, and leaves the list', () => {
    const onAct = vi.fn();
    show({ onAct });
    for (const name of ['Approve, Paint', 'Sent, Zoya', 'Order 80, Chair', 'Remind, Asha']) fireEvent.click(screen.getByRole('button', { name }));
    expect(onAct.mock.calls).toEqual([['approve', 'A-1'], ['send', 'O-1'], ['order', 'S-1'], ['remind', 'I-1']]);
    expect(screen.getByText('Nothing is waiting for you.')).toBeInTheDocument();
    expect(tab(/^Orders/)).toHaveTextContent('0');
  });

  it('works with nothing in it', () => {
    show({ books: none });
    for (const t of screen.getAllByRole('tab')) { fireEvent.click(t); expect(screen.getByRole('table')).toBeInTheDocument(); }
  });

  it('exports text a spreadsheet will not run', () => {
    expect(csvCell('=SUM(A1)')).toBe(`"'=SUM(A1)"`);
    expect(csvCell('5" pipe')).toBe('"5"" pipe"');
    expect(csvCell(-20)).toBe('"-20"');
  });

  it('has no accessibility violations', async () => {
    const { container } = render(<OwnerOverview />);
    expect((await axe(container, { rules: { region: { enabled: false } } })).violations.map((v) => `${v.id}: ${v.nodes[0]?.html.slice(0, 140)}`)).toEqual([]);
  });
});
