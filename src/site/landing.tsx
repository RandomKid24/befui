import * as React from 'react';
import LeaveRequestForm from '@/blocks/leave-request-form';
import { Button } from '@/components/ui/button';
import { ArrowRightIcon } from '@/components/ui/icons';
import { blocks, components } from '@/registry';
import { TokenControls, TokenDetails, TokenReadout, useBench } from './bench';
import { SheetHead } from './sheet';
import { Close, Faq, BlocksViewer } from './home-sections';
import { Shelf } from './shelf';
import { Showcase } from './home-showcase';
import { flutterSlugs } from './platform-lists';
import { Link } from './router';
import './site.css';

/**
 * The first frame says what befui is in one line, gives the two ways in, and puts a real component on stage next to it.
 * The counts are read from the registry, so they are never out of date.
 */
function Hero() {
  const facts: [number, string, string][] = [
    [components.length, 'components', '/components'],
    [blocks.length, 'whole screens', '/blocks'],
    [flutterSlugs.length, 'Flutter widgets', '/flutter'],
  ];
  const headline = (
<h1 id="hero-title" className="font-display text-[clamp(3.5rem,12.5vw,9.5rem)] font-bold leading-[0.88] tracking-[-0.05em]">
            Copy it.
            <br />
            <span className="relative inline-block text-(--ink-accent)">
              Own it.
              <svg aria-hidden viewBox="0 0 200 14" preserveAspectRatio="none" className="hero-stroke absolute -bottom-1 left-0 h-[0.09em] w-full overflow-visible">
                <path pathLength={1} d="M2 9 C 30 3, 52 12, 84 7 S 140 3, 198 8" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </span>
          </h1>
  );
  const intro = (
    <>
      <p className="font-display max-w-xl text-pretty text-xl text-white/75">
        {components.length} React components on Radix and Tailwind. Each is one file that goes into your project, so you change it like your own code.
      </p>
      <div className="mt-6 flex flex-wrap items-center gap-3">
        <Button asChild size="lg"><Link to="/docs">Get started <ArrowRightIcon draw /></Link></Button>
        <Button asChild size="lg" variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link to="/components">Browse components</Link></Button>
      </div>
    </>
  );
  return (
    <section className="hero-ink relative border-b" aria-labelledby="hero-title">
      <div className="relative mx-auto max-w-[88rem] px-4 pb-10 pt-10 sm:px-6 sm:pt-16">
        <div className="hero-in">
          <Showcase headline={headline} intro={intro} />
        </div>
        <p className="mt-14 max-w-2xl border-t border-black/10 pt-5 text-[15px] text-muted-foreground">
          {facts.map(([n, label, to], i) => (
            <React.Fragment key={label}>
              {i > 0 && (i === facts.length - 1 ? ', and ' : ', ')}
              <Link to={to} className="font-medium text-foreground underline underline-offset-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-primary"><span className="tabular-nums">{n}</span> {label}</Link>
            </React.Fragment>
          ))}
          . Copy any of it.
        </p>
      </div>
    </section>
  );
}

/** What one `add` writes into a project, read from the registry. A tree, not three numbered tiles. */
function Lands() {
  const c = components.find((x) => x.slug === 'date-picker')!;
  const files = [c.slug, ...c.requires];
  const promises: [string, string][] = [
    ['Nothing to upgrade', 'The files are copied, not linked. There is no package version to chase and no breaking release to wait out.'],
    ['Edit anything', 'Markup, classes, motion, behaviour. When you change a file, it is simply your change.'],
    ['Delete what you do not use', 'Each component carries only what it needs. Remove one and the rest still build.'],
  ];
  return (
    <section className="mx-auto max-w-[88rem] px-4 py-24 sm:px-6" aria-labelledby="lands">
      <SheetHead n={2} tag="what one add writes" />
      <h2 id="lands" className="font-display max-w-4xl text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.92] tracking-[-0.045em]">One command,<br />a few files,<br />all yours.</h2>
      <div className="mt-10 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,32rem)_minmax(0,1fr)]">
        <div className="sec-in min-w-0">
          <code className="block overflow-x-auto whitespace-nowrap rounded-t-lg border border-b-0 bg-muted/40 px-4 py-2.5 font-mono text-[12.5px]"><span className="text-primary">$</span> npx github:RandomKid24/befui add {c.slug}</code>
          <div className="rounded-b-lg border bg-card px-4 py-4 font-mono text-[12.5px] leading-7" role="group" aria-label={`Files that ${c.slug} adds`}>
            <p className="text-muted-foreground">src/components/ui/</p>
            <ul>
              {files.map((f, i) => (
                <li key={f} className="flex items-baseline gap-2 ps-2">
                  <span aria-hidden className="text-muted-foreground/60">{i === files.length - 1 ? '└─' : '├─'}</span>
                  <span className={i === 0 ? 'font-semibold text-foreground' : 'text-foreground/80'}>{f}.tsx</span>
                  {i === 0 && <span className="ms-auto text-[11px] text-primary">the one you asked for</span>}
                </li>
              ))}
            </ul>
            {c.deps.length > 0 && <p className="mt-2 border-t pt-2 text-[11.5px] text-muted-foreground">npm: {c.deps.join(', ')}</p>}
          </div>
          <p className="mt-4 text-[13px] text-muted-foreground">Prefer to paste by hand? Every component page shows the same source. <Link to="/docs" className="font-medium text-foreground underline underline-offset-4">Setup guide</Link></p>
        </div>
        <dl className="grid content-start gap-y-7">
          {promises.map(([t, d], i) => (
            <div key={t} className="sec-in border-t pt-4" style={{ animationDelay: `${i * 60}ms` }}>
              <dt className="font-display text-xl font-semibold">{t}</dt>
              <dd className="mt-1.5 max-w-xl text-pretty text-[15px] leading-relaxed text-muted-foreground">{d}</dd>
            </div>
          ))}
        </dl>
      </div>
      <p className="mt-10 text-[13px] text-muted-foreground">Working with an AI coding tool? <Link to="/ai" className="font-medium text-foreground underline underline-offset-4">It can install these for you</Link>.</p>
    </section>
  );
}

/**
 * The theme as the thing itself: the controls, the CSS they write, and a form that follows them. The screen in the
 * hero and the nav follow too, because all of it reads the same variables.
 */
function Theme() {
  const bench = useBench();
  return (
    <section className="border-b bg-muted/40" aria-labelledby="theme">
      <div className="mx-auto max-w-[88rem] px-4 py-24 sm:px-6">
        <SheetHead n={5} tag="src/index.css" />
        <h2 id="theme" className="font-display max-w-4xl text-[clamp(2.75rem,7vw,6rem)] font-bold leading-[0.92] tracking-[-0.045em]">A few CSS lines<br />are the whole theme.</h2>
        <p className="font-display mt-3 max-w-xl text-pretty text-lg text-muted-foreground">
          Pick a colour, a corner and a density. The page you are reading restyles as you go, and the CSS on the left is all you paste into your project.
        </p>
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

export function Home() {
  return (
    <>
      <Hero />
      <Lands />
      <Shelf />
      <BlocksViewer />
      <Theme />
      <Faq />
      <Close />
    </>
  );
}
