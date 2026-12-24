import { fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { describe, expect, it, vi } from 'vitest';
import { besideDial } from '@/components/ui/dial-shell';
import { FloodShell } from '@/components/ui/flood-shell';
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

describe('flood shell', () => {
  const dry = (c: HTMLElement) => (c.querySelector('[inert]') as HTMLElement).style.getPropertyValue('--dry');
  it('fills up to the value, never past the page, and reads once to a screen reader', () => {
    const page = (value: number) => <FloodShell value={value} brand="Rain"><h1>Tank</h1></FloodShell>;
    const { container, rerender } = render(page(0.25));
    expect(dry(container)).toBe('75%');
    expect(screen.getAllByRole('heading', { level: 1 })).toHaveLength(1);
    rerender(page(1.4)); expect(dry(container)).toBe('0%');
    rerender(page(-2)); expect(dry(container)).toBe('100%');
  });
});
