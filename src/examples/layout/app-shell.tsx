import { BellIcon, PackageIcon, SearchIcon, SettingsIcon, UsersIcon } from '@/components/ui/icons';
import { AppContent, AppShell, PageHeader, Topbar } from '@/components/ui/app-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { KpiStrip } from '@/components/ui/kpi-strip';
import { Kbd } from '@/components/ui/kbd';
import { Sidebar, SidebarContent, SidebarGroup, SidebarHeader, SidebarItem } from '@/components/ui/sidebar';

const orders = [['Harbour House', '12 office chairs', '₹45,360', 'To send'], ['Orbit Labs', '2 teak tables', '₹57,000', 'Late'], ['Lumen Studio', '24 cushions', '₹8,160', 'Sent'], ['Juniper Hotel', '40 desk lamps', '₹96,000', 'To send'], ['Mint Cafe', '6 bar stools', '₹21,600', 'Sent']];

/** Minimal frame. See the Admin shell block for a full one. */
export default function AppShellDemo() {
  return (
    <div className="h-[420px] overflow-hidden rounded-xl border text-start">
      <AppShell className="h-full" sidebar={
        <Sidebar>
          <SidebarHeader><span className="text-sm font-semibold">My app</span></SidebarHeader>
          <SidebarContent>
            <SidebarGroup>
              <SidebarItem icon={<PackageIcon />} label="Orders" active />
              <SidebarItem icon={<UsersIcon />} label="Team" />
              <SidebarItem icon={<SettingsIcon />} label="Settings" />
            </SidebarGroup>
          </SidebarContent>
        </Sidebar>
      }>
        <Topbar>
          <button className="ms-2 hidden h-8 w-56 items-center gap-2 rounded-md border bg-muted/60 px-2.5 text-[13px] text-muted-foreground sm:flex"><SearchIcon className="size-3.5" /> Search <Kbd className="ms-auto">/</Kbd></button>
          <Button variant="ghost" size="icon-sm" className="ms-auto" aria-label="Notifications"><BellIcon /></Button>
        </Topbar>
        <AppContent>
          <PageHeader title="Orders" description="This part scrolls, the sidebar and the bar stay." actions={<Button size="sm">New order</Button>} />
          <KpiStrip items={[{ label: 'This week', value: '₹4.8L', delta: 12 }, { label: 'To send', value: 18 }, { label: 'Late', value: 2, hint: 'since Monday' }]} />
          <Card className="mt-4 divide-y text-[13px]">
            {orders.map(([who, what, amount, state]) => (
              <div key={who} className="flex items-center gap-4 px-5 py-3"><span className="min-w-0 flex-1"><b className="block truncate font-medium">{who}</b><span className="block truncate text-muted-foreground">{what}</span></span><Badge variant={state === 'Late' ? 'danger' : state === 'Sent' ? 'success' : 'default'}>{state}</Badge><span className="w-20 text-end tabular-nums">{amount}</span></div>
            ))}
          </Card>
        </AppContent>
      </AppShell>
    </div>
  );
}
