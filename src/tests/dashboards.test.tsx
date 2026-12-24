import * as React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import BoxOffice, { bestPrice, willSell } from '@/dashboards/box-office';
import KitchenPass from '@/dashboards/kitchen-pass';
import ReorgPlanner from '@/dashboards/reorg-planner';
import RevenueStudio from '@/dashboards/revenue-studio';

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('dashboards', () => {
  it.each(Object.entries({ BoxOffice, KitchenPass, ReorgPlanner, RevenueStudio }))('%s has no accessibility violations', async (_, Demo: React.ComponentType) => {
    const { container } = render(<Demo />);
    expect((await axe(container, { rules: { region: { enabled: false }, 'heading-order': { enabled: false } } })).violations.map((v) => `${v.id}: ${v.nodes[0]?.html.slice(0, 120)}`)).toEqual([]);
  });

  it('reorg planner: a move changes the sizes, is listed, and can be put back', () => {
    render(<ReorgPlanner />);
    const it_ = document.querySelector<HTMLElement>('[data-node="it"]')!;
    fireEvent.keyDown(it_, { key: 'ArrowRight', altKey: true }); // under Finance, the one above
    expect(screen.getByText('1 team moves, 4 people get a new department or lead')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Finance.*11.*\+4/ })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /Office IT.*folded in/ })).toBeInTheDocument();
    click('Put Office IT back');
    expect(screen.getByText(/Same as today/)).toBeInTheDocument();
    fireEvent.keyDown(document.querySelector('[data-node="it"]')!, { key: 'ArrowLeft', altKey: true }); // out of the company: refused, so nothing is announced
    expect(screen.queryByText('Office IT moved to the top level')).toBeNull();
  });

  it('kitchen pass: an order can only be served when every dish is crossed off, and comes back in its place', () => {
    render(<KitchenPass />);
    const order = () => screen.getByRole('article', { name: /Table 7/ });
    expect(within(order()).getByRole('button', { name: '1 left to cook' })).toBeDisabled();
    fireEvent.click(within(order()).getByRole('button', { name: /Paneer tikka/ }));
    fireEvent.click(within(order()).getByRole('button', { name: 'Serve' }));
    expect(screen.queryByRole('article', { name: /Table 7/ })).toBeNull();
    click('Bring back last');
    expect(screen.getAllByRole('article')[0]).toBe(order());
  });

  it('box office: the best price is never worse than the usual one, and a sale moves money and seats', () => {
    const z = { id: 'z', name: '', base: 400, perDay: 2.3, steep: 0.7 };
    for (const free of [1, 10, 38, 80]) { const p = bestPrice(z, free); expect(p * willSell(z, p, free)).toBeGreaterThanOrEqual(400 * willSell(z, 400, free)); }
    render(<BoxOffice />);
    click('Release');
    click('Best 2 seats together');
    click('Sell 2');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/^74 of 160/);
  });

});
