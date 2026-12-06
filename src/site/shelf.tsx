import * as React from 'react';
import { components, type Category } from '@/registry';
import { flutterSlugs, hasFlutter } from './platform-lists';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from './router';
import { SheetHead } from './sheet';

const SHELF: Record<Category, string[]> = {
  Inputs: ['date-picker', 'otp-input', 'range-slider', 'tag-input', 'segmented', 'rating'],
  Data: ['stat-card', 'gauge', 'radar-chart', 'kpi-strip', 'leaderboard', 'uptime-bar'],
  Display: ['pricing-card', 'timeline', 'activity-feed', 'credit-card', 'profile-card', 'empty-state'],
  Navigation: ['tabs', 'stepper', 'breadcrumb', 'pagination', 'order-tracker', 'menubar'],
  AI: ['prompt-input', 'thinking', 'tool-call', 'model-picker', 'token-meter', 'prompt-suggestions'],
  Feedback: ['alert', 'banner', 'nps-survey', 'skeleton', 'loader', 'error-state'],
  Overlays: ['popover', 'hover-card', 'tooltip', 'popconfirm', 'dropdown-menu', 'coachmark'],
  Time: ['analog-clock', 'world-clock', 'week-strip', 'stopwatch', 'timer', 'relative-time'],
  Layout: ['split-pane', 'resizable-panels', 'sidebar', 'settings-layout'],
};
const ORDER: Category[] = ['Inputs', 'Data', 'Display', 'Navigation', 'AI', 'Feedback', 'Overlays', 'Time', 'Layout'];

/** True once the element has come near the viewport, and it stays true. */
function useNear<T extends Element>() {
  const ref = React.useRef<T>(null);
  const [near, setNear] = React.useState(false);
  React.useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e?.isIntersecting) { setNear(true); io.disconnect(); } }, { rootMargin: '600px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  return [ref, near] as const;
}

/** Stands in for a family while its code loads, shaped like the specimens that replace it. */
const Placeholders = () => (
  <div className="gap-x-12 pt-2 md:columns-2" aria-label="Loading components">
    {[28, 20, 24, 20, 28, 24].map((h, i) => (
      <div key={i} className="mb-8 break-inside-avoid border-t pt-3">
        <Skeleton className="mb-4 h-4 w-28" />
        <Skeleton className="w-full max-w-sm" style={{ height: `${h / 4}rem` }} />
      </div>
    ))}
  </div>
);

/**
 * The library as an index: nine families set as large type with their real counts. Opening one lays its real components
 * out underneath, so the list is the navigation and the specimen sheet in one.
 */
export function Shelf() {
  const [open, setOpen] = React.useState<Category | null>('Inputs');
  const [ref, near] = useNear<HTMLElement>();
  return (
    <section ref={ref} className="mx-auto max-w-[88rem] px-4 py-24 sm:px-6" aria-labelledby="shelf">
      <SheetHead n={3} tag="src/components/ui/" />
      <h2 id="shelf" className="font-display text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.92] tracking-[-0.045em]">
        {components.length} components,<br />running.
      </h2>
      <p className="font-display mt-5 max-w-xl text-pretty text-lg text-muted-foreground">
        The real components, not screenshots. Open a family and use them. {flutterSlugs.length} of them also exist as Flutter widgets.
      </p>
      <ol className="mt-14 border-t" aria-label="Component families">
        {ORDER.map((c, i) => {
          const isOpen = open === c;
          const all = components.filter((x) => x.category === c);
          const picks = SHELF[c].map((s) => components.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => !!x);
          return (
            <li key={c} className="border-b">
              <h3>
                <button
                  type="button" id={`fam-${c}`} aria-expanded={isOpen} aria-controls={`fam-${c}-panel`}
                  onClick={() => setOpen(isOpen ? null : c)}
                  className="group flex w-full items-center gap-4 py-4 text-start outline-none focus-visible:bg-secondary/60 sm:gap-6 sm:py-5"
                >
                  <span className="w-6 font-mono text-xs tabular-nums text-muted-foreground sm:w-8">{String(i + 1).padStart(2, '0')}</span>
                  <span className="font-display text-[clamp(2rem,5.5vw,4.75rem)] font-bold leading-none tracking-[-0.04em] transition-[color,transform] duration-(--dur-base) ease-out group-hover:translate-x-2 group-hover:text-primary group-aria-expanded:text-primary">{c}</span>
                  <span className="ms-auto font-mono text-sm tabular-nums text-muted-foreground">{all.length}</span>
                  <span aria-hidden className="relative size-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary">
                    <span className="absolute inset-x-0 top-1/2 h-0.5 -translate-y-1/2 bg-current" />
                    <span className="absolute inset-y-0 left-1/2 w-0.5 -translate-x-1/2 bg-current transition-transform duration-(--dur-base) group-aria-expanded:scale-y-0" />
                  </span>
                </button>
              </h3>
              <div id={`fam-${c}-panel`} role="region" aria-labelledby={`fam-${c}`} className="grid transition-[grid-template-rows] duration-(--dur-base) ease-out" style={{ gridTemplateRows: isOpen ? '1fr' : '0fr' }}>
                <div className="min-h-0 overflow-hidden">
                  {isOpen && (
                    <div className="pb-10 pt-2 ps-0 sm:ps-14">
                      <React.Suspense fallback={<Placeholders />}>
                        {near ? (
                          <div className="gap-x-12 md:columns-2 2xl:columns-3" data-stage>
                            {picks.map((p) => (
                              <figure key={p.slug} className="mb-8 break-inside-avoid border-t pt-3">
                                <figcaption className="mb-4 flex items-baseline justify-between gap-4">
                                  <span className="text-sm font-semibold">{p.name}</span>
                                  <Link to={`/components/${p.slug}`} className="font-mono text-xs text-muted-foreground underline-offset-4 hover:text-foreground hover:underline">{p.slug}</Link>
                                </figcaption>
                                <div className="-m-2 max-h-[20rem] overflow-auto p-2"><p.Demo /></div>
                              </figure>
                            ))}
                          </div>
                        ) : <Placeholders />}
                      </React.Suspense>
                      <p className="mt-2 text-[13px] text-muted-foreground">
                        {picks.length} of {all.length} shown, {all.filter((x) => hasFlutter(x.slug)).length} with a Flutter widget.{' '}
                        <Link to="/components" className="font-medium text-foreground underline underline-offset-4">All {components.length} components</Link>
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
