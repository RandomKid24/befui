import * as React from 'react';
import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { closeTab, openTab, TabsShell, type TabsState } from '@/components/ui/tabs-shell';
import CashAhead, { ahead, demoData as cashDemo, fix, type CashAheadData } from '@/dashboards/cash-ahead';
import OfficeDesk, { demoData as deskDemo, share } from '@/dashboards/office-desk';
import SalesHome, { demoData as salesDemo } from '@/dashboards/sales-home';

const TODAY = '2026-06-30';
beforeEach(() => vi.stubGlobal('localStorage', { getItem: () => null, setItem: () => undefined }));

describe('tabs', () => {
  const s: TabsState = { open: ['a', 'b', 'c'], active: 'a', beside: 'b' };
  it('opens next to the page in front, and never twice', () => {
    expect(openTab({ open: ['a', 'b'], active: 'a' }, 'x')).toEqual({ open: ['a', 'x', 'b'], active: 'x', beside: undefined });
    expect(openTab(s, 'x', true)).toEqual({ open: ['a', 'b', 'x', 'c'], active: 'a', beside: 'x' });
    expect(openTab(s, 'c')).toEqual({ open: ['a', 'b', 'c'], active: 'c', beside: 'b' });
    expect(openTab(s, 'b')).toBe(s);
    expect(openTab(s, 'a', true)).toBe(s);
    expect(openTab({ open: [], active: '' }, 'x')).toMatchObject({ open: ['x'], active: 'x' });
  });
  it('brings the page beside, or a neighbour, to the front when one closes', () => {
    expect(closeTab(s, 'a')).toEqual({ open: ['b', 'c'], active: 'b' });
    expect(closeTab(s, 'b')).toEqual({ open: ['a', 'c'], active: 'a' });
    expect(closeTab({ open: ['a', 'b', 'c'], active: 'c' }, 'c')).toEqual({ open: ['a', 'b'], active: 'b' });
    expect(closeTab({ open: ['a'], active: 'a' }, 'a')).toEqual({ open: [], active: '' });
  });
  it('keeps what was typed, leaves out records that are gone, and moves tabs with the keyboard', () => {
    const page = (id: string) => (id === 'gone' ? undefined : { label: id.toUpperCase(), body: () => <input aria-label={`field ${id}`} /> });
    const Desk = () => { const [v, set] = React.useState<TabsState>({ open: ['gone', 'a', 'b'], active: 'gone' }); return <TabsShell brand="X" menu={[{ label: 'M', ids: ['a', 'b', 'gone'] }]} page={page} value={v} onChange={set} />; };
    const { container } = render(<Desk />), names = () => [...container.querySelectorAll<HTMLElement>('[data-name]')].map((t) => t.dataset.name);
    expect(names()).toEqual(['a', 'b']);
    fireEvent.change(screen.getByLabelText('field a'), { target: { value: 'kept' } });
    fireEvent.click(container.querySelector('[data-name="b"]')!);
    fireEvent.keyDown(container.querySelector('[data-name="b"]')!, { key: 'ArrowLeft', shiftKey: true });
    expect(names()).toEqual(['b', 'a']);
    expect(document.activeElement).toBe(container.querySelector('[data-name="b"]'));
    fireEvent.keyDown(document.activeElement!, { key: 'Delete' });
    expect(names()).toEqual(['a']);
    expect(screen.getByLabelText('field a')).toHaveValue('kept');
    fireEvent.click(screen.getByLabelText('Close A'));
    expect(screen.getByText('No page is open')).toBeInTheDocument();
  });
});

describe('office desk', () => {
  it('gives goods to the order promised first', () => {
    const items = [{ id: 'x', name: 'X', unit: 'piece', stock: 5, price: 1 }], o = (id: string, due: string, qty: number, sent?: boolean) => ({ id, customer: 'c', day: TODAY, due, lines: [{ item: 'x', qty }], sent });
    const { of, left } = share(items, [o('late', '2026-07-09', 4), o('soon', '2026-07-01', 3), o('done', '2026-06-01', 9, true)]);
    expect([of.get('soon')![0]!.short, of.get('late')![0]!.short, of.has('done'), left.get('x')]).toEqual([0, 2, false, 0]);
  });
  it('turns an order ready beside the item it waited for', async () => {
    const onAct = vi.fn(), { container } = render(<OfficeDesk data={deskDemo(TODAY)} onAct={onAct} />);
    const order = screen.getByRole('region', { name: 'SO-1045 Old Mill Cafe' });
    expect(within(order).getByRole('button', { name: 'Waits for goods' })).toBeDisabled();
    fireEvent.click(within(order).getByRole('button', { name: 'Oak table' }));
    fireEvent.click(within(screen.getByRole('region', { name: 'Oak table' })).getByRole('button', { name: 'Receive 10' }));
    fireEvent.click(within(order).getByRole('button', { name: 'Send order' }));
    expect(onAct.mock.calls.map(([a]) => a)).toEqual([{ kind: 'restock', item: 'oak-table', qty: 10 }, { kind: 'send', order: 'SO-1045' }]);
    expect(within(order).getByText('Sent')).toBeInTheDocument();
    expect((await axe(container)).violations).toEqual([]);
  });
  it('holds with nothing in it', () => {
    render(<OfficeDesk data={{ name: 'E', user: 'A B', today: TODAY, items: [], customers: [], orders: [], bills: [] }} />);
    expect(screen.getByRole('heading', { name: 'Nothing left to send' })).toBeInTheDocument();
  });
});

