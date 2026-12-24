import * as React from 'react';
import { ArrowRightIcon } from '@/components/ui/icons';
import { dashboards } from '@/registry';
import { ScreenShot } from '@/site/pages/parts';
import { Link } from '@/site/shell/router';
import { lede, title, wrap } from './type';

const COLS = 4;
const ROWS = 6; // what the wall needs to stay full while its columns travel
// how far each column travels while the wall crosses the screen, as a share of the column's own height
const TRAVEL = [-14, 10, -20, 6];

/** Every dashboard at once. The columns slide past each other as you scroll, and each picture opens its screen. */
export function Wall() {
  const cols = Array.from({ length: COLS }, (_, c) => Array.from({ length: ROWS }, (_, r) => r * COLS + c));
  return (
    <section className="wall relative" aria-labelledby="wall">
      <div className={`${wrap} flex flex-wrap items-end justify-between gap-6 pb-14 pt-16`}>
        <h2 id="wall" className={`${title} sec-in text-white`}>A screen for<br />every job</h2>
        <div className="sec-in max-w-md">
          <p className={`${lede} text-white/70!`}>Orders on a rail for a kitchen, seats on a plan for a theatre, papers side by side for an office. Each screen takes the shape of the job it does.</p>
          <Link to="/dashboards" className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-white underline underline-offset-4">All {dashboards.length} dashboards <ArrowRightIcon className="size-4" /></Link>
        </div>
      </div>
      <div className="wall-view h-[34rem] overflow-hidden sm:h-[48rem] lg:h-[56rem]">
        <div className="wall-tilt grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {cols.map((col, c) => (
            <ul key={c} className={`wall-col grid content-start gap-4 lg:gap-6 ${c > 1 ? 'max-lg:hidden' : ''}`} style={{ '--from': `${c % 2 ? -18 : 2}%`, '--to': `${(c % 2 ? -18 : 2) + TRAVEL[c]!}%` } as React.CSSProperties}>
              {col.map((i) => [i, dashboards[i % dashboards.length]!] as const).map(([i, d]) => (
                // after the last screen the first ones come round again, as pictures only
                <li key={i} aria-hidden={i >= dashboards.length || undefined}>
                  <Link to={`/dashboards/${d.slug}`} tabIndex={i >= dashboards.length ? -1 : undefined} className="group relative block overflow-hidden rounded-lg border border-white/15 outline-none focus-visible:ring-2 focus-visible:ring-white">
                    <ScreenShot slug={d.slug} className="h-auto w-full" />
                    <span className="absolute inset-x-0 bottom-0 translate-y-full bg-[#0b0d12] px-3 py-2 text-[13px] font-medium text-white transition-transform duration-(--dur-base) ease-(--ease-out) group-hover:translate-y-0 group-focus-visible:translate-y-0">{d.name}</span>
                  </Link>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
