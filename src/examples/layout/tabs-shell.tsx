import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { FileTextIcon, HomeIcon, UsersIcon } from '@/components/ui/icons';
import { TabsShell, type TabPage, type TabsState } from '@/components/ui/tabs-shell';

const people: Record<string, { name: string; about: string; facts: [string, string][] }> = {
  asha: { name: 'Asha Rao', about: 'Leads the Pune office', facts: [['Phone', '98200 14410'], ['Works', 'Monday to Friday'], ['Here since', 'June 2019'], ['Leave left', '11 days'], ['Reports to', 'Meera Iyer']] },
  joel: { name: 'Joel Mathew', about: 'Looks after suppliers', facts: [['Phone', '98200 27731'], ['Works', 'Monday to Saturday'], ['Here since', 'May 2021'], ['Leave left', '4 days'], ['Reports to', 'Asha Rao']] },
  zoya: { name: 'Zoya Ali', about: 'New since March', facts: [['Phone', '98200 60254'], ['Works', 'Tuesday to Saturday'], ['Here since', 'March 2026'], ['Leave left', '9 days'], ['Reports to', 'Asha Rao']] },
};
const body = 'p-6 text-sm', link = 'rounded font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring';

// `go` opens a page, `beside` opens it next to this one
function page(id: string): TabPage | undefined {
  if (id === 'home') return { label: 'Home', icon: <HomeIcon />, body: (_go, beside) => <div className={body}><h1 className="mb-3 text-xl font-semibold tracking-tight">Team</h1><ul className="divide-y rounded-xl border">{Object.entries(people).map(([k, p]) => <li key={k} className="flex items-center gap-3 px-4 py-3"><Avatar name={p.name} /><span className="min-w-0"><button type="button" className={link} onClick={() => beside(k)}>{p.name}</button><span className="block truncate text-[13px] text-muted-foreground">{p.about}</span></span></li>)}</ul></div> };
  if (id === 'notes') return { label: 'Notes', icon: <FileTextIcon />, body: () => <div className={body}><h1 className="mb-3 text-xl font-semibold tracking-tight">Notes</h1><textarea aria-label="Notes" rows={5} placeholder="Type here, switch tabs, come back" className="w-full rounded-xl border bg-transparent p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring" /></div> };
  const p = people[id];
  return p && { label: p.name, icon: <UsersIcon />, body: () => <div className={body}><h1 className="text-xl font-semibold tracking-tight">{p.name}</h1><p className="mt-1 text-muted-foreground">{p.about}</p><dl className="mt-4 divide-y rounded-xl border">{p.facts.map(([k, v]) => <div key={k} className="flex justify-between gap-4 px-4 py-2.5"><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>)}</dl></div> };
}

export default function TabsShellDemo() {
  const [tabs, setTabs] = React.useState<TabsState>({ open: ['home', 'asha', 'notes'], active: 'home', beside: 'asha' });
  return (
    <TabsShell
      className="h-[30rem] w-full rounded-[1.75rem]" brand={<span className="font-semibold tracking-tight">Staffroom</span>}
      menu={[{ label: 'Pages', ids: ['home', 'notes'] }, { label: 'People', ids: Object.keys(people) }]}
      page={page} value={tabs} onChange={setTabs}
    />
  );
}
