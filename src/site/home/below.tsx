import LeaveRequestForm from '@/blocks/leave-request-form';
import { TokenControls, TokenDetails, TokenReadout, type Bench } from '@/site/pages/bench';
import { Agents, Close, Faq, Platforms } from './home-sections';
import { Showcase } from './home-showcase';
import { lede, title, wrap } from './type';

/**
 * The theme as the thing itself: the controls, the CSS they write, and a form that follows them. The hero, the
 * header and every component on the page follow too, because all of it reads the same variables.
 */
function Theme({ bench }: { bench: Bench }) {
  return (
    <section className="border-y bg-muted/40" aria-labelledby="theme">
      <div className={`${wrap} py-28`}>
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="theme" className={`${title} sec-in`}>Your colours,<br />in a few lines</h2>
          <p className={`${lede} sec-in max-w-md`}>Pick a colour, a corner and a density. This whole page restyles as you go, and the CSS on the left is all you paste.</p>
        </div>
        <div className="mt-8"><TokenControls bench={bench} /></div>
        <div className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,26rem)_minmax(0,1fr)]">
          <div className="min-w-0"><TokenReadout bench={bench} /><TokenDetails bench={bench} /></div>
          <figure className="min-w-0 lg:justify-self-end lg:w-full lg:max-w-[34rem]">
            <LeaveRequestForm />
            <figcaption className="mt-3 text-[13px] text-muted-foreground">The leave request block, straight from the library. It validates for real.</figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}

/** Everything under the first two screens of the home page. Its own file, so the top does not wait for it. */
export default function Below({ bench }: { bench: Bench }) {
  return (
    <>
      <Showcase />
      <Theme bench={bench} />
      <Platforms />
      <Agents />
      <Faq />
      <Close />
    </>
  );
}
