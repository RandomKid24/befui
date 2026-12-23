import * as React from 'react';
import { blocks, components, dashboards } from '@/registry';

/**
 * One demo on a bare page, photographed by scripts/gen-thumbs.mjs for the index cards. Every demo is laid out on the same
 * 480px canvas and scaled by the same rule (down to fit the frame, never up), so no card crops differently from another.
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
  const box = React.useRef<HTMLDivElement>(null);
  const [fit, setFit] = React.useState<{ s: number } | null>(null);
  React.useEffect(() => {
    const el = box.current;
    if (!el || !c) return;
    const measure = () => {
      // page-size demos get a wider canvas, and one that still overflows widens it (and reflows) before it is scaled down to fit
      const w = Math.max(c.wide ? 1000 : 480, el.scrollWidth);
      el.style.width = `${w}px`;
      setFit({ s: Math.max(0.2, Math.min((innerWidth - 40) / w, (innerHeight - 40) / el.offsetHeight)) });
    };
    const id = setTimeout(measure, 300);
    return () => clearTimeout(id);
  }, [c]);
  return (
    <div className="relative grid h-screen place-items-center overflow-hidden bg-card" data-thumb={slug} data-missing={c ? undefined : ''}>
      {c && (
        <React.Suspense fallback={null}>
          <div ref={box} className="absolute left-1/2 top-1/2 grid w-[480px] justify-items-center [&>*]:max-w-full" style={{ transform: `translate(-50%, -50%) scale(${fit?.s ?? 1})`, opacity: fit ? 1 : 0 }} data-ready={fit ? '' : undefined}>
            <c.Demo />
          </div>
        </React.Suspense>
      )}
    </div>
  );
}
