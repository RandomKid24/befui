import * as React from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import EnergyDay from '@/dashboards/energy-day';
import IncidentRoom from '@/dashboards/incident-room';
import KitchenPass from '@/dashboards/kitchen-pass';
import ReorgPlanner from '@/dashboards/reorg-planner';
import WardBoard from '@/dashboards/ward-board';

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('dashboards', () => {
  it.each(Object.entries({ EnergyDay, IncidentRoom, KitchenPass, ReorgPlanner, WardBoard }))('%s has no accessibility violations', async (_, Demo: React.ComponentType) => {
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

  it('energy day: the cheapest times cost less than the plan', () => {
    render(<EnergyDay />);
    click('Find the cheapest times');
    expect(screen.getByText(/less than this morning’s plan/)).toBeInTheDocument();
    expect(screen.getByText(/^Car charger$/).nextSibling).not.toHaveTextContent('19:00'); // out of the evening peak
    click('Back to the plan');
    expect(screen.getByText(/This is this morning’s plan/)).toBeInTheDocument();
  });

  it('incident room: names everything a service can take down, and recovers after the rollback', () => {
    vi.useFakeTimers();
    render(<IncidentRoom />);
    expect(screen.getByText(/checkout, gateway, web, mobile, order-queue/)).toBeInTheDocument();
    click('Roll back payments');
    for (let i = 0; i < 20; i++) act(() => { vi.advanceTimersByTime(700); });
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Card payments work again');
    fireEvent.change(screen.getByRole('slider', { name: 'Time' }), { target: { value: '10' } }); // before the release
    expect(screen.getByText(/Every service is healthy/)).toBeInTheDocument();
  });

  it('ward board: only a bed that suits can be picked, and it says when the next one is free', () => {
    render(<WardBoard />);
    click(/Rosa Fernandes/);
    expect(screen.getByRole('button', { name: /^Bed S2, free/ })).toBeDisabled();
    click(/^Bed A3, free, place Rosa/);
    expect(screen.getByRole('button', { name: /^Bed A3, Rosa Fernandes/ })).toBeInTheDocument();
    click(/Kiran Bhat/);
    expect(screen.getByText('No monitored bed is free. H2 is next, when Tina George leaves at 17:00.')).toBeInTheDocument();
  });
});
