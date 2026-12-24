import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { FloatingShell, GlassPanel } from '@/components/ui/floating-shell';
import { GridIcon, HomeIcon, UsersIcon, WalletIcon } from '@/components/ui/icons';
import { KpiStrip } from '@/components/ui/kpi-strip';

const kpis = [{ label: 'Orders today', value: 48, delta: 9 }, { label: 'To collect', value: '₹3.2L', delta: -4, inverse: true }, { label: 'People here', value: '21 of 26' }];
const views: Record<string, [string, string, [string, string, string][]]> = {
  overview: ['Newest orders', 'Since this morning', [['Harbour House', '12 office chairs', '₹45,360'], ['Orbit Labs', '2 teak tables', '₹57,000'], ['Lumen Studio', '24 cushions', '₹8,160'], ['Juniper Hotel', '40 desk lamps', '₹96,000']]],
  people: ['People', 'Who is away today', [['Kabir Shah', 'Holiday until 30 December', '3 days'], ['Leela Iyer', 'Ill', 'Today'], ['Tom Dsouza', 'Course in Mumbai', '2 days']]],
  money: ['Money', 'Bills that are due', [['Orbit Labs', 'Due since 18 December', '₹1,10,000'], ['Mint Cafe', 'Due today', '₹21,600'], ['Quayside Hotel', 'Due on 2 January', '₹86,000']]],
};

export default function FloatingShellDemo() {
  const [view, setView] = React.useState('overview'), [title, note, rows] = views[view]!;
  return (
    <FloatingShell
      className="overflow-hidden rounded-xl border"
      brand={{ name: 'Northwind', tagline: 'Workspace', mark: <HomeIcon /> }}
      value={view}
      onChange={setView}
      groups={[{ label: 'Menu', items: [{ id: 'overview', label: 'Overview', icon: <GridIcon /> }, { id: 'people', label: 'People', icon: <UsersIcon />, badge: 3 }, { id: 'money', label: 'Money', icon: <WalletIcon /> }] }]}
    >
      <KpiStrip className="mb-4" items={kpis} />
      <GlassPanel title={title} note={note}>
        <ul className="divide-y divide-foreground/10 text-[13px]">
          {rows.map(([name, text, end]) => <li key={name} className="flex items-center gap-3 py-3"><Avatar name={name} /><span className="min-w-0 flex-1"><b className="block truncate font-medium">{name}</b><span className="block truncate text-muted-foreground">{text}</span></span><span className="font-medium tabular-nums">{end}</span></li>)}
        </ul>
      </GlassPanel>
    </FloatingShell>
  );
}
