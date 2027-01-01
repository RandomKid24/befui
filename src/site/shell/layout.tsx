import * as React from 'react';
import { GithubIcon } from '@/components/ui/brand-icons';
import { ArrowLeftIcon, BarChartIcon, BefMark, BlocksIcon, ClockIcon, CodeIcon, LayersIcon, BookIcon, ComponentsIcon, MenuIcon, MoonIcon, PaletteIcon, PhoneIcon, TypeIcon, SearchIcon, SparkleIcon, SunIcon, ZapIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { Kbd } from '@/components/ui/kbd';
import { ScrollProgress } from '@/components/ui/scroll-progress';
import { Toaster } from '@/components/ui/toast';
import './site.css';
import { categories, components } from '@/registry';
import { cn } from '@/lib/utils';
import { useDark, useMounted } from './client';
import { Link } from './router';
import { platformList } from '@/site/docs/platform-lists';

const overlays = () => import('./overlays');
const SearchPalette = React.lazy(() => overlays().then((m) => ({ default: m.SearchPalette })));
const PhoneMenu = React.lazy(() => overlays().then((m) => ({ default: m.PhoneMenu })));

export const REPO = 'https://github.com/RandomKid24/befui';

export function Logo() {
  return (
    <Link to="/" className="font-display flex items-center gap-2 text-[17px] font-bold tracking-tight">
      <span className="grid size-6 place-items-center rounded-md bg-primary text-primary-foreground">
<BefMark weight={3} className="size-3.5" />
      </span>
      befui
    </Link>
  );
}

function useTheme() {
  const dark = useDark();
  /** Circular reveal that grows from the clicked button. Falls back to an instant switch. */
  const toggle = (e?: React.MouseEvent) => {
    const next = !dark;
    const apply = () => { document.documentElement.classList.toggle('dark', next); };
    try {
      localStorage.setItem('befui-theme', next ? 'dark' : 'light');
    } catch {
      /* storage can be blocked */
    }
    const vt = (document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void>; updateCallbackDone: Promise<void> } }).startViewTransition;
    if (!vt || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    const r = e?.currentTarget instanceof HTMLElement ? e.currentTarget.getBoundingClientRect() : null;
    const x = r ? r.left + r.width / 2 : innerWidth - 40;
    const y = r ? r.top + r.height / 2 : 28;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const root = document.documentElement.style;
    root.setProperty('--vt-x', `${x}px`);
    root.setProperty('--vt-y', `${y}px`);
    root.setProperty('--vt-r', `${radius}px`);
    const t = vt.call(document, apply);
    t.ready.catch(() => {});
    t.finished.catch(() => {});
    t.updateCallbackDone.catch(() => {});
  };
  return { dark, toggle };
}

type Icon = typeof BookIcon;
/** The eight places in the header. Everything else is one step in, under Docs. */
export const NAV: [to: string, label: string, icon: Icon][] = [
  ['/docs', 'Docs', BookIcon],
  ['/components', 'Components', ComponentsIcon],
  ['/blocks', 'Blocks', BlocksIcon],
  ['/dashboards', 'Dashboards', BarChartIcon],
  ['/themes', 'Themes', PaletteIcon],
  ['/icons', 'Icons', SparkleIcon],
  ['/ai', 'For AI', ZapIcon],
  ['/changelog', 'Changelog', ClockIcon],
];
export const DOCS: { title: string; links: [to: string, label: string, icon: Icon][] }[] = [
  { title: 'Start', links: [['/docs', 'Getting started', BookIcon], ['/recipes', 'Step by step', LayersIcon], ['/fonts', 'Fonts', TypeIcon], ['/changelog', 'Changelog', ClockIcon]] },
  { title: 'Other platforms', links: [['/html', 'HTML and htmx', CodeIcon], ['/flutter', 'Flutter', PhoneIcon]] },
  { title: 'AI tools', links: [['/ai', 'Set up your AI tool', ZapIcon]] },
];
const isDocs = (path: string) => DOCS.some((g) => g.links.some(([to]) => path === to));
/** Which header link is lit for an address. A component's HTML and Flutter pages belong to Components. */
export const section = (path: string) => (/^\/(components|groups|html\/|flutter\/)/.test(path) ? '/components' : path === '/ai' || path === '/changelog' ? path : isDocs(path) || path.startsWith('/recipes') ? '/docs' : `/${path.split('/')[1]}`);

export const sideLink = (on: boolean) => cn('flex items-center gap-2.5 rounded-md px-2.5 py-1.5 text-sm outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring/40', on ? 'bg-accent font-medium text-accent-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground');

