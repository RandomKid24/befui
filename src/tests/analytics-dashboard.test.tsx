import * as React from 'react';
import { act, fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { WidgetBoard, type WidgetPlace } from '@/components/ui/widget-board';
import AnalyticsDashboard, { demoData, lasting, orderValue, quiet, report, type AnalyticsData } from '@/dashboards/analytics-dashboard';

const TODAY = '2026-06-30';
const order = (id: string, at: string, customer: string, qty: number, due?: string) => ({ id, at: `${at}T10:00`, customer, items: [['p', qty, 100]] as const, due });
const small: AnalyticsData = {
  name: 'Test', user: 'A B', today: TODAY, goals: { month: 10000, again: 0.5 },
  customers: [{ id: 'a', name: 'Ann', kind: 'Cafes' }, { id: 'b', name: 'Bo', kind: 'Hotels' }],
  products: [{ id: 'p', name: 'Mug', cost: 60, stock: 20 }, { id: 'q', name: 'Jug', cost: 10, stock: 5 }],
  orders: [order('1', '2026-05-20', 'a', 10), order('2', '2026-06-05', 'a', 20), order('3', '2026-06-30', 'a', 30, '2026-07-05'), order('4', '2026-06-10', 'b', 10, '2026-06-25'), order('5', '2026-06-11', 'gone', 1)],
};
const empty: AnalyticsData = { ...small, name: 'Empty', customers: [], products: [], orders: [] };
// newer Node versions hide the test browser's own storage
const store = new Map<string, string>();
beforeEach(() => { store.clear(); vi.stubGlobal('localStorage', { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) }); });

describe('analytics figures', () => {
  it('counts both end days, and splits by kind even when narrowed to one', () => {
    const r = report(small, '2026-06-01', TODAY);
    expect([r.n, r.orders.length, r.sales, r.profit]).toEqual([30, 4, 6100, 2440]);
    expect(r.days.at(-1)).toMatchObject({ sales: 3000, orders: 1 });
    expect(r.fresh).toBe(2); // Bo, and the customer who is no longer in the list
    expect(r.again).toBeCloseTo(1 / 3);
    const hotels = report(small, '2026-06-01', TODAY, 'Hotels');
    expect(hotels.sales).toBe(1000);
    expect([...hotels.kinds.keys()]).toEqual(['Cafes', 'Hotels', 'Other']);
  });
  it('averages each weekday over how often it came', () => {
    // 1 to 9 June 2026: two Mondays, two Tuesdays, one of the others
    const data = { ...small, orders: [order('1', '2026-06-01', 'a', 1), order('2', '2026-06-08', 'a', 3), order('3', '2026-06-03', 'a', 5)] };
    expect(report(data, '2026-06-01', '2026-06-09').week).toEqual([200, 0, 500, 0, 0, 0, 0]);
  });
  it('knows how long stock lasts, and that a product nobody buys does not run out', () => {
    expect([...lasting(small)]).toEqual([['p', 9], ['q', Infinity]]);
  });
  it('calls a customer quiet only when they are late by their own habit', () => {
    const every = (id: string, days: string[]) => days.map((d, i) => order(`${id}${i}`, d, id, 1));
    const data = { ...small, orders: [...every('a', ['2026-04-01', '2026-04-08', '2026-04-15']), ...every('b', ['2026-03-01', '2026-04-10', '2026-05-20'])] };
    expect(quiet(data).map((c) => [c.id, c.usual, c.since])).toEqual([['a', 7, 76]]);
  });
  it('has demo data that hangs together', () => {
    const d = demoData(TODAY);
    expect(d.orders.every((o) => o.at.slice(0, 10) <= TODAY && orderValue(o) > 0)).toBe(true);
    expect(new Set(d.orders.map((o) => o.id)).size).toBe(d.orders.length);
    expect(d.goals.month).toBeGreaterThan(0);
  });
});

