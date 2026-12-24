import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { FilterBuilder, matchesFilters, type FilterRule } from '@/components/ui/filter-builder';

const people = [
  { name: 'Aarav Mehta', team: 'Engineering', age: 31 }, { name: 'Diya Rao', team: 'Design', age: 27 }, { name: 'Kabir Shah', team: 'Sales', age: 35 },
  { name: 'Meera Iyer', team: 'People', age: 29 }, { name: 'Rohan Das', team: 'Engineering', age: 41 }, { name: 'Isha Nair', team: 'Sales', age: 26 },
];

export default function FilterBuilderDemo() {
  const [rules, setRules] = React.useState<FilterRule[]>([{ field: 'team', op: 'is', value: 'Engineering' }]);
  const rows = people.filter((p) => matchesFilters(p, rules));
  return (
    <div className="grid w-full max-w-2xl gap-4">
      <FilterBuilder
        rules={rules}
        onChange={setRules}
        fields={[{ key: 'name', label: 'Name' }, { key: 'team', label: 'Team', type: 'select', options: ['Engineering', 'Design', 'Sales', 'People'] }, { key: 'age', label: 'Age', type: 'number' }]}
      />
      <div className="overflow-hidden rounded-lg border bg-card text-sm">
        <p role="status" className="border-b bg-secondary/60 px-4 py-2.5 text-xs font-medium text-muted-foreground">{rows.length} of {people.length} people</p>
        <ul className="divide-y">{rows.map((r) => <li key={r.name} className="flex items-center gap-3 px-4 py-2.5"><Avatar name={r.name} /><span className="flex-1 font-medium">{r.name}</span><span className="w-28 text-muted-foreground">{r.team}</span><span className="tabular-nums text-muted-foreground">{r.age}</span></li>)}</ul>
        {!rows.length && <p className="px-4 py-6 text-center text-muted-foreground">Nobody matches. Remove a filter.</p>}
      </div>
    </div>
  );
}
