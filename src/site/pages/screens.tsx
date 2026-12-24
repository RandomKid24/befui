import * as React from 'react';
import { cn } from '@/lib/utils';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Toaster } from '@/components/ui/toast';
import { TooltipProvider } from '@/components/ui/tooltip';
import { blocks, components, dashboards, type Screen } from '@/registry';
import { Command } from '@/site/docs/code';
import { useMounted } from '@/site/shell/client';
import { Link } from '@/site/shell/router';
import { LazyPreview, NotFound, PrevNext, ScreenShot, demoFallback, h1, h2 } from './parts';

// Whole screens. Blocks are pages you drop into an app (sign in, settings, checkout); dashboards are screens built around one job.
type Kind = 'blocks' | 'dashboards';
const lists = { blocks, dashboards };

function ScreenGrid({ items, base }: { items: Screen[]; base: Kind }) {
  return (
    <ul className={cn('grid gap-x-6 gap-y-10 md:grid-cols-2', base === 'blocks' ? 'xl:grid-cols-3' : '2xl:grid-cols-3')}>
      {items.map((b) => (
        <li key={b.slug}>
          <Link to={`/${base}/${b.slug}`} className="group block rounded-xl outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
            <span className="block overflow-hidden rounded-xl border bg-muted/40 transition-colors group-hover:border-primary/50">
              <ScreenShot slug={b.slug} className="aspect-[1360/860] size-full object-cover object-top transition-transform duration-(--dur-medium) ease-(--ease-out) group-hover:scale-[1.015]" />
            </span>
            <span className="mt-3 block text-[15px] font-semibold">{b.name}</span>
            <span className="mt-0.5 line-clamp-2 block max-w-[60ch] text-[13px] text-muted-foreground">{b.description}</span>
          </Link>
        </li>
      ))}
    </ul>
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
      <nav aria-label="Kinds of screen" className="sticky top-14 z-20 -mx-1 mt-8 flex gap-x-6 overflow-x-auto border-b bg-background px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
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

const wrap = 'mx-auto max-w-[90rem] px-4 py-10 pb-24 sm:px-6';

export function BlocksIndex() {
  return (
    <div className={wrap}>
      <h1 className={h1}>Blocks</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Pages every app needs: sign in, settings, checkout, invoices. They run on mock data, so swap in your own API calls. For the screens people work in all day, see <Link to="/dashboards" className="font-medium text-primary hover:underline">Dashboards</Link>.</p>
      <ScreenSections kind="blocks" />
    </div>
  );
}

export function DashboardsIndex() {
  return (
    <div className={wrap}>
      <h1 className={h1}>Dashboards</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{dashboards.length} work screens for ERP, CRM, people and money. App layouts are whole frames, each with its own sidebar, top bar and main screen. Daily work holds the screens people open every morning. The others are each built around a single job. Open one, use it, then add it to your app.</p>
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
    <article className="mx-auto max-w-[110rem] px-4 py-8 pb-24 sm:px-6">
      <Breadcrumb className="mb-4" items={[{ label: kind === 'blocks' ? 'Blocks' : 'Dashboards', href: `/${kind}` }, { label: s.module }]} />
      <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5">
        <div className="min-w-0 max-w-2xl">
          <h1 className={h1}>{s.name}</h1>
          <p className="mt-3 text-muted-foreground">{s.description}</p>
        </div>
        <div className="min-w-0 max-w-full">
          <Command>{`npx github:RandomKid24/befui add block:${s.slug}`}</Command>
          <p className="mt-2 text-[13px] text-muted-foreground">Copies the screen and its {uses.length} components into your project.</p>
        </div>
      </div>
      <div className="mt-8"><LazyPreview bleed view={`/view/${s.slug}`} title={s.path} load={s.loadSource} wait={<ScreenShot slug={s.slug} eager className="h-auto w-full" />}><s.Demo /></LazyPreview></div>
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
    </article>
  );
}

/** One screen edge to edge, with no site around it: how it looks inside an app. */
export function ScreenView({ slug }: { slug: string }) {
  const live = useMounted();
  const s = [...dashboards, ...blocks].find((x) => x.slug === slug);
  if (!s) return <NotFound />;
  return (
    <TooltipProvider>
      <main className="min-h-screen bg-muted/40 p-3 sm:p-5">{live ? <React.Suspense fallback={demoFallback}><s.Demo /></React.Suspense> : demoFallback}</main>
      <Toaster />
    </TooltipProvider>
  );
}
