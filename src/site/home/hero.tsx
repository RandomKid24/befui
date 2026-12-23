import * as React from 'react';
import { Button } from '@/components/ui/button';
import { CopyButton } from '@/components/ui/copy-button';
import { ArrowRightIcon } from '@/components/ui/icons';
import { Skeleton } from '@/components/ui/skeleton';
import { blocks, components, dashboards } from '@/registry';
import { flutterSlugs, htmlSlugs } from '@/site/docs/platform-lists';
import type { Bench } from '@/site/pages/bench';
import { ScreenShot } from '@/site/pages/parts';
import { Link } from '@/site/shell/router';

const Pieces = React.lazy(() => import('./hero-pieces'));
const FEATURED = ['owner-overview', 'warehouse-floor', 'revenue-studio', 'deal-radar', 'people-wall', 'order-trail', 'invoice-deck', 'tower-section'];
const DESIGN = 1360;
const TALL = 800;

function useWide() {
  const [wide, set] = React.useState(() => matchMedia('(min-width: 1024px)').matches);
  React.useEffect(() => {
    const m = matchMedia('(min-width: 1024px)');
    const on = () => set(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  return wide;
}

/** Runs a screen at a laptop's width and scales it down to the space there is. */
function Live({ children }: { children: React.ReactNode }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(Math.min(1, el.clientWidth / DESIGN));
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return (
    <div ref={ref} className="overflow-hidden" style={{ height: TALL * scale }}>
      <div className="origin-top-left overflow-auto p-3" style={{ width: scale < 1 ? DESIGN : '100%', height: TALL, transform: `scale(${scale})` }}>{children}</div>
    </div>
  );
}

/** A window lying back under the headline. Scrolling lifts it upright; its tabs are real dashboards, running. */
function Stage({ wide }: { wide: boolean }) {
  const list = FEATURED.map((s) => dashboards.find((x) => x.slug === s)).filter((x) => !!x);
  const [slug, setSlug] = React.useState(list[0]!.slug);
  const shown = React.useDeferredValue(slug); // the screen on show stays (dimmed) until the next one has loaded
  const b = list.find((x) => x.slug === shown)!;
  const cmd = `npx github:RandomKid24/befui add block:${slug}`;
  return (
    <div className="hero-floor relative z-10 mx-auto max-w-[90rem] px-4 sm:px-6">
      <div className="hero-plane overflow-hidden rounded-xl border bg-background text-foreground shadow-2xl shadow-black/60">
        <div role="tablist" aria-label="Dashboards to try" className="flex overflow-x-auto border-b bg-muted/60 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
          {list.map((x) => (
            <button
              key={x.slug} type="button" role="tab" aria-selected={x.slug === slug} onClick={() => setSlug(x.slug)}
              className="relative shrink-0 whitespace-nowrap border-e px-4 py-2.5 text-[13px] font-medium text-muted-foreground outline-none transition-colors duration-(--dur-fast) hover:text-foreground focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/60 aria-selected:bg-background aria-selected:text-foreground"
            >
              {x.name}
            </button>
          ))}
        </div>
        <div className={`bg-muted/40 transition-opacity duration-(--dur-base) ${shown === slug ? '' : 'opacity-50'}`} aria-busy={shown !== slug}>
          {wide ? (
            <Live><React.Suspense fallback={<Skeleton className="h-[40rem] w-full" aria-label={`Loading ${b.name}`} />}><b.Demo key={b.slug} /></React.Suspense></Live>
          ) : (
            <Link to={`/dashboards/${b.slug}`} aria-label={`Open ${b.name}`} className="block"><ScreenShot slug={b.slug} eager className="h-auto w-full" /></Link>
          )}
        </div>
        <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-3 border-t px-4 py-3">
          <p className="min-w-0 max-w-2xl text-[13px] text-muted-foreground"><span className="font-medium text-foreground">{b.name}.</span> {b.description}</p>
          <div className="flex min-w-0 items-center gap-3">
            <span className="flex min-w-0 items-center gap-1 rounded-md border bg-muted/40 py-0.5 pe-0.5 ps-3 max-sm:hidden"><code className="truncate font-mono text-xs">{cmd}</code><CopyButton value={cmd} className="size-7 shrink-0 border-transparent bg-transparent" /></span>
            <Link to={`/dashboards/${b.slug}`} className="shrink-0 text-[13px] font-medium underline underline-offset-4">Open the screen</Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Hero({ bench }: { bench: Bench }) {
  const ref = React.useRef<HTMLElement>(null);
  const wide = useWide();

  // the pointer moves the camera a little; it holds still while you are using one of the pieces
  React.useEffect(() => {
    const el = ref.current;
    if (!el || !wide || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse' || (e.target as Element).closest('[data-piece], .hero-plane')) return;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        el.style.setProperty('--px', String((e.clientX / innerWidth - 0.5) * 2));
        el.style.setProperty('--py', String((e.clientY / innerHeight - 0.5) * 2));
      });
    };
    el.addEventListener('pointermove', move, { passive: true });
    return () => { cancelAnimationFrame(frame); el.removeEventListener('pointermove', move); };
  }, [wide]);

  return (
    <section ref={ref} className="hero relative pb-10" aria-labelledby="hero-title">
      <div className="relative mx-auto max-w-[90rem] px-4 pt-14 sm:px-6 sm:pt-20 lg:min-h-[36rem]">
        <div className="hero-arrive relative z-10 lg:max-w-[40rem]">
          <h1 id="hero-title" className="font-display text-[clamp(3.25rem,7.4vw,6.75rem)] font-bold leading-[0.92] tracking-[-0.045em] text-white">Start from<br />a finished<br />screen</h1>
          <p className="font-display mt-6 max-w-lg text-pretty lg:max-xl:max-w-[21rem] text-lg text-white/75 sm:text-xl">
            {dashboards.length} dashboards for ERP, CRM, people and money, and the {components.length} React components they are built from. One command copies any of them into your project.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg"><Link to="/dashboards">See the dashboards <ArrowRightIcon draw /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link to="/components">Browse components</Link></Button>
          </div>
        </div>
        {wide && <div className="absolute inset-y-0 end-4 start-4 top-10 sm:end-6"><React.Suspense fallback={null}><Pieces bench={bench} /></React.Suspense></div>}
      </div>
      <div className="mt-14 lg:mt-10"><Stage wide={wide} /></div>
      <p className="mx-auto mt-10 max-w-[90rem] px-4 text-[15px] text-white/65 sm:px-6">
        Also here: <Link to="/blocks" className="font-medium text-white underline underline-offset-4">{blocks.length} page blocks</Link>, <Link to="/html" className="font-medium text-white underline underline-offset-4">{htmlSlugs.length} components as plain HTML tags</Link> and <Link to="/flutter" className="font-medium text-white underline underline-offset-4">{flutterSlugs.length} as Flutter widgets</Link>.
      </p>
    </section>
  );
}