describe('analytics dashboard', () => {
  it('narrows the whole board to one kind of customer', () => {
    render(<AnalyticsDashboard data={small} />);
    const sales = () => within(screen.getByRole('region', { name: 'Sales' }));
    expect(sales().getByText('₹6.1K')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: /Hotels/ }));
    expect(sales().getByText('₹1K')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Only Hotels. Show everyone' }));
    expect(sales().getByText('₹6.1K')).toBeInTheDocument();
  });
  it('answers from the data, and hands typed questions to your own assistant', async () => {
    const { unmount } = render(<AnalyticsDashboard data={small} />);
    fireEvent.click(screen.getByRole('button', { name: 'Who owes us money?' }));
    expect(await screen.findByText('₹1,000 is late, from 1 customer. The longest wait is for Bo, 5 days.')).toBeInTheDocument();
    unmount();
    const onAsk = vi.fn().mockRejectedValueOnce(new Error('down')).mockResolvedValue('Forty two.');
    render(<AnalyticsDashboard data={small} onAsk={onAsk} />);
    const ask = (q: string) => { const box = screen.getByLabelText('Your question'); fireEvent.change(box, { target: { value: q } }); fireEvent.submit(box.closest('form')!); };
    ask('why?');
    expect(await screen.findByText('That did not work. Please ask again.')).toBeInTheDocument();
    ask('how many?');
    expect(await screen.findByText('Forty two.')).toBeInTheDocument();
    expect(onAsk).toHaveBeenLastCalledWith('how many?');
  });
  it('reports a reminder once', async () => {
    const onAct = vi.fn();
    render(<AnalyticsDashboard data={small} onAct={onAct} />);
    fireEvent.click(screen.getByRole('button', { name: /To collect/ }));
    fireEvent.click(await screen.findByRole('button', { name: /Bo4,/ }));
    fireEvent.click(await screen.findByRole('button', { name: /Mug10 at/ }).then(() => screen.getByRole('dialog')).then((d) => within(d).getByText('Mug')));
    fireEvent.click(await screen.findByRole('button', { name: /BoHotels/ }));
    const send = await screen.findByRole('button', { name: 'Send a reminder' });
    fireEvent.click(send); fireEvent.click(send);
    expect(onAct.mock.calls).toEqual([[{ kind: 'remind', customer: 'b', orders: ['4'] }]]);
  });
  it('remembers the board in the browser, and leaves that to you with onBoard', () => {
    const first = render(<AnalyticsDashboard data={small} />);
    fireEvent.click(screen.getByRole('button', { name: 'Edit board' }));
    fireEvent.click(screen.getByRole('button', { name: 'Remove Ask' }));
    first.unmount();
    const again = render(<AnalyticsDashboard data={small} />);
    expect(screen.queryByRole('region', { name: 'Ask' })).toBeNull();
    again.unmount();
    store.clear();
    const onBoard = vi.fn();
    render(<AnalyticsDashboard data={small} board={[{ id: 'ask', w: 4, h: 6 }]} onBoard={onBoard} widgets={[{ id: 'mine', title: 'My widget', w: 4, h: 3, body: <p>Mine</p> }]} />);
    fireEvent.click(screen.getByRole('button', { name: 'Edit board' }));
    fireEvent.click(screen.getByRole('button', { name: 'Add My widget' }));
    expect(onBoard).toHaveBeenCalledWith([{ id: 'ask', w: 4, h: 6 }, { id: 'mine', w: 4, h: 3 }]);
    expect(store.size).toBe(0);
  });
  it('holds with a broken saved board, no data at all, and thousands of orders', () => {
    localStorage.setItem('board:Test', '[{"id":"ask"},null,{"id":"nobody","w":3,"h":2},{"id":"sales","w":3,"h":2}]');
    const one = render(<AnalyticsDashboard data={small} />);
    expect(screen.getByRole('region', { name: 'Sales' })).toBeInTheDocument();
    one.unmount();
    const two = render(<AnalyticsDashboard data={empty} />);
    expect(screen.getByText('Nothing sold in these days.')).toBeInTheDocument();
    expect(two.container.innerHTML).not.toMatch(/NaN|Infinity|undefined/);
    two.unmount();
    const d = demoData(TODAY), many = { ...d, orders: Array.from({ length: 20 }, (_, k) => d.orders.map((o) => ({ ...o, id: `${o.id}-${k}` }))).flat() };
    render(<AnalyticsDashboard data={many} />);
    expect(many.orders.length).toBeGreaterThan(10000);
  });
  it('has no accessibility problems, also while editing', async () => {
    const { container } = render(<AnalyticsDashboard data={demoData(TODAY)} />);
    expect((await axe(container)).violations).toEqual([]);
    fireEvent.click(screen.getByRole('button', { name: 'Edit board' }));
    expect((await axe(container)).violations).toEqual([]);
  }, 30000);
});

describe('WidgetBoard', () => {
  const widgets = ['One', 'Two', 'Three'].map((title) => ({ id: title.toLowerCase(), title, w: 4, h: 2, minW: 3, body: <p>{title}</p> }));
  function Board({ start, seen }: { start: WidgetPlace[]; seen?: (v: WidgetPlace[]) => void }) {
    const [value, setValue] = React.useState(start), [editing, setEditing] = React.useState(false);
    return <WidgetBoard widgets={widgets} value={value} onChange={(v) => { setValue(v); seen?.(v); }} editing={editing} onEditingChange={setEditing} />;
  }
  it('moves, resizes, removes and adds with the keyboard', async () => {
    const seen = vi.fn(), last = () => seen.mock.lastCall![0].map((p: WidgetPlace) => `${p.id} ${p.w}x${p.h}`);
    render(<Board start={[]} seen={seen} />);
    fireEvent.click(screen.getByRole('button', { name: 'Add widgets' }));
    fireEvent.click(screen.getByRole('button', { name: 'Add One' }));
    await waitFor(() => expect(screen.getByRole('button', { name: 'Move One' })).toHaveFocus());
    fireEvent.click(screen.getByRole('button', { name: 'Add Two' }));
    fireEvent.keyDown(screen.getByRole('button', { name: 'Move Two' }), { key: 'ArrowLeft' });
    expect(last()).toEqual(['two 4x2', 'one 4x2']);
    const size = screen.getByRole('button', { name: 'Resize Two' });
    fireEvent.keyDown(size, { key: 'ArrowRight' }); fireEvent.keyDown(size, { key: 'ArrowDown' });
    expect(last()).toEqual(['two 5x3', 'one 4x2']);
    for (let i = 0; i < 6; i++) fireEvent.keyDown(size, { key: 'ArrowLeft' });
    expect(last()[0]).toBe('two 3x3'); // never under its smallest width
    fireEvent.click(screen.getByRole('button', { name: 'Remove One' }));
    expect(last()).toEqual(['two 3x3']);
    act(() => fireEvent.click(screen.getByRole('button', { name: 'Done' })));
    expect(screen.queryByRole('button', { name: 'Move Two' })).toBeNull();
  });
});
