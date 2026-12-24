import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { PullToRefresh } from '@/components/ui/pull-to-refresh';

export default function PullToRefreshDemo() {
  const [items, setItems] = React.useState([['Aarav Mehta', 'Came in at 09:12'], ['Diya Rao', 'Asked for leave on 2 January'], ['Isha Nair', 'Made the payroll draft'], ['Kabir Shah', 'Signed the Harbour House contract']]);
  const refresh = async () => {
    await new Promise((r) => setTimeout(r, 1200));
    setItems((l) => [['Rohan Das', `Came in at ${new Date().toLocaleTimeString('en-GB')}`], ...l]);
  };
  return (
    <div className="w-full max-w-xs">
      <PullToRefresh onRefresh={refresh} className="h-64 rounded-xl border bg-card">
        <ul className="divide-y">{items.map(([name, note]) => <li key={name! + note} className="flex items-center gap-3 px-4 py-3 text-[13px]"><Avatar name={name!} /><span className="min-w-0"><b className="block truncate font-medium">{name}</b><span className="block truncate text-muted-foreground">{note}</span></span></li>)}</ul>
      </PullToRefresh>
      <p className="mt-2 px-1 text-xs text-muted-foreground">Drag down from the top (finger or mouse).</p>
    </div>
  );
}
