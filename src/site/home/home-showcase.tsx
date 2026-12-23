import * as React from 'react';
import { CopyButton } from '@/components/ui/copy-button';
import { Skeleton } from '@/components/ui/skeleton';
import { components } from '@/registry';
import { cn } from '@/lib/utils';
import { useMounted } from '@/site/shell/client';
import { Link } from '@/site/shell/router';
import { highlight } from '@/site/docs/code';
import { lede, title, wrap } from './type';

const CMD = 'npx github:RandomKid24/befui add ';
const TOUR = ['area-chart', 'hierarchy', 'date-picker', 'otp-input', 'stat-card', 'tag-input', 'gauge', 'stepper', 'prompt-input'];
const STEP = 5200; // ms each component stays on stage before the next one runs
const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

/**
 * One command and what it brings. Real components run one after another on a stage; click one, or search all of them, and
 * that one runs instead. The command always names whatever is on stage, and the file it copies is drawn beside it.
 */
export function Showcase() {
  const [slug, setSlug] = React.useState(TOUR[0]!);
  const [auto, setAuto] = React.useState(false);
  React.useEffect(() => setAuto(!matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.webdriver), []);
  const live = useMounted();
  const [held, setHeld] = React.useState(false);
  const shown = React.useDeferredValue(slug); // the one on stage stays (dimmed) until the next one's code has arrived
  const entry = components.find((c) => c.slug === shown)!;
  const id = React.useId();

  const pick = (s: string) => { setAuto(false); React.startTransition(() => setSlug(s)); };

  React.useEffect(() => {
    if (!auto || held) return;
    const t = setTimeout(() => React.startTransition(() => setSlug((s) => TOUR[(TOUR.indexOf(s) + 1) % TOUR.length]!)), STEP);
    return () => clearTimeout(t);
  }, [auto, held, slug]);

  const [src, setSrc] = React.useState<Record<string, string>>({});
  React.useEffect(() => {
    let live = true;
    if (src[shown] === undefined) entry.loadSource().then((t) => live && setSrc((x) => ({ ...x, [shown]: t.trimEnd() }))).catch(() => {});
    return () => { live = false; };
  }, [shown]); // eslint-disable-line react-hooks/exhaustive-deps
  const text = src[shown];
  const lineCount = text ? text.split('\n').length : undefined;
  // only the top of the file is drawn; the full file is one click away
  const code = React.useMemo(() => (text ? highlight(text.split('\n').slice(0, 70).join('\n')) : null), [text]);

  const cmd = CMD + slug;
  return (
    <section className={`${wrap} py-28`} aria-labelledby="command">
      <div className="flex flex-wrap items-end justify-between gap-x-16 gap-y-8">
        <h2 id="command" className={`${title} sec-in`}>One command,<br />one file</h2>
        <div className="sec-in w-full max-w-xl">
          <p className={lede}>The component lands in your project as source, with the few it needs. Open it and change the markup, the classes or the motion. There is no package to upgrade.</p>
          <div className="mt-6 flex items-center gap-2 rounded-lg border bg-card py-1.5 pe-1.5 ps-4 shadow-sm">
            <code className="min-w-0 flex-1 font-mono text-[13px] [overflow-wrap:anywhere]"><span className="text-primary">$</span> {CMD}<span key={slug} className="try-in inline-block font-semibold">{slug}</span></code>
            <CopyButton value={cmd} className="size-8 shrink-0" />
          </div>
        </div>
      </div>

      <div className="sec-in mt-14 min-w-0" data-held={held || undefined} onPointerEnter={() => setHeld(true)} onPointerLeave={() => setHeld(false)} onFocus={() => setHeld(true)} onBlur={() => setHeld(false)}>
        <div className="overflow-hidden rounded-xl border bg-card text-foreground shadow-xl shadow-black/5">
          <div className="flex items-stretch border-b bg-muted/40">
            <div role="tablist" aria-label="Components to try" className="flex min-w-0 flex-1 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
              {TOUR.map((s) => (
                <button
                  key={s} role="tab" type="button" aria-selected={s === slug} onClick={() => pick(s)}
                  className={cn('relative shrink-0 px-3.5 py-2.5 font-mono text-[12px] outline-none transition-colors duration-(--dur-fast) focus-visible:bg-secondary', s === slug ? 'text-foreground' : 'text-muted-foreground hover:text-foreground')}
                >
                  {s}
                  {s === slug && (
                    <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 overflow-hidden bg-primary/20">
                      <span className={cn('block h-full origin-left bg-primary', auto && !held && 'show-bar')} style={{ animationDuration: `${STEP}ms` }} />
                    </span>
                  )}
                </button>
              ))}
            </div>
            <label className="flex shrink-0 items-center border-s px-3 font-mono text-[12px] text-muted-foreground max-sm:hidden">
              <span className="sr-only">Search all {components.length} components</span>
              <input
                list={`${id}-all`} placeholder={`or any of ${components.length}`} spellCheck={false} autoComplete="off"
                onChange={(e) => { const v = e.target.value.trim().toLowerCase(); const hit = components.find((c) => c.slug === v || c.name.toLowerCase() === v); if (hit) { pick(hit.slug); e.target.value = ''; } }}
                className="w-32 bg-transparent py-2 text-foreground outline-none placeholder:text-muted-foreground"
              />
              <datalist id={`${id}-all`}>{components.map((c) => <option key={c.slug} value={c.slug} label={c.name} />)}</datalist>
            </label>
          </div>
          <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,21rem)]">
            <div className={cn('grid max-h-[26rem] min-h-[20rem] place-items-center overflow-auto p-5 sm:p-8', shown === slug ? 'transition-opacity duration-(--dur-base)' : 'opacity-50 transition-opacity delay-150 duration-(--dur-base)')} aria-busy={shown !== slug}>
              <React.Suspense fallback={<Skeleton className="h-40 w-full max-w-md" aria-label={`Loading ${entry.name}`} />}>
                <div key={entry.slug} className="try-in w-full max-w-xl">{live && <entry.Demo />}</div>
              </React.Suspense>
            </div>
            <div className="flex min-w-0 flex-col border-t bg-muted/30 max-lg:h-52 lg:h-[26rem] lg:border-s lg:border-t-0" aria-label={`Source of ${entry.name}`} role="group">
              <p className="flex items-center gap-2 border-b px-3.5 py-2 font-mono text-[11px] text-muted-foreground">
                <span aria-hidden className="size-1.5 rounded-full bg-success" />
                <span className="min-w-0 truncate">src/components/ui/<span className="text-foreground">{entry.slug}.tsx</span></span>
                <span className="ms-auto shrink-0 tabular-nums">{lineCount ?? '...'} lines</span>
              </p>
              <div className="src-pane relative min-h-0 flex-1 overflow-hidden" aria-hidden>
                <pre key={entry.slug} className="src-scroll try-in px-3.5 py-3 font-mono text-[11.5px] leading-[1.65] text-foreground/90">{code ?? '\n\n'}</pre>
              </div>
            </div>
          </div>
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1 border-t bg-muted/40 px-4 py-3 text-[13px]">
            <p className="min-w-0" aria-live="polite"><span className="font-semibold">{entry.name}</span> <span className="text-muted-foreground">comes with {entry.requires.length ? list(entry.requires) : 'nothing else'}</span></p>
            <Link to={`/components/${entry.slug}`} className="font-medium underline underline-offset-4">Open the page</Link>
          </div>
        </div>
      </div>
    </section>
  );
}
