import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Card } from '@/components/ui/card';
import { blocks, components, dashboards, type Screen } from '@/registry';
import { cn } from '@/lib/utils';
import { Command } from '@/site/docs/code';
import { Link } from '@/site/shell/router';
import { LazyPreview, NotFound, PrevNext, demoFallback, h1, h2 } from './parts';

// Whole screens. Blocks are pages you drop into an app (sign in, settings, checkout); dashboards are screens built around one job.
type Kind = 'blocks' | 'dashboards';
const lists = { blocks, dashboards };

/** Renders its children once it is within 1200px of the screen, and keeps them after that. Block previews are whole pages, so they should not all mount at once. */
function WhenNear({ children, fallback, className }: { children: React.ReactNode; fallback?: React.ReactNode; className?: string }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [near, setNear] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '1200px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return <div ref={ref} className={className}>{near ? children : fallback}</div>;
}

const SHOT_W = 1280;
const SHOT_H = 810;

/** Renders a whole screen at a real desktop size and scales it down to the card, so the thumbnail is the design itself and not a cropped slice of it. */
function Shot({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(0.3);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(el.clientWidth / SHOT_W);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="relative w-full overflow-hidden" style={{ height: SHOT_H * scale }}>
      <div className="absolute left-0 top-0 origin-top-left overflow-hidden" style={{ width: SHOT_W, height: SHOT_H, transform: `scale(${scale})` }}>{children}</div>
    </div>
  );
}

function ScreenGrid({ items, base }: { items: Screen[]; base: Kind }) {
  return (
    <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
      {items.map((b) => (
        // the previews contain links of their own, so the card is not one big <a>: the title link stretches over the card instead
        <div key={b.slug} className="group relative rounded-xl focus-within:ring-2 focus-within:ring-ring/50">
          <Card hoverable className="overflow-hidden">
            <div className="pointer-events-none relative border-b bg-muted/50" aria-hidden>
              <WhenNear fallback={<div className="grid aspect-[8/5] place-items-center text-lg font-semibold text-muted-foreground/60">{b.name}</div>}>
                <Shot><div className="p-6"><React.Suspense fallback={<span className="text-3xl font-semibold text-muted-foreground/60">{b.name}</span>}><b.Demo /></React.Suspense></div></Shot>
              </WhenNear>
            </div>
            <div className="flex items-start justify-between gap-3 p-4">
              <div className="min-w-0">
                <Link to={`/${base}/${b.slug}`} className="text-sm font-semibold outline-none after:absolute after:inset-0 after:z-10 after:rounded-xl">{b.name}</Link>
                <p className="mt-0.5 line-clamp-2 text-[13px] text-muted-foreground">{b.description}</p>
              </div>
            </div>
          </Card>
        </div>
      ))}
    </div>
  );
}

/** The screens of one page, under a heading for each kind of work, with a row of links to jump between them. */
function ScreenSections({ kind }: { kind: Kind }) {
  const items = lists[kind];
  const modules = [...new Set(items.map((x) => x.module))];
  const id = (m: string) => m.toLowerCase().replace(/[^a-z]+/g, '-');
  const jump = (m: string) => document.getElementById(id(m))?.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  return (
    <>
      <nav aria-label="Kinds of screen" className="sticky top-14 z-20 -mx-1 mt-6 flex gap-x-6 overflow-x-auto border-b bg-background px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {modules.map((m) => (
          <button key={m} type="button" onClick={() => jump(m)} className="shrink-0 whitespace-nowrap rounded py-3 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50">
            {m} <span className="ms-1 text-xs font-normal tabular-nums">{items.filter((x) => x.module === m).length}</span>
          </button>
        ))}
      </nav>
      {modules.map((m) => (
        <section key={m} className="mt-10">
          <h2 id={id(m)} className="mb-4 scroll-mt-32 text-lg font-semibold tracking-tight">{m}</h2>
          <ScreenGrid items={items.filter((x) => x.module === m)} base={kind} />
        </section>
      ))}
    </>
  );
}

export function BlocksIndex() {
  return (
    <div>
      <h1 className={h1}>Blocks</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Pages you drop into an app. They run on mock data, so swap in your own API calls. For whole work screens, see <Link to="/dashboards" className="font-medium text-primary hover:underline">Dashboards</Link>.</p>
      <ScreenSections kind="blocks" />
    </div>
  );
}

export function DashboardsIndex() {
  return (
    <div className="mx-auto max-w-[88rem] px-4 py-10 pb-24 sm:px-6">
      <h1 className={h1}>Dashboards</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{dashboards.length} whole screens, each built around one job with its own way of reading the data. Open one to use it, then add it to your app.</p>
      <ScreenSections kind="dashboards" />
    </div>
  );
}

export function ScreenPage({ kind, slug }: { kind: Kind; slug: string }) {
  const s = lists[kind].find((x) => x.slug === slug);
  // several dashboards used to live under Blocks: old links still open them
  if (!s) return kind === 'blocks' && dashboards.some((x) => x.slug === slug) ? <ScreenPage kind="dashboards" slug={slug} /> : <NotFound />;
  const uses = s.uses.map((u) => components.find((x) => x.slug === u)).filter((c) => !!c);
  return (
    <article className={cn(kind === 'dashboards' && 'mx-auto max-w-[120rem] px-4 py-8 pb-24 sm:px-6')}>
      <Breadcrumb className="mb-4" items={[{ label: kind === 'blocks' ? 'Blocks' : 'Dashboards', href: `#/${kind}` }, { label: s.module }, { label: s.name }]} />
      <h1 className={h1}>{s.name}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{s.description}</p>
      <div className="mt-8"><LazyPreview bleed title={s.path} load={s.loadSource}><React.Suspense fallback={demoFallback}><s.Demo /></React.Suspense></LazyPreview></div>

      <div className="max-w-4xl">
        <h2 className={h2}>Install</h2>
        <p className="mb-3 text-[13px] text-muted-foreground">Copies the screen to <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">src/{s.path}</code>, with every component it uses.</p>
        <Command>{`npx github:RandomKid24/befui add block:${s.slug}`}</Command>
        {uses.length > 0 && (
          <>
            <h2 className={h2}>Built with</h2>
            <div className="flex flex-wrap gap-2">
              {uses.map((c) => (
                <Link key={c.slug} to={`/components/${c.slug}`} className="rounded-md outline-none focus-visible:ring-2 focus-visible:ring-ring/50"><Badge variant="outline" className="rounded-md px-2.5 py-1 text-xs transition-colors hover:bg-secondary">{c.name}</Badge></Link>
              ))}
            </div>
          </>
        )}
        <PrevNext list={lists[kind]} slug={slug} base={`/${kind}`} />
      </div>
    </article>
  );
}
