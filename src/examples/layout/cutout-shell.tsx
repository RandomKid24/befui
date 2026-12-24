import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Cut, CutoutShell, onFrame } from '@/components/ui/cutout-shell';
import { ArrowUpRightIcon, BellIcon, BoxIcon, HomeIcon, TruckIcon, UsersIcon } from '@/components/ui/icons';

const nav = [
  { id: 'home', label: 'Home', icon: <HomeIcon /> },
  { id: 'parcels', label: 'Parcels', icon: <BoxIcon />, count: 12 },
  { id: 'vans', label: 'Vans', icon: <TruckIcon /> },
  { id: 'people', label: 'People', icon: <UsersIcon /> },
];

export default function CutoutShellDemo() {
  const [page, setPage] = React.useState('parcels');
  return (
    <CutoutShell
      className="h-[30rem] w-full rounded-[2rem]" nav={nav} value={page} onChange={setPage}
      brand={{ mark: <span className="grid size-8 place-items-center rounded-xl bg-white text-sm font-bold text-[#0b1229]">P</span>, name: 'Parcelry' }}
      title={nav.find((n) => n.id === page)!.label} note="Switch the page and watch the menu."
      actions={<><button type="button" aria-label="Notifications" className={`grid size-10 place-items-center rounded-full ${onFrame}`}><BellIcon className="size-4" /></button><Avatar name="Tara Lobo" size="md" className="bg-white" /></>}
    >
      <div className="grid gap-4 @xl/page:grid-cols-2">
        {[['On the road', '84'], ['Delivered today', '216']].map(([name, value]) => (
          <section key={name} className="relative rounded-[1.75rem] bg-secondary p-5">
            <Cut><button type="button" aria-label={`Open ${name}`} className="grid size-11 place-items-center rounded-full bg-primary text-primary-foreground outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"><ArrowUpRightIcon className="size-5" /></button></Cut>
            <p className="text-sm">{name}</p><p className="mt-10 text-4xl font-semibold tracking-tight tabular-nums">{value}</p>
          </section>
        ))}
      </div>
    </CutoutShell>
  );
}
