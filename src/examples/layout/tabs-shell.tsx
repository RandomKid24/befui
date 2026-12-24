import * as React from 'react';
import { FileTextIcon, HomeIcon, UsersIcon } from '@/components/ui/icons';
import { TabsShell, type TabPage, type TabsState } from '@/components/ui/tabs-shell';

const people: Record<string, { name: string; about: string }> = { asha: { name: 'Asha Rao', about: 'Leads the Pune office' }, joel: { name: 'Joel Mathew', about: 'Looks after suppliers' }, zoya: { name: 'Zoya Ali', about: 'New since March' } };
const body = 'p-6 text-sm', link = 'rounded font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring';

// `go` opens a page, `beside` opens it next to this one
function page(id: string): TabPage | undefined {
  if (id === 'home') return { label: 'Home', icon: <HomeIcon />, body: (_go, beside) => <div className={body}><h1 className="mb-3 text-xl font-semibold tracking-tight">Team</h1><ul className="grid justify-items-start gap-2">{Object.entries(people).map(([k, p]) => <li key={k}><button type="button" className={link} onClick={() => beside(k)}>{p.name}</button></li>)}</ul></div> };
  if (id === 'notes') return { label: 'Notes', icon: <FileTextIcon />, body: () => <div className={body}><h1 className="mb-3 text-xl font-semibold tracking-tight">Notes</h1><textarea aria-label="Notes" rows={5} placeholder="Type here, switch tabs, come back" className="w-full rounded-xl border bg-transparent p-3 outline-none focus-visible:ring-2 focus-visible:ring-ring" /></div> };
  const p = people[id];
  return p && { label: p.name, icon: <UsersIcon />, body: () => <div className={body}><h1 className="text-xl font-semibold tracking-tight">{p.name}</h1><p className="mt-1 text-muted-foreground">{p.about}</p></div> };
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
