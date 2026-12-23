import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Hierarchy, type HierarchyNode } from '@/components/ui/hierarchy';
import { BriefcaseIcon, BuildingIcon, LayersIcon, PlusIcon, UsersIcon, WalletIcon } from '@/components/ui/icons';

const company: HierarchyNode[] = [
  { id: 'co', label: 'Northwind Retail', description: 'Meera Iyer, CEO', icon: <BuildingIcon />, value: 3, children: [
    { id: 'eng', label: 'Engineering', description: 'Aarav Mehta', icon: <LayersIcon />, value: 2, children: [
      { id: 'platform', label: 'Platform', description: 'Rohan Das', value: 4, children: [
        { id: 'infra', label: 'Infrastructure', value: 6 },
        { id: 'security', label: 'Security', value: 3 },
      ] },
      { id: 'mobile', label: 'Mobile apps', description: 'Diya Rao', value: 9 },
      { id: 'qa', label: 'Quality', value: 5 },
    ] },
    { id: 'ops', label: 'Operations', description: 'Kabir Shah', icon: <BriefcaseIcon />, value: 4, children: [
      { id: 'warehouse', label: 'Warehouse', value: 22 },
      { id: 'support', label: 'Customer support', value: 14 },
    ] },
    { id: 'people', label: 'People', description: 'Isha Nair', icon: <UsersIcon />, value: 6 },
    { id: 'finance', label: 'Finance', description: 'Nikhil Patil', icon: <WalletIcon />, value: 7 },
  ] },
];

const addUnder = (nodes: HierarchyNode[], id: string, child: HierarchyNode): HierarchyNode[] =>
  nodes.map((n) => (n.id === id ? { ...n, children: [...(n.children ?? []), child] } : { ...n, children: n.children && addUnder(n.children, id, child) }));

export default function HierarchyDemo() {
  const [nodes, setNodes] = React.useState(company);
  const [selected, setSelected] = React.useState('security');
  const add = (parent: HierarchyNode) => {
    const id = `${parent.id}-${(parent.children?.length ?? 0) + 1}`;
    setNodes((all) => addUnder(all, parent.id, { id, label: 'New sub-department', value: 0 }));
    setSelected(id);
  };
  return (
    <Hierarchy
      className="w-[26rem] max-w-full"
      aria-label="Departments"
      nodes={nodes}
      selected={selected}
      onSelect={(n) => setSelected(n.id)}
      onMove={(to, next) => { if (to.parent) setNodes(next); }}
      defaultExpanded={2}
      searchable
      searchPlaceholder="Search departments"
      valueLabel="people"
      actions={(n) => <Button size="icon-sm" variant="ghost" className="size-7" aria-label={`Add a sub-department to ${n.label}`} onClick={() => add(n)}><PlusIcon className="size-3.5" /></Button>}
    />
  );
}
