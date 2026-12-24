import * as React from 'react';
import { blocks, components, dashboards, type Entry } from '@/registry';
import { cn } from '@/lib/utils';

/**
 * One demo on a bare page, photographed by scripts/gen-thumbs.mjs for the index cards. Every demo is laid out on the same
 * 360px canvas and scaled by the same rule (until what it draws fills the frame, 1.6 at most).
 */
export function Thumb({ slug }: { slug: string }) {
  return slug.startsWith('block:') ? <ScreenThumb slug={slug} /> : <PartThumb slug={slug} />;
}

/** A whole screen as it sits in a 1360px window; the picture is what is above the fold. */
function ScreenThumb({ slug }: { slug: string }) {
  const s = [...dashboards, ...blocks].find((x) => `block:${x.slug}` === slug);
  const [ready, setReady] = React.useState(false);
  React.useEffect(() => { setReady(false); const id = setTimeout(() => setReady(true), 1400); return () => clearTimeout(id); }, [slug]); // the code loads, then charts draw
  return (
    <div className="h-screen overflow-hidden bg-background" data-thumb={slug} data-missing={s ? undefined : ''}>
      <div data-ready={ready ? '' : undefined} className="p-5">{s && <React.Suspense fallback={null}><s.Demo /></React.Suspense>}</div>
    </div>
  );
}

function PartThumb({ slug }: { slug: string }) {
  const c = components.find((x) => x.slug === slug);
  return (
    <div className="relative grid h-screen place-items-center overflow-hidden bg-card" data-thumb={slug} data-missing={c ? undefined : ''}>
      {c && <React.Suspense fallback={null}><Fit key={slug} c={c} /></React.Suspense>}
    </div>
  );
}

/** Sits inside the Suspense, so it measures only once the demo's code is there. */
function Fit({ c }: { c: Entry }) {
  const box = React.useRef<HTMLDivElement>(null);
  const [fit, setFit] = React.useState<{ s: number; tall: boolean } | null>(null);
  React.useEffect(() => {
    const el = box.current;
    if (!el) return;
    // page-size demos get a wider canvas, and one that still overflows widens it (and reflows) before it is scaled to fit
    const widen = setTimeout(() => { el.style.width = `${Math.max(c.wide ? 680 : 360, el.scrollWidth)}px`; }, 250);
    // a moment later: with reduced motion every property has a tiny transition, so a size read at once is still the old one
    const measure = setTimeout(() => {
      const drawn = Math.max(c.wide ? 680 : 0, ...[...el.children].map((k) => k.getBoundingClientRect().width));
      const across = Math.min((innerWidth - 40) / drawn, 1.6), down = (innerHeight - 40) / el.offsetHeight;
      const s = down < across * 0.75 ? across : Math.min(across, down); // nearly fits: all of it. Much taller: its top, as wide as the frame
      setFit({ s, tall: s > down });
    }, 320);
    return () => { clearTimeout(widen); clearTimeout(measure); };
  }, [c]);
  return (
    <div ref={box} className={cn('absolute left-1/2 top-1/2 grid w-[360px] grid-cols-1 justify-items-center [&>*]:max-w-full', c.wide && '[&>*]:w-full')} style={{ ...(fit?.tall ? { top: 20, transformOrigin: 'top', transform: `translateX(-50%) scale(${fit.s})` } : { transform: `translate(-50%, -50%) scale(${fit?.s ?? 1})` }), opacity: fit ? 1 : 0 }} data-ready={fit ? '' : undefined}>
      <c.Demo />
    </div>
  );
}