function DocsNav({ path, onNavigate }: { path: string; onNavigate?: () => void }) {
  return (
    <nav aria-label="Docs" className="grid gap-6">
      {DOCS.map((g) => (
        <div key={g.title}>
          <p className="mb-1.5 px-2.5 text-xs font-medium text-muted-foreground">{g.title}</p>
          <div className="grid gap-px">
            {g.links.map(([to, label, Icon]) => {
              const on = path === to;
              return <Link key={to} to={to} onClick={onNavigate} aria-current={on ? 'page' : undefined} className={sideLink(on)}><Icon className={on ? 'text-primary' : 'text-muted-foreground'} /> {label}</Link>;
            })}
          </div>
        </div>
      ))}
    </nav>
  );
}

/**
 * One level at a time. On the list it is the groups; on a component it is the parts of its group, with the way back on top.
 * `row` is the same choice of groups as a line you swipe, for the list on a phone.
 */
export function ComponentsNav({ path, row, onNavigate }: { path: string; row?: boolean; onNavigate?: () => void }) {
  const [, part, slug] = path.split('/');
  const root = React.useRef<HTMLElement>(null);
  // Keep the current link in view by scrolling only the menu. scrollIntoView would also move the page.
  React.useEffect(() => {
    const el = root.current?.querySelector<HTMLElement>('[aria-current="page"]'), box = row ? root.current : root.current?.closest('aside');
    if (!el || !box) return;
    const e = el.getBoundingClientRect(), b = box.getBoundingClientRect();
    if (row) box.scrollTo({ left: box.scrollLeft + e.left - b.left - b.width / 2 + e.width / 2 });
    else if (e.top < b.top + 80 || e.bottom > b.bottom - 40) box.scrollTo({ top: box.scrollTop + e.top - b.top - b.height / 2 + e.height / 2 });
  }, [path, row]);

  if (part === 'components' && !slug || part === 'groups') {
    const link = (to: string, label: string, count: number) => (
      <Link key={to} to={to} onClick={onNavigate} aria-current={path === to ? 'page' : undefined} className={cn(sideLink(path === to), row ? 'shrink-0 border aria-[current]:border-primary/30' : 'justify-between')}>{label}<span className="text-xs tabular-nums">{count}</span></Link>
    );
    return (
      <nav ref={root} aria-label="Groups" className={row ? '-mx-4 mt-5 flex gap-2 overflow-x-auto px-4 [scrollbar-width:none] sm:-mx-6 sm:px-6 lg:hidden' : 'grid gap-px'}>
        {link('/components', 'All', components.length)}
        {categories.map((k) => link(`/groups/${k.toLowerCase()}`, k, components.filter((c) => c.category === k).length))}
      </nav>
    );
  }
  const group = components.find((c) => c.slug === slug)?.category;
  if (!group) return <nav aria-label="Components"><Link to="/components" onClick={onNavigate} className={sideLink(false)}><ArrowLeftIcon /> All components</Link></nav>;
  const have = part === 'html' || part === 'flutter' ? new Set(platformList(part).map((c) => c.slug)) : undefined;
  return (
    <nav ref={root} aria-label="Components" className="grid gap-px">
      <Link to="/components" onClick={onNavigate} className={cn(sideLink(false), 'mb-4 lg:sticky lg:-top-6 lg:z-10 lg:-mt-6 lg:mb-2 lg:rounded-none lg:bg-background lg:pt-7.5 lg:hover:bg-background')}><ArrowLeftIcon /> All components</Link>
      <Link to={`/groups/${group.toLowerCase()}`} onClick={onNavigate} className="mb-1 w-fit rounded px-2.5 text-sm font-semibold outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/40">{group}</Link>
      {components.filter((c) => c.category === group && (!have || have.has(c.slug))).map((c) => (
        <Link key={c.slug} to={`/${part}/${c.slug}`} onClick={onNavigate} aria-current={c.slug === slug ? 'page' : undefined} className={cn(sideLink(c.slug === slug), 'justify-between')}>
          <span className="truncate">{c.name}</span>{c.isNew && !have && <span className="text-xs text-primary">New</span>}
        </Link>
      ))}
    </nav>
  );
}

export const SidebarNav = (p: { path: string; onNavigate?: () => void }) => (isDocs(p.path) ? <DocsNav {...p} /> : <ComponentsNav {...p} />);

