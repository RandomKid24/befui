import * as React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { expect, it, vi } from 'vitest';
import { Hierarchy, moveNode, type HierarchyNode } from '@/components/ui/hierarchy';
import { TreeSelect } from '@/components/ui/tree-select';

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

it('moveNode puts a node where it was dropped, and never inside itself', () => {
  const ids = (list: HierarchyNode[]): unknown[] => list.map((n) => (n.children?.length ? [n.id, ids(n.children)] : n.id));
  expect(ids(moveNode(nodes, { id: 'infra', parent: 'eng', index: 2 }))).toEqual([['co', [['eng', ['sec', 'infra']], ['ops', ['wh']], 'fin']]]); // down among its siblings
  expect(ids(moveNode(nodes, { id: 'wh', parent: 'fin', index: 0 }))).toEqual([['co', [['eng', ['infra', 'sec']], 'ops', ['fin', ['wh']]]]]); // into a leaf, leaving its parent empty
  expect(ids(moveNode(nodes, { id: 'fin', index: 0 }))).toEqual(['fin', ['co', [['eng', ['infra', 'sec']], ['ops', ['wh']]]]]); // to the top level
  expect(moveNode(nodes, { id: 'eng', parent: 'sec', index: 0 })).toBe(nodes);
  expect(moveNode(nodes, { id: 'eng', parent: 'eng', index: 0 })).toBe(nodes);
});

it('moves with Alt and the arrows, keeps focus, adds the numbers up again and says so', () => {
  const Tree = () => { const [n, setN] = React.useState(nodes); return <Hierarchy nodes={n} defaultExpanded="all" valueLabel="people" onMove={(_, next) => setN(next)} />; };
  render(<Tree />);
  row('ops').focus();
  fireEvent.keyDown(row('ops'), { key: 'ArrowRight', altKey: true }); // into Engineering, the one above
  expect(names()).toEqual(['co', 'eng', 'infra', 'sec', 'ops', 'wh', 'fin']);
  expect(row('ops')).toHaveAttribute('aria-level', '3');
  expect(document.activeElement).toBe(row('ops'));
  expect(within(row('eng')).getByTitle('31 people, 2 directly')).toBeInTheDocument();
  expect(screen.getByRole('status')).toHaveTextContent('Operations moved to Engineering');
  fireEvent.keyDown(row('ops'), { key: 'ArrowLeft', altKey: true }); // back out, after Engineering
  expect(names()).toEqual(['co', 'eng', 'infra', 'sec', 'ops', 'wh', 'fin']);
  expect(row('ops')).toHaveAttribute('aria-level', '2');
});

it('ticks a branch with everything under it, and shows a half tick for some', () => {
  const Tree = () => { const [c, setC] = React.useState<string[]>([]); return <><Hierarchy nodes={nodes} defaultExpanded="all" checked={c} onCheck={setC} /><output>{c.join(' ')}</output></>; };
  render(<Tree />);
  const state = (id: string) => row(id).getAttribute('aria-checked');
  fireEvent.click(screen.getByText('Engineering'));
  expect(['eng', 'infra', 'sec', 'co', 'wh'].map(state)).toEqual(['true', 'true', 'true', 'mixed', 'false']);
  fireEvent.click(screen.getByText('Security'));
  expect(['eng', 'infra', 'sec'].map(state)).toEqual(['mixed', 'true', 'false']);
  expect(document.querySelector('output')).toHaveTextContent(/^infra$/);
});

it('TreeSelect: one pick closes it, many keep it open, a picked parent stands for its children, and forms get the ids', async () => {
  const change = vi.fn();
  const { rerender, container } = render(<TreeSelect nodes={nodes} value={[]} onChange={change} openLevels={2} placeholder="Department" />);
  fireEvent.click(screen.getByRole('button', { name: 'Department' }));
  fireEvent.click(await screen.findByText('Security'));
  expect(change).toHaveBeenLastCalledWith(['sec']);
  await waitFor(() => expect(screen.queryByRole('tree')).toBeNull());
  rerender(<TreeSelect nodes={nodes} value={['eng', 'infra', 'sec', 'fin']} onChange={change} multiple openLevels={2} name="dept" />);
  expect(screen.getByRole('button')).toHaveTextContent('Engineering, Finance');
  expect([...container.querySelectorAll<HTMLInputElement>('input[name=dept]')].map((i) => i.value)).toEqual(['eng', 'infra', 'sec', 'fin']);
  fireEvent.click(screen.getByRole('button'));
  fireEvent.click(await screen.findByText('Warehouse'));
  expect(change.mock.lastCall![0]).toEqual(expect.arrayContaining(['co', 'wh', 'ops'])); // the last leaf completes every parent
  expect(screen.getByRole('tree')).toBeInTheDocument();
  expect((await axe(document.body, { rules: { region: { enabled: false } } })).violations).toEqual([]);
});
