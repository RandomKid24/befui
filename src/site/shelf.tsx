import * as React from 'react';
import { components, type Category } from '@/registry';
import { hasFlutter } from './platform-lists';
import { Skeleton } from '@/components/ui/skeleton';
import { Link } from './router';
import { SheetHead, title } from './sheet';

const SHELF: Record<Category, string[]> = {
  Inputs: ['date-picker', 'otp-input', 'range-slider', 'tag-input', 'segmented', 'rating'],
  Data: ['stat-card', 'gauge', 'radar-chart', 'bar-list', 'leaderboard', 'uptime-bar'],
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
 * The library by family: the nine names with their real counts on one side, the chosen family's real components running
 * on the other. On a phone the names become a row that scrolls.
 */
export function Shelf() {
  const [family, setFamily] = React.useState<Category>('Inputs');
  const shown = React.useDeferredValue(family); // the family on screen stays until the next one's code has arrived
  const [ref, near] = useNear<HTMLElement>();
  const all = components.filter((x) => x.category === shown);
  const picks = SHELF[shown].map((s) => components.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => !!x);
  return (
    <section ref={ref} className="mx-auto max-w-[88rem] px-4 py-24 sm:px-6" aria-labelledby="shelf">
      <SheetHead n={3} tag="src/components/ui/" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="shelf" className={title}>{components.length} components,<br />running.</h2>
        <p className="font-display max-w-md text-pretty text-lg text-muted-foreground">The real components, not screenshots. Pick a family and use them.</p>
      </div>
      <div className="mt-12 grid gap-x-16 gap-y-8 lg:grid-cols-[15rem_minmax(0,1fr)]">
        <ul className="flex gap-x-6 overflow-x-auto border-b [scrollbar-width:none] lg:sticky lg:top-24 lg:block lg:self-start lg:border-b-0 lg:border-t [&::-webkit-scrollbar]:hidden" aria-label="Component families">
          {ORDER.map((c) => (
            <li key={c} className="shrink-0 lg:border-b">
              <button
                type="button" aria-current={c === family} onClick={() => setFamily(c)}
                className="group relative flex w-full items-baseline justify-between gap-2 py-3 text-start outline-none transition-colors duration-(--dur-fast) after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-(--dur-base) hover:text-primary focus-visible:bg-secondary/60 aria-[current=true]:text-primary aria-[current=true]:after:scale-x-100 lg:py-2.5"
              >
                <span className="font-display text-lg font-semibold tracking-[-0.02em] lg:text-2xl lg:font-bold">{c}</span>
                <span className="font-mono text-xs tabular-nums text-muted-foreground">{components.filter((x) => x.category === c).length}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className={`min-w-0 lg:min-h-[36rem] ${shown === family ? 'transition-opacity duration-(--dur-base)' : 'opacity-50 transition-opacity delay-150 duration-(--dur-base)'}`} aria-busy={shown !== family}>
          <React.Suspense fallback={<Placeholders />}>
            {near ? (
              <div key={shown} className="try-in gap-x-12 md:columns-2" data-stage>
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
      </div>
    </section>
  );
}