/** "On this page": lists the h2s in <main> and highlights the one being read. */
function Toc({ path }: { path: string }) {
  const [items, setItems] = React.useState<{ id: string; text: string }[]>([]);
  const [active, setActive] = React.useState('top');
  React.useEffect(() => {
    const main = document.querySelector('main');
    setItems([]);
    if (!main) return;
    let io: IntersectionObserver | undefined;
    let seen = '';
    // the page's code may still be loading, so look again whenever the page changes, but only act when its headings do
    const scan = () => {
      const hs = [...main.querySelectorAll('h2')].filter((h) => !h.closest('[data-stage]')); // headings inside a running demo are not part of the page
      const key = hs.map((h) => h.textContent).join('|');
      if (key === seen) return;
      seen = key;
      hs.forEach((h) => { h.id ||= (h.textContent ?? '').trim().toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); });
      setItems([{ id: 'top', text: 'Overview' }, ...hs.map((h) => ({ id: h.id, text: (h.textContent ?? '').replace(/^\d+(?=[A-Z])/, '').trim() }))]);
      setActive('top');
      io?.disconnect();
      io = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setActive(e.target.id)), { rootMargin: '-80px 0px -65% 0px' });
      hs.forEach((h) => io!.observe(h));
    };
    let t = setTimeout(scan, 150);
    const mo = new MutationObserver(() => { clearTimeout(t); t = setTimeout(scan, 150); });
    mo.observe(main, { childList: true, subtree: true });
    return () => { clearTimeout(t); mo.disconnect(); io?.disconnect(); };
  }, [path]);
  if (items.length < 3) return null;
  return (
    <nav aria-label="On this page" className="grid gap-1 border-l pl-3 text-[13px]">
      <p className="mb-1 text-xs font-medium text-muted-foreground">On this page</p>
      {items.map((i) => (
        <a
          key={i.id}
          href={`#${path}`}
          onClick={(e) => {
            e.preventDefault();
            (i.id === 'top' ? document.documentElement : document.getElementById(i.id))?.scrollIntoView({ behavior: 'smooth' });
          }}
          className={cn('-ml-[calc(0.75rem+1px)] border-l-2 py-0.5 pl-3 transition-colors', active === i.id ? 'border-primary font-medium text-foreground' : 'border-transparent text-muted-foreground hover:text-foreground')}
        >
          {i.text}
        </a>
      ))}
    </nav>
  );
}

const FOOT: [string, [string, string][]][] = [
  ['Library', [['/components', 'Components'], ['/blocks', 'Blocks'], ['/dashboards', 'Dashboards'], ['/icons', 'Icons'], ['/themes', 'Themes']]],
  ['Use it', [['/docs', 'Getting started'], ['/recipes', 'Step by step'], ['/html', 'HTML and htmx'], ['/flutter', 'Flutter'], ['/fonts', 'Fonts']]],
  ['AI tools', [['/ai', 'Set up your AI tool'], ['llms.txt', 'llms.txt'], ['llms-full.txt', 'llms-full.txt'], ['llms-html.txt', 'llms-html.txt'], ['llms-flutter.txt', 'llms-flutter.txt']]],
];

export function Footer() {
  const a = 'w-fit rounded text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50';
  return (
    <footer className="border-t">
      <div className="mx-auto grid max-w-[90rem] grid-cols-2 gap-x-8 gap-y-10 px-4 py-12 text-[13px] sm:px-6 md:grid-cols-[minmax(0,1.6fr)_repeat(3,minmax(0,1fr))]">
        <div className="col-span-2 grid content-start gap-3 md:col-span-1">
          <Logo />
          <p className="max-w-xs text-muted-foreground">React components and whole work screens, copied into your project with one command. MIT licensed.</p>
          <a href={REPO} target="_blank" rel="noreferrer" className={cn(a, 'inline-flex items-center gap-1.5')}><GithubIcon className="size-4" /> Source on GitHub</a>
        </div>
        {FOOT.map(([title, links]) => (
          <nav key={title} aria-label={title} className="grid content-start gap-2">
            <p className="mb-1 font-medium">{title}</p>
            {links.map(([to, label]) => (to.startsWith('/') ? <Link key={to} to={to} className={a}>{label}</Link> : <a key={to} href={`${import.meta.env.BASE_URL}${to}`} className={a}>{label}</a>))}
            {title === 'Use it' && <Link to="/changelog" className={a}>Changelog</Link>}
          </nav>
        ))}
      </div>
    </footer>
  );
}

