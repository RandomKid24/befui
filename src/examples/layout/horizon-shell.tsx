import * as React from 'react';
import { HorizonShell, onBar } from '@/components/ui/horizon-shell';
import { BellIcon, CalendarDaysIcon, HomeIcon, UsersIcon } from '@/components/ui/icons';

const nav = [
  { id: 'today', label: 'Today', icon: <HomeIcon /> },
  { id: 'guests', label: 'Guests', icon: <UsersIcon />, pages: [{ id: 'arriving', label: 'Arriving', about: '14 today' }, { id: 'staying', label: 'Staying', about: '62 guests' }] },
  { id: 'rooms', label: 'Rooms', icon: <CalendarDaysIcon /> },
];
const nights = [48, 55, 61, 58, 72, 88, 91, 64, 59, 66, 70, 82, 95, 97];
const rows = [['Farah Khan', 'Room 12, 2 nights'], ['Tom Dsouza', 'Room 7, 1 night'], ['Ira Menon', 'Room 21, 5 nights'], ['Sam Bose', 'Room 3, 3 nights'], ['Kiran Pillai', 'Room 16, 1 night'], ['Leena Roy', 'Room 9, 2 nights']];

export default function HorizonShellDemo() {
  const [page, setPage] = React.useState('today'), at = nav.flatMap((n) => [n, ...(n.pages ?? [])]).find((n) => n.id === page)!;
  return (
    <HorizonShell
      className="h-[32rem] w-full rounded-[2rem]" nav={nav} value={page} onChange={setPage} figure="78% full"
      brand={{ mark: <span aria-hidden className="size-7 rounded-full border-[7px] border-white" />, name: 'Harbour Inn' }}
      actions={<button type="button" aria-label="Notifications" className={`grid size-10 place-items-center rounded-full ${onBar}`}><BellIcon className="size-4" /></button>}
      scene={
        <div className="flex h-72 flex-col justify-between px-7 pt-20">
          <div><p className="text-5xl font-semibold tracking-tight">78%</p><p className="mt-1 text-sm">of the rooms are taken tonight</p></div>
          <div aria-hidden className="flex h-28 items-end gap-1.5">{nights.map((n, i) => <span key={i} className={`flex-1 rounded-t-lg ${i === 11 ? 'bg-white' : 'bg-white/25'}`} style={{ height: `${n}%` }} />)}</div>
        </div>
      }
    >
      <h1 className="mb-2 text-lg font-semibold tracking-tight">{at.label}</h1>
      <ul className="divide-y text-sm">{rows.map(([who, what]) => <li key={who} className="flex justify-between gap-4 py-3"><span className="font-medium">{who}</span><span className="text-muted-foreground">{what}</span></li>)}</ul>
    </HorizonShell>
  );
}
