import * as React from 'react';
import LeaveRequestForm from '@/blocks/leave-request-form';
import { Button } from '@/components/ui/button';
import { CopyButton } from '@/components/ui/copy-button';
import { Hierarchy, type HierarchyNode } from '@/components/ui/hierarchy';
import { ArrowRightIcon, FileCodeIcon, FolderOpenIcon } from '@/components/ui/icons';
import { blocks, components } from '@/registry';
import { TokenControls, TokenDetails, TokenReadout, useBench } from '@/site/pages/bench';
import { SheetHead, title } from '@/site/shell/sheet';
import { Close, Faq, BlocksViewer, Platforms } from './home-sections';
import { Shelf } from './shelf';
import { Showcase } from './home-showcase';
import { flutterSlugs, htmlSlugs } from '@/site/docs/platform-lists';
import { Link } from '@/site/shell/router';
import '@/site/shell/site.css';

/**
 * The first frame says what befui is in one line, gives the two ways in, and puts a real component on stage next to it.
 * The counts are read from the registry, so they are never out of date.
 */
function Hero() {
  const facts: [number, string, string][] = [
    [components.length, 'components', '/components'],
    [blocks.length, 'whole screens', '/blocks'],
    [htmlSlugs.length, 'as HTML tags', '/html'],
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
        <p className="mt-14 max-w-3xl border-t border-black/10 pt-5 text-[15px] text-muted-foreground">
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

/** What one `add` writes into a project, read from the registry and drawn with the library's own hierarchy. */
function Lands() {
  const c = components.find((x) => x.slug === 'date-picker')!;
  const file = (slug: string): HierarchyNode => ({ id: slug, label: `${slug}.tsx`, icon: <FileCodeIcon /> });
  const tree: HierarchyNode[] = [{ id: 'ui', label: 'src/components/ui', icon: <FolderOpenIcon />, children: [
    { ...file(c.slug), meta: <span className="text-xs text-primary">you asked</span> },
    ...c.requires.map((r) => ({ ...file(r), meta: <span className="text-xs text-muted-foreground">needed</span> })),
  ] }];
  const cmd = `npx github:RandomKid24/befui add ${c.slug}`;
  const promises: [string, string][] = [
    ['Nothing to upgrade', 'The files are copied, not linked. There is no package version to chase and no breaking release to wait out.'],
    ['Edit anything', 'Markup, classes, motion, behaviour. When you change a file, it is simply your change.'],
    ['Delete what you do not use', 'Each component carries only what it needs. Remove one and the rest still build.'],
  ];
  return (
    <section className="mx-auto max-w-[88rem] px-4 py-24 sm:px-6" aria-labelledby="lands">
      <SheetHead n={2} tag="what one add writes" />
      <div className="grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,32rem)] lg:items-end">
        <div>
          <h2 id="lands" className={title}>One command,<br />a few files,<br />all yours.</h2>
          <p className="mt-6 max-w-xl text-[15px] text-muted-foreground">
            Prefer to paste by hand? Every component page shows the same source. <Link to="/docs" className="font-medium text-foreground underline underline-offset-4">Setup guide</Link>.
            Working with an AI coding tool? <Link to="/ai" className="font-medium text-foreground underline underline-offset-4">It can install these for you</Link>.
          </p>
        </div>
        <div className="sec-in min-w-0 overflow-hidden rounded-lg border bg-card">
          <div className="flex items-center gap-2 border-b bg-muted/40 py-1.5 pe-1.5 ps-4">
            <code className="min-w-0 flex-1 font-mono text-[12.5px] [overflow-wrap:anywhere]"><span className="text-primary">$</span> {cmd}</code>
            <CopyButton value={cmd} className="size-8 shrink-0" />
          </div>
          <div className="p-3 sm:p-4">
            <Hierarchy nodes={tree} selected={c.slug} aria-label={`Files that ${c.slug} adds`} className="font-mono text-[13px]" />
          </div>
          {c.deps.length > 0 && <p className="border-t px-4 py-2.5 font-mono text-[11.5px] text-muted-foreground">npm: {c.deps.join(', ')}</p>}
        </div>
      </div>
      <dl className="mt-14 grid gap-x-16 gap-y-7 md:grid-cols-3">
        {promises.map(([t, d], i) => (
          <div key={t} className="sec-in border-t pt-4" style={{ animationDelay: `${i * 60}ms` }}>
            <dt className="font-display text-xl font-semibold">{t}</dt>
            <dd className="mt-1.5 text-pretty text-[15px] leading-relaxed text-muted-foreground">{d}</dd>
          </div>
        ))}
      </dl>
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
        <SheetHead n={6} tag="src/index.css" />
        <h2 id="theme" className={`max-w-4xl ${title}`}>A few CSS lines<br />are the whole theme.</h2>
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
      <Platforms />
      <Theme />
      <Faq />
      <Close />
    </>
  );
}