describe('cash ahead', () => {
  const data: CashAheadData = { name: 'T', user: 'A B', today: TODAY, past: [50, 100], keep: 20, moves: [{ id: 'late', who: 'L', what: '', day: '2026-06-20', amount: 10 }, { id: 'tax', who: 'T', what: '', day: '2026-07-03', amount: -60, fixed: true }, { id: 'wood', who: 'W', what: '', day: '2026-07-02', amount: -40 }, { id: 'in', who: 'I', what: '', day: '2026-07-08', amount: 50 }] };
  it('counts late money tomorrow, and a payment that waits on its new day', () => {
    expect(ahead(data, {}, 9)).toEqual([100, 110, 70, 10, 10, 10, 10, 10, 60, 60]);
    expect(ahead(data, { wood: 7 }, 9)).toEqual([100, 110, 110, 50, 50, 50, 50, 50, 100, 60]);
  });
  it('offers the shortest wait that is enough, never for a fixed payment', () => {
    expect(fix(data)).toMatchObject({ move: { id: 'wood' }, days: 7 });
    expect(fix(data, { wood: 7 })).toBeUndefined();
    expect(fix({ ...data, moves: data.moves.filter((m) => m.id !== 'wood'), keep: 60 })).toBeUndefined();
  });
  it('takes the advice, and undoes it', async () => {
    const onShifts = vi.fn(), { container } = render(<CashAhead data={cashDemo(TODAY)} onShifts={onShifts} />);
    fireEvent.click(screen.getByRole('button', { name: 'Pay 2 weeks later' }));
    expect(onShifts).toHaveBeenLastCalledWith({ 'M-3': 14 });
    expect(screen.getByRole('heading', { name: 'That is enough' })).toBeInTheDocument();
    expect((await axe(container)).violations).toEqual([]);
    fireEvent.click(screen.getByRole('button', { name: 'Undo changes' }));
    expect(onShifts).toHaveBeenLastCalledWith({});
  });
  it('unfolds the bar, closes it with Escape, and opens the page picked', () => {
    render(<CashAhead data={cashDemo(TODAY)} />);
    const menu = screen.getByRole('button', { name: 'Payments', expanded: false });
    fireEvent.click(menu);
    expect(menu).toHaveAttribute('aria-expanded', 'true');
    fireEvent.keyDown(document, { key: 'Escape' });
    expect(menu).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(menu);
    fireEvent.click(screen.getByRole('button', { name: /^Late/ }));
    expect(screen.getByRole('heading', { name: 'Late' })).toBeInTheDocument();
  });
  it('holds with no payments and no history', () => {
    render(<CashAhead data={{ name: 'E', user: 'A B', today: TODAY, past: [], moves: [], keep: 0 }} />);
    expect(screen.getByRole('heading', { name: 'You have enough for six weeks' })).toBeInTheDocument();
  });
});

describe('sales home', () => {
  it('follows a stage, moves a deal to won, and can undo it', async () => {
    const onAct = vi.fn(), { container } = render(<SalesHome data={salesDemo(TODAY)} onAct={onAct} />);
    fireEvent.click(within(screen.getByRole('region', { name: 'Stages' })).getByRole('button', { name: /Ready to sign/ }));
    const deals = screen.getByRole('region', { name: 'Open deals' });
    expect(within(deals).getAllByRole('button', { expanded: false })).toHaveLength(2);
    fireEvent.click(within(deals).getByRole('button', { name: /Harbour House/ }));
    const won = () => within(screen.getByRole('region', { name: 'Won this month' })).getByText(/^₹[\d.]+L$/).textContent, before = won();
    fireEvent.click(within(deals).getByRole('button', { name: 'Mark as won' }));
    expect(onAct).toHaveBeenLastCalledWith({ kind: 'won', deal: 'D-412' });
    expect(won()).not.toBe(before);
    expect((await axe(container)).violations).toEqual([]);
    act(() => { fireEvent.click(screen.getByRole('button', { name: 'Undo' })); });
    expect(won()).toBe(before);
  });
  it('holds with nothing in it', () => {
    render(<SalesHome data={{ name: 'E', user: 'A B', today: TODAY, deals: [], tasks: [], won: [] }} />);
    expect(screen.getByText('No open deals here.')).toBeInTheDocument();
  });
});
