import { useDark } from '@/site/shell/client';
import * as React from 'react';
import { Calendar } from '@/components/ui/calendar';
import { CreditCard } from '@/components/ui/credit-card';
import { Gauge } from '@/components/ui/gauge';
import { HistogramRange } from '@/components/ui/histogram-range';
import { Slider } from '@/components/ui/slider';
import { themes } from '@/site/shell/theme-apply';
import type { Bench } from '@/site/pages/bench';

const PRICES = Array.from({ length: 240 }, (_, i) => Math.round((900 + ((Math.abs(Math.sin(i * 12.9898) * 43758.5453) % 1) ** 2.2) * 11000 + ((i * 37) % 23) * 60) / 50) * 50);

/** One floating piece. `depth` is how far it stands in front of the page: nearer pieces move more with the pointer and the scroll. */
function Piece({ depth, i, at, bare, children }: { depth: number; i: number; at: string; bare?: boolean; children: React.ReactNode }) {
  return (
    <div className={`hero-drift absolute ${at}`} style={{ '--d': depth, zIndex: depth } as React.CSSProperties}>
      <div className="hero-lean">
        <div data-piece className={`hero-arrive ${bare ? '' : 'rounded-xl border bg-card p-4 text-card-foreground shadow-2xl shadow-black/40'}`} style={{ animationDelay: `${120 + i * 90}ms` }}>{children}</div>
      </div>
    </div>
  );
}

/** Six real components standing at different depths beside the headline. They all work, and the swatches recolour every one of them. */
export default function HeroPieces({ bench }: { bench: Bench }) {
  const [score, setScore] = React.useState(72);
  const [day, setDay] = React.useState<Date | undefined>(() => new Date());
  const [price, setPrice] = React.useState<[number, number]>([2000, 6500]);
  const [back, setBack] = React.useState(false);
  const dark = useDark();
  return (
    <>
      <Piece i={0} depth={1} at="right-[17.5rem] -top-2 xl:right-[20.5rem]"><Calendar selected={day} onSelect={setDay} /></Piece>
      <Piece i={1} depth={3} at="right-0 top-10">
        <div className="grid w-52 justify-items-center gap-3">
          <Gauge value={score} label="Target reached" size={176} />
          <Slider aria-label="Target reached" value={score} onValueChange={setScore} showValue={false} />
        </div>
      </Piece>
      <Piece i={2} depth={4} at="right-[12rem] top-[19.5rem] xl:right-[17.75rem]">
        <fieldset>
          <legend className="float-left mb-2.5 text-[13px] font-medium">Try another colour</legend>
          <div className="clear-both flex gap-2">
            {Object.keys(themes).slice(0, 7).map((k) => (
              <label key={k} className="cursor-pointer" title={themes[k]!.label}>
                <input type="radio" name="hero-colour" checked={bench.theme === k} onChange={() => bench.setTheme(k)} className="peer sr-only" aria-label={themes[k]!.label} />
                <span aria-hidden className="block size-7 rounded-md ring-offset-2 ring-offset-card transition-[box-shadow,transform] duration-(--dur-fast) hover:scale-110 peer-checked:ring-2 peer-checked:ring-foreground peer-focus-visible:ring-2 peer-focus-visible:ring-ring" style={{ background: themes[k]![dark ? 'dark' : 'light'].primary }} />
              </label>
            ))}
          </div>
        </fieldset>
      </Piece>
      <Piece i={3} depth={2} at="right-2 top-[22rem] max-xl:hidden" bare><CreditCard number="4111 1111 1111 1111" name="Aarav Mehta" expiry="08/28" cvv="123" flipped={back} onFlip={setBack} theme="primary" className="w-72 shadow-2xl shadow-black/50" /></Piece>
      <Piece i={4} depth={2} at="right-[35rem] top-[22.5rem] max-xl:hidden">
        <div className="w-64"><HistogramRange label="Price per night" noun="stays" data={PRICES} min={500} max={13000} step={50} value={price} onValueChange={setPrice} format={(v) => `₹${v.toLocaleString('en-IN')}`} /></div>
      </Piece>
    </>
  );
}
