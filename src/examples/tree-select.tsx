import * as React from 'react';
import type { HierarchyNode } from '@/components/ui/hierarchy';
import { Label } from '@/components/ui/label';
import { TreeSelect } from '@/components/ui/tree-select';

const departments: HierarchyNode[] = [
  { id: 'eng', label: 'Engineering', children: [
    { id: 'platform', label: 'Platform', children: [{ id: 'infra', label: 'Infrastructure' }, { id: 'security', label: 'Security' }] },
    { id: 'mobile', label: 'Mobile apps' },
    { id: 'qa', label: 'Quality' },
  ] },
  { id: 'ops', label: 'Operations', children: [{ id: 'warehouse', label: 'Warehouse' }, { id: 'support', label: 'Customer support' }] },
  { id: 'people', label: 'People' },
  { id: 'finance', label: 'Finance', children: [{ id: 'payroll', label: 'Payroll' }, { id: 'tax', label: 'Tax' }] },
];

export default function TreeSelectDemo() {
  const [one, setOne] = React.useState(['security']);
  const [many, setMany] = React.useState(['ops', 'warehouse', 'support', 'mobile']);
  return (
    <div className="grid w-80 max-w-full gap-5">
      <div className="grid gap-1.5">
        <Label htmlFor="tree-one">Department</Label>
        <TreeSelect id="tree-one" className="w-full" nodes={departments} value={one} onChange={setOne} placeholder="Choose a department" searchPlaceholder="Search departments" />
      </div>
      <div className="grid gap-1.5">
        <Label htmlFor="tree-many">Who can see this policy</Label>
        <TreeSelect id="tree-many" className="w-full" multiple nodes={departments} value={many} onChange={setMany} placeholder="Choose departments" searchPlaceholder="Search departments" />
      </div>
    </div>
  );
}
