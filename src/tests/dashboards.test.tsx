import * as React from 'react';
import { act, cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import BoxOffice, { bestPrice, willSell } from '@/dashboards/box-office';
import BusDepot, { charge, enough } from '@/dashboards/bus-depot';
import DealRadar from '@/dashboards/deal-radar';
import EnergyDay from '@/dashboards/energy-day';
import IncidentRoom from '@/dashboards/incident-room';
import InvoiceDeck from '@/dashboards/invoice-deck';
import KitchenPass from '@/dashboards/kitchen-pass';
import OrderTrail from '@/dashboards/order-trail';
import PeopleWall from '@/dashboards/people-wall';
import ReorgPlanner from '@/dashboards/reorg-planner';
import RevenueStudio from '@/dashboards/revenue-studio';
import TowerSection from '@/dashboards/tower-section';
import TrainLoader, { loadRest, refuse } from '@/dashboards/train-loader';
import TurbineCheck, { blocked, lost, safeStarts } from '@/dashboards/turbine-check';
import WardBoard from '@/dashboards/ward-board';
import WarehouseFloor from '@/dashboards/warehouse-floor';
import WealthReview, { hundred, rebalance } from '@/dashboards/wealth-review';

const click = (name: string | RegExp) => fireEvent.click(screen.getByRole('button', { name }));
afterEach(() => { cleanup(); vi.useRealTimers(); });

describe('dashboards', () => {
  it.each(Object.entries({ BoxOffice, BusDepot, DealRadar, EnergyDay, IncidentRoom, InvoiceDeck, KitchenPass, OrderTrail, PeopleWall, ReorgPlanner, RevenueStudio, TowerSection, TrainLoader, TurbineCheck, WarehouseFloor, WardBoard, WealthReview }))('%s has no accessibility violations', async (_, Demo: React.ComponentType) => {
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

  it('turbine check: a safe start has light and calm for the whole repair, and waiting costs more', () => {
    const starts = safeStarts(6);
    expect(starts.length).toBeGreaterThan(0);
    for (const h of starts) for (let i = 0; i < 6; i++) expect(blocked(h + i, 1)).toBeUndefined();
    expect(blocked(starts.at(-1)! + 1, 6)).toMatch(/dark|too strong/);
    expect(lost(starts.at(-1)!, 6)).toBeGreaterThan(lost(starts[0]!, 6));
    render(<TurbineCheck />);
    fireEvent.change(screen.getByRole('slider', { name: 'Start of the work' }), { target: { value: '10' } });
    expect(screen.getByRole('button', { name: 'Book 3 people' })).toBeDisabled();
    click('Cheapest safe time');
    click('Book 3 people');
    expect(screen.getByRole('button', { name: /Crew booked for Wed/ })).toBeDisabled();
  });

  it('train loader: says which rule stops a box, and loads the rest without breaking one', () => {
    const box = (kind: 'dry' | 'cold' | 'danger', id: string, t = 10) => ({ id, t, kind, what: '', to: '' });
    expect(refuse({}, box('cold', 'R 1120'), 1, 0)).toBe('No socket');
    expect(refuse({}, box('danger', 'D 0311'), 1, 0)).toBe('Too near the engine');
    expect(refuse({ 'D 0308': { w: 4, s: 0 } }, box('danger', 'D 0311'), 5, 0)).toBe('Too near other dangerous goods');
    expect(refuse({ 'K 4560': { w: 5, s: 0 } }, box('dry', 'K 4538', 40), 5, 2)).toBe('7 t too heavy');
    expect(refuse({ 'K 4560': { w: 5, s: 0 } }, box('dry', 'K 4538'), 5, 1)).toBe('No room');
    const all = loadRest({});
    expect(Object.keys(all).length).toBeGreaterThanOrEqual(13);
    expect(all['R 1102'] && [2, 3, 6]).toContain(all['R 1102']!.w);
    render(<TrainLoader />);
    click('Load the rest');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Loaded and ready to leave');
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

  it('tower section: matching floors to people leaves nothing running for nobody', () => {
    render(<TowerSection />);
    click('Match this floor');
    expect(screen.getAllByText('No hour wasted')).toHaveLength(2);
    click('Match every floor to its people');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('every lit floor has people on it');
    expect(screen.getByText('None of it runs for nobody.')).toBeInTheDocument();
    click('Undo all');
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('5 floors are lit for nobody');
  });

  it('bus depot: never draws more than the limit, and the least time to spare needs a smaller one', () => {
    for (const rule of ['arrival', 'leaving'] as const) for (const row of charge(240, rule).kw) expect(row.reduce((a, b) => a + b, 0)).toBeLessThanOrEqual(240.001);
    expect(enough('leaving')!).toBeLessThan(enough('arrival')!);
    expect(charge(enough('leaving')! - 10, 'leaving').late).toBeGreaterThan(0);
    render(<BusDepot />);
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('4 buses leave without enough charge');
    fireEvent.click(screen.getByRole('radio', { name: 'Least time to spare' }));
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('All 10 buses leave with enough charge');
  });

  it('wealth review: whole dots add up to one hundred, new money avoids a sale, and nothing trades inside the limits', () => {
    for (const v of [[1, 1, 1], [49, 17, 19, 11, 4], [0.1, 99.9]]) expect(hundred(v).reduce((a, b) => a + b, 0)).toBe(100);
    expect(rebalance(0, 5).some((t) => t.units < 0)).toBe(true);
    expect(rebalance(0, 5).every((t) => Number.isInteger(t.units))).toBe(true);
    expect(rebalance(500000, 9).every((t) => t.units > 0)).toBe(true);
    expect(rebalance(0, 10)).toEqual([]);
    render(<WealthReview />);
    click('Send for approval');
    expect(screen.getByRole('button', { name: 'Sent' })).toBeDisabled();
  });
});