/** `sidebar`: pages you read (docs, components). Whole screens, icons, themes and the home page get the full width. `toc`: off on index pages, where the sidebar already lists the same things. */
export function Shell({ path, sidebar, toc = true, children }: { path: string; sidebar: boolean; toc?: boolean; children: React.ReactNode }) {
  const { dark, toggle } = useTheme();
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [seen, setSeen] = React.useState({ search: false, menu: false }); // once opened they stay, so closing can animate
  if (searchOpen && !seen.search) setSeen({ ...seen, search: true });
  if (menuOpen && !seen.menu) setSeen({ ...seen, menu: true });
  const mac = useMounted() && /Mac|iPhone|iPad/.test(navigator.platform);

  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen((o) => !o);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const here = section(path);

  return (
    <>
      <ScrollProgress />
      <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur-md">
        <div className="mx-auto flex h-14 max-w-[90rem] items-center gap-4 px-4 sm:px-6">
          <Button variant="ghost" size="icon-sm" className="lg:hidden" onPointerEnter={overlays} onTouchStart={overlays} onClick={() => setMenuOpen(true)} aria-label="Open navigation">
            <MenuIcon />
          </Button>
          <Logo />
          <nav aria-label="Main" className="ml-4 hidden items-center gap-1 lg:flex">
            {NAV.map(([to, label]) => (
              // the section you are in gets a filled tab and a bar in the brand colour on the header's bottom edge
              <Link
                key={to} to={to} aria-current={here === to ? 'page' : undefined} aria-label={label} data-word={to.slice(1)}
                className="nav-word font-display relative rounded-md px-2.5 py-1.5 text-sm font-medium text-muted-foreground outline-none transition-colors after:absolute after:inset-x-2.5 after:-bottom-[0.6875rem] after:h-0.5 after:origin-center after:scale-x-0 after:rounded-full after:bg-primary after:transition-transform after:duration-(--dur-base) hover:bg-secondary/60 hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 aria-[current=page]:bg-secondary aria-[current=page]:text-foreground aria-[current=page]:after:scale-x-100"
              >
                {/* one span a letter, so each word can act out what it means on hover (site.css) */}
                {[...label].map((letter, i) => <span key={i} aria-hidden="true" style={{ '--i': i } as React.CSSProperties}>{letter}</span>)}
              </Link>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-1.5">
            <button
              onPointerEnter={overlays} onFocus={overlays} onClick={() => setSearchOpen(true)}
              className="hidden h-8 w-56 items-center gap-2 rounded-md border bg-muted/60 px-2.5 text-[13px] text-muted-foreground outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring/50 sm:flex lg:hidden xl:flex"
            >
              <SearchIcon className="size-3.5" /> Search
              <span className="ml-auto flex gap-0.5"><Kbd>{mac ? '⌘' : 'Ctrl'}</Kbd><Kbd>K</Kbd></span>
            </button>
            <Button variant="ghost" size="icon-sm" className="sm:hidden lg:inline-flex xl:hidden" onClick={() => setSearchOpen(true)} aria-label="Search">
              <SearchIcon />
            </Button>
            <Button asChild variant="ghost" size="icon-sm">
              <a href={REPO} target="_blank" rel="noreferrer" aria-label="GitHub" title="GitHub"><GithubIcon /></a>
            </Button>
            <Button variant="ghost" size="icon-sm" onClick={toggle} aria-label="Toggle theme" title={dark ? 'Light mode' : 'Dark mode'}>
              {dark ? <SunIcon key="sun" className="size-4 animate-spin-in" /> : <MoonIcon key="moon" className="size-4 animate-spin-in" />}
            </Button>
          </div>
        </div>
      </header>

      {/* search and the phone menu load the first time they open */}
      {(searchOpen || seen.search) && <React.Suspense fallback={null}><SearchPalette open={searchOpen} setOpen={setSearchOpen} /></React.Suspense>}
      {(menuOpen || seen.menu) && <React.Suspense fallback={null}><PhoneMenu open={menuOpen} setOpen={setMenuOpen} path={path} sidebar={sidebar} /></React.Suspense>}

      {sidebar ? (
        <div className="mx-auto flex max-w-[90rem] gap-10 px-4 sm:px-6">
          <aside aria-label="Section" className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-64 shrink-0 overflow-y-auto py-6 pr-3 lg:block">
            <SidebarNav path={path} />
          </aside>
          <main className="min-w-0 flex-1 py-8 pb-24">{children}</main>
          {toc && (
            <aside aria-label="Page outline" className="sticky top-14 hidden h-[calc(100vh-3.5rem)] w-48 shrink-0 overflow-y-auto py-10 xl:block">
              <Toc path={path} />
            </aside>
          )}
        </div>
      ) : (
        <main>{children}</main>
      )}
      <Footer />
      <Toaster />
    </>
  );
}
