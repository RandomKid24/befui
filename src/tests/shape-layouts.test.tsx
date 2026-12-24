import { fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';
import { besideDial } from '@/components/ui/dial-shell';
import GoalFlood, { demoData as goalDemo } from '@/dashboards/goal-flood';
import OrderWheel, { type WheelOrder } from '@/dashboards/order-wheel';
import PeopleShelf, { demoData as peopleDemo } from '@/dashboards/people-shelf';

const TODAY = '2026-07-14';

describe('people shelf', () => {
  it('opens a page from its spine, and closed pages cannot be reached', () => {
    const go = vi.fn(); render(<PeopleShelf data={peopleDemo(TODAY)} onNavigate={go} />);
    const spine = screen.getByRole('button', { name: /Hiring/ });
    expect(spine).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(spine);
    expect(go).toHaveBeenCalledWith('hiring');
    expect(spine).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('region', { name: 'Hiring' }).querySelector('h1')).toHaveFocus();
    expect(document.getElementById(screen.getByRole('button', { name: /Pay/ }).getAttribute('aria-controls')!)).toHaveAttribute('inert');
  });
  it('a no takes the person off the calendar and the spine', async () => {
    const act = vi.fn(), { container } = render(<PeopleShelf data={peopleDemo(TODAY)} page="off" onAct={act} />), off = screen.getByRole('region', { name: 'Time off' });
    const before = Number(within(off).getAllByRole('button', { hidden: true })[0]!.firstChild!.textContent);
    fireEvent.click(screen.getByRole('button', { name: 'Say no to Arjun Nair' }));
    expect(act).toHaveBeenCalledWith({ kind: 'leave', id: 'L-4', yes: false });
    expect(Number(within(off).getAllByRole('button', { hidden: true })[0]!.firstChild!.textContent)).toBe(before - 1);
    fireEvent.click(screen.getByRole('button', { name: 'Say yes to Dev Anand' }));
    expect(screen.getByText('Every request has an answer')).toBeInTheDocument();
    expect((await axe(container)).violations).toEqual([]);
  });
  it('holds with nothing in it', () => {
    const { container } = render(<PeopleShelf data={{ name: 'E', user: 'A B', today: TODAY, payday: TODAY, people: [], leave: [], roles: [], pay: [], moments: [] }} />);
    expect(container.innerHTML).not.toMatch(/NaN|Infinity|undefined/);
  });
});

describe('order wheel', () => {
  const o = (id: string, stage: string, waits: number): WheelOrder => ({ id, customer: `Buyer ${id}`, place: 'Pune', stage, waits, lines: [{ item: 'Lamp', qty: 2, price: 100 }] });
  const nav = () => within(screen.getByRole('navigation', { name: 'Stages' }));
  it('shows every stage once to a screen reader, though the wheel repeats them', () => {
    render(<OrderWheel />);
    expect(nav().getAllByRole('button').map((b) => b.textContent!.replace(/\d+/, '')).sort()).toEqual(['Delivered', 'New', 'On the way', 'Packing', 'Ready', 'Returned']);
    expect(nav().getAllByRole('button').filter((b) => b.getAttribute('aria-current') === 'page')).toHaveLength(1);
  });
  it('puts the longest wait first and sends an order on', async () => {
    const move = vi.fn(), { container } = render(<OrderWheel orders={[o('1', 'new', 1), o('2', 'new', 9), o('3', 'packing', 2)]} stage="new" onMove={move} />);
    expect(screen.getByRole('region', { name: 'Order 2' })).toHaveTextContent('Late, here for 9 h');
    expect((await axe(container)).violations).toEqual([]);
    fireEvent.click(screen.getByRole('button', { name: 'Start packing' }));
    expect(move).toHaveBeenCalledWith('2', 'packing');
    expect(screen.getByRole('region', { name: 'Order 1' })).toBeInTheDocument();
    expect(nav().getByRole('button', { name: /Packing/ })).toHaveTextContent('2');
  });
  it('turns with the arrow keys, past the end and back to the start', () => {
    render(<OrderWheel stage="back" />);
    fireEvent.keyDown(nav().getByRole('button', { name: /Returned/ }), { key: 'ArrowDown' });
    expect(nav().getByRole('button', { name: /New/ })).toHaveAttribute('aria-current', 'page');
    fireEvent.keyDown(nav().getByRole('button', { name: /New/ }), { key: 'ArrowUp' });
    expect(nav().getByRole('button', { name: /Returned/ })).toHaveAttribute('aria-current', 'page');
  });
  it('an empty stage says so, and rows follow the wheel', () => {
    render(<OrderWheel orders={[]} />);
    expect(screen.getByText('No orders here.')).toBeInTheDocument();
    expect(besideDial(0)).toBe(21); expect(besideDial(15)).toBe(16); expect(besideDial(40)).toBe(-4);
  });
});

describe('goal flood', () => {
  const people = [{ id: 'a', name: 'Asha Rao', goal: 1000 }, { id: 'b', name: 'Ben Costa', goal: 1000 }], base = { name: 'T', user: 'A B', today: TODAY, people };
  const sales = [{ day: '2026-07-02', person: 'a', amount: 500 }, { day: '2026-07-09', person: 'b', amount: 1300 }, { day: '2026-06-30', person: 'a', amount: 900 }, { day: '2026-07-20', person: 'a', amount: 900 }];
  const dry = (c: HTMLElement) => (c.querySelector('[inert]') as HTMLElement).style.getPropertyValue('--dry');
  it('counts this month up to today, and goes to the person picked', () => {
    const { container } = render(<GoalFlood data={{ ...base, sales }} />);
    expect(parseFloat(dry(container))).toBeCloseTo(10);
    fireEvent.click(screen.getByRole('radio', { name: /Asha Rao/ }));
    expect(parseFloat(dry(container))).toBeCloseTo(50);
    fireEvent.click(screen.getByRole('radio', { name: /Ben Costa/ }));
    expect(parseFloat(dry(container))).toBe(0);
    expect(screen.getAllByText('Goal reached, 17 days early')).toHaveLength(2); // drawn dry and under water
  });
  it('reads once to a screen reader, and holds without sales or on the last day', async () => {
    const { container, rerender } = render(<GoalFlood data={goalDemo(TODAY)} />);
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    expect((await axe(container)).violations).toEqual([]);
    for (const today of ['2026-07-31', '2026-02-01']) { rerender(<GoalFlood data={{ ...base, today, sales: [] }} />); expect(container.innerHTML).not.toMatch(/NaN|Infinity|undefined/); }
    rerender(<GoalFlood data={{ ...base, people: [], sales: [] }} />); expect(container.innerHTML).not.toMatch(/NaN|Infinity|undefined/);
  });
});
