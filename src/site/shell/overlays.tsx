import { BarChartIcon, BlocksIcon, CommandKeyIcon } from '@/components/ui/icons';
import { CommandDialog, CommandEmpty, CommandGroup, CommandInput, CommandItem, CommandList } from '@/components/ui/command';
import { Sheet, SheetContent, SheetTitle } from '@/components/ui/dialog';
import { blocks, components, dashboards } from '@/registry';
import { cn } from '@/lib/utils';
import { DOCS, Logo, NAV, SidebarNav, section, sideLink } from './layout';
import { Link, go } from './router';

export function SearchPalette({ open, setOpen }: { open: boolean; setOpen: (o: boolean) => void }) {
  const pick = (to: string) => {
    setOpen(false);
    go(to);
  };
  const pages = [...NAV.slice(1, 6), ...DOCS.flatMap((g) => g.links)];
  return (
    <CommandDialog open={open} onOpenChange={setOpen} label="Search components, blocks and dashboards">
      <CommandInput placeholder="Search components, blocks and dashboards" />
      <CommandList>
        <CommandEmpty>Nothing matches that.</CommandEmpty>
        <CommandGroup heading="Pages">
          {pages.map(([to, label, Icon]) => <CommandItem key={to} onSelect={() => pick(to)}><Icon /> {label}</CommandItem>)}
        </CommandGroup>
        <CommandGroup heading="Components">
          {components.map((c) => (
            <CommandItem key={c.slug} value={`${c.name} ${c.category} ${c.keywords.join(' ')}`} onSelect={() => pick(`/components/${c.slug}`)}>
              <CommandKeyIcon /> {c.name}
              <span className="ml-auto text-xs text-muted-foreground">{c.category}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Blocks">
          {blocks.map((b) => (
            <CommandItem key={b.slug} value={`${b.name} ${b.module} block`} onSelect={() => pick(`/blocks/${b.slug}`)}>
              <BlocksIcon /> {b.name}
              <span className="ml-auto text-xs text-muted-foreground">{b.module}</span>
            </CommandItem>
          ))}
        </CommandGroup>
        <CommandGroup heading="Dashboards">
          {dashboards.map((b) => (
            <CommandItem key={b.slug} value={`${b.name} ${b.module} dashboard`} onSelect={() => pick(`/dashboards/${b.slug}`)}>
              <BarChartIcon /> {b.name}
              <span className="ml-auto text-xs text-muted-foreground">{b.module}</span>
            </CommandItem>
          ))}
        </CommandGroup>
      </CommandList>
    </CommandDialog>
  );
}

export function PhoneMenu({ open, setOpen, path, sidebar }: { open: boolean; setOpen: (o: boolean) => void; path: string; sidebar: boolean }) {
  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent side="left" className="max-w-xs overflow-y-auto" aria-describedby={undefined}>
        <SheetTitle className="sr-only">Navigation</SheetTitle>
        <Logo />
        <nav className={cn('mt-4 grid gap-1 lg:hidden', sidebar && 'border-b pb-4')}>
          {NAV.map(([to, label, Icon]) => (
            <Link key={to} to={to} onClick={() => setOpen(false)} aria-current={section(path) === to ? 'page' : undefined} className={cn(sideLink(section(path) === to), 'py-2 font-medium')}><Icon /> {label}</Link>
          ))}
        </nav>
        {sidebar && <div className="mt-4"><SidebarNav path={path} onNavigate={() => setOpen(false)} /></div>}
      </SheetContent>
    </Sheet>
  );
}
