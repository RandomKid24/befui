import { fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { expect, it, vi } from 'vitest';
import { Hierarchy, type HierarchyNode } from '@/components/ui/hierarchy';

const nodes: HierarchyNode[] = [
  { id: 'co', label: 'Company', value: 1, children: [
    { id: 'eng', label: 'Engineering', value: 2, children: [{ id: 'infra', label: 'Infrastructure', value: 6 }, { id: 'sec', label: 'Security', value: 3 }] },
    { id: 'ops', label: 'Operations', children: [{ id: 'wh', label: 'Warehouse', value: 20 }] },
    { id: 'fin', label: 'Finance' },
  ] },
];
const names = () => screen.getAllByRole('treeitem').map((r) => r.dataset.node);
const row = (id: string) => screen.getAllByRole('treeitem').find((r) => r.dataset.node === id)!;

it('adds numbers up the tree and leaves a node without any blank', () => {
  render(<Hierarchy nodes={nodes} defaultExpanded="all" valueLabel="people" />);
  expect(within(row('co')).getByTitle('32 people, 1 directly')).toBeInTheDocument();
  expect(within(row('eng')).getByTitle('11 people, 2 directly')).toBeInTheDocument();
  expect(within(row('ops')).getByTitle('20 people')).toBeInTheDocument(); // no number of its own
  expect(row('fin').textContent).toBe('Finance');
});

it('opens the way to the selected node, and follows a new selection', () => {
  const { rerender } = render(<Hierarchy nodes={nodes} defaultExpanded={0} selected="sec" />);
  expect(names()).toEqual(['co', 'eng', 'infra', 'sec', 'ops', 'fin']);
  rerender(<Hierarchy nodes={nodes} defaultExpanded={0} selected="wh" />);
  expect(names()).toContain('wh');
  fireEvent.keyDown(row('ops'), { key: 'ArrowLeft' }); // still closable afterwards
  expect(names()).not.toContain('wh');
});

it('walks, opens and closes with the keyboard', () => {
  render(<Hierarchy nodes={nodes} />);
  expect(names()).toEqual(['co', 'eng', 'ops', 'fin']);
  row('co').focus();
  const press = (key: string) => fireEvent.keyDown(document.activeElement!, { key });
  const at = () => (document.activeElement as HTMLElement).dataset.node;
  press('ArrowDown'); expect(at()).toBe('eng');
  press('ArrowRight'); expect(row('eng')).toHaveAttribute('aria-expanded', 'true');
  press('ArrowRight'); expect(at()).toBe('infra');
  press('ArrowLeft'); expect(at()).toBe('eng');
  press('f'); expect(at()).toBe('fin');
  press('*'); expect(row('ops')).toHaveAttribute('aria-expanded', 'true');
  press('Home'); expect(at()).toBe('co');
  expect(screen.getAllByRole('treeitem').filter((r) => r.tabIndex === 0)).toHaveLength(1);
});

it('search keeps the parents of a match, says when nothing matches, and gives the old state back', () => {
  render(<Hierarchy nodes={nodes} searchable />);
  const box = screen.getByRole('searchbox');
  fireEvent.change(box, { target: { value: 'secur' } });
  expect(names()).toEqual(['co', 'eng', 'sec']);
  fireEvent.change(box, { target: { value: 'zzz' } });
  expect(screen.getByText(/Nothing matches/)).toBeInTheDocument();
  fireEvent.keyDown(box, { key: 'Escape' });
  expect(names()).toEqual(['co', 'eng', 'ops', 'fin']);
});

it('gives the path on select, and a row button does not select the row', () => {
  const onSelect = vi.fn(), add = vi.fn();
  render(<Hierarchy nodes={nodes} defaultExpanded="all" onSelect={onSelect} actions={(n) => <button onClick={() => add(n.id)}>Add to {n.label}</button>} />);
  fireEvent.click(screen.getByText('Security'));
  expect(onSelect.mock.calls[0]![1].map((n: HierarchyNode) => n.id)).toEqual(['co', 'eng', 'sec']);
  const button = screen.getByText('Add to Finance');
  fireEvent.click(button);
  fireEvent.keyDown(button, { key: 'Enter' });
  expect(add).toHaveBeenCalledWith('fin');
  expect(onSelect).toHaveBeenCalledTimes(1);
});

it('draws only the way to the selected node in the accent colour', () => {
  render(<Hierarchy nodes={nodes} defaultExpanded="all" selected="wh" />);
  const lit = (id: string) => row(id).querySelectorAll('.border-primary').length;
  expect(lit('eng')).toBe(1); // the line passes it on the way down to Operations
  expect(lit('ops')).toBeGreaterThan(1);
  expect(lit('wh')).toBe(1);
  expect(lit('fin')).toBe(0);
});

it('has no accessibility violations', async () => {
  const { container } = render(<Hierarchy nodes={nodes} searchable selected="sec" onSelect={() => {}} actions={(n) => <button>Add to {n.label}</button>} />);
  expect((await axe(container)).violations).toEqual([]);
});
