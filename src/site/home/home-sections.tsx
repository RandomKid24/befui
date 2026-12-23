import * as React from 'react';
import { Accordion } from '@/components/ui/accordion';
import { Button } from '@/components/ui/button';
import { CopyButton } from '@/components/ui/copy-button';
import { ArrowRightIcon } from '@/components/ui/icons';
import { Skeleton } from '@/components/ui/skeleton';
import { blocks, components, dashboards } from '@/registry';
import { CodeBlock } from '@/site/docs/code';
import { FlutterShot } from '@/site/docs/flutter-docs';
import { demos as htmlDemos, HtmlLive } from '@/site/docs/html-docs';
import { Link } from '@/site/shell/router';
import { flutterSlugs, htmlSlugs } from '@/site/docs/platform-lists';
import { Dim, SheetHead, title } from '@/site/shell/sheet';

const h2 = 'font-display text-3xl font-bold leading-[1.05] tracking-[-0.025em] sm:text-4xl';
const lede = 'font-display mt-3 max-w-xl text-pretty text-lg text-muted-foreground';
const wrap = 'mx-auto max-w-[88rem] px-4 sm:px-6';

const list = (xs: string[]) => (xs.length < 2 ? xs.join('') : `${xs.slice(0, -1).join(', ')} and ${xs[xs.length - 1]}`);

// ---- One component, three platforms ----------------------------------------------------------------------------

const REACT = `const [id, setId] = React.useState('security');

<Hierarchy
  nodes={departments}
  selected={id}
  onSelect={(node) => setId(node.id)}
  searchable
  valueLabel="people"
/>`;
const HTML = `<bef-hierarchy
  :nodes='[{ "id": "co", "label": "Northwind Retail", "children": [...] }]'
  selected="security"
  emit="select"
  searchable
  value-label="people"
></bef-hierarchy>`;
const DART = `String id = 'security';

BefHierarchy(
  nodes: departments,
  selected: id,
  onSelect: (node, path) => setState(() => id = node.id),
  searchable: true,
  valueLabel: 'people',
)`;

/**
 * The same component as React, as a plain HTML tag and as a Flutter widget. Nothing here is a mock-up: the HTML stage
 * runs the <bef-*> tag, and the phone shows what Flutter drew.
 */
export function Platforms() {
  const [on, setOn] = React.useState<'react' | 'html' | 'flutter'>('react');
  const shown = React.useDeferredValue(on);
  const [html, setHtml] = React.useState('');
  const entry = components.find((c) => c.slug === 'hierarchy')!;
  React.useEffect(() => {
    let live = true;
    if (on === 'html' && !html) htmlDemos['/src/html/demos/hierarchy.html']?.().then((t) => live && setHtml(t));
    return () => { live = false; };
  }, [on, html]);
  const rows = [
    { id: 'react', name: 'React', count: `${components.length} components`, note: 'One file in your project, with its types.', code: <CodeBlock code={REACT} />, to: '/components/hierarchy' },
    { id: 'html', name: 'HTML', count: `${htmlSlugs.length} components`, note: 'One script and one stylesheet. Works with htmx, Rails, Django or a plain page.', code: <CodeBlock code={HTML} html />, to: '/html/hierarchy' },
    { id: 'flutter', name: 'Flutter', count: `${flutterSlugs.length} widgets`, note: 'One Dart file per widget, for Android and iOS. No package to depend on.', code: <CodeBlock code={DART} dart />, to: '/flutter/hierarchy' },
  ] as const;
  const loading = <Skeleton className="h-[28rem] w-full max-w-md" aria-label="Loading the example" />;
  return (
    <section className={`${wrap} py-24`} aria-labelledby="platforms">
      <SheetHead n={5} tag="ui/hierarchy.tsx, hierarchy.dart, <bef-hierarchy>" />
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="platforms" className={title}>One tree,<br />three platforms.</h2>
        <p className="font-display max-w-md text-pretty text-lg text-muted-foreground">Departments and their sub-departments, the numbers added up. The same component, props and look wherever your app runs.</p>
      </div>
      <div className="mt-12 grid gap-x-16 gap-y-10 lg:grid-cols-[minmax(0,30rem)_minmax(0,1fr)]">
        <ul className="min-w-0 border-t">
          {rows.map((r) => (
            <li key={r.id} className="border-b">
              <h3>
                <button
                  type="button" aria-expanded={on === r.id} aria-controls={`platform-${r.id}`} onClick={() => setOn(r.id)}
                  className="flex w-full items-baseline justify-between gap-4 py-4 text-start outline-none transition-colors duration-(--dur-fast) hover:text-primary focus-visible:bg-secondary/60 aria-expanded:text-primary"
                >
                  <span className="font-display text-3xl font-bold tracking-[-0.03em]">{r.name}</span>
                  <span className="font-mono text-xs tabular-nums text-muted-foreground">{r.count}</span>
                </button>
              </h3>
              <div id={`platform-${r.id}`} className="grid transition-[grid-template-rows] duration-(--dur-base) ease-out" style={{ gridTemplateRows: on === r.id ? '1fr' : '0fr' }}>
                <div className="min-h-0 overflow-hidden" inert={on !== r.id}>
                  <p className="pb-3 text-[15px] text-muted-foreground">{r.note}</p>
                  {r.code}
                  <p className="pb-6 pt-3 text-[13px]"><Link to={r.to} className="font-medium underline underline-offset-4">Full example in {r.name}</Link></p>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <div className={`grid min-w-0 grid-cols-[minmax(0,1fr)] content-start lg:min-h-[41rem] justify-items-center transition-opacity duration-(--dur-base) ${shown === on ? '' : 'opacity-50'}`} aria-busy={shown !== on}>
          <React.Suspense fallback={loading}>
            {shown === 'react' && <div className="try-in w-full max-w-lg"><entry.Demo /></div>}
            {shown === 'html' && (html ? <div className="try-in w-full"><HtmlLive html={html} /></div> : loading)}
            {shown === 'flutter' && <FlutterShot slug="hierarchy" width={310} className="try-in" />}
          </React.Suspense>
        </div>
      </div>
    </section>
  );
}

// ---- Blocks ----------------------------------------------------------------------------------------------------

/** Renders children at a laptop width and scales the frame to fit when the page is wide enough; on a phone it renders at its own width. */
function ScaledFrame({ children, height, design = 1200 }: { children: React.ReactNode; height: number; design?: number }) {
  const ref = React.useRef<HTMLDivElement>(null);
  const [scale, setScale] = React.useState(1);
  const DESIGN = design;
  React.useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    const fit = () => setScale(window.innerWidth >= 1024 ? Math.min(1, el.clientWidth / DESIGN) : 1);
    fit();
    const ro = new ResizeObserver(fit);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const scaled = scale < 1;
  return (
    <>
    <Dim className="mb-2 text-white/60! max-lg:hidden">{DESIGN}px wide, shown at {Math.round(scale * 100)}%</Dim>
    <div ref={ref} className="relative overflow-hidden rounded-lg border bg-background" style={{ height }}>
      <div
        className="origin-top-left overflow-auto [transform:translateZ(0)]"
        style={scaled ? { width: DESIGN, height: height / scale, transform: `scale(${scale})` } : { width: '100%', height }}
      >
        <div className="p-6">{children}</div>
      </div>
    </div>
    </>
  );
}

const screens = [...dashboards, ...blocks];
const FEATURED = ['analytics-dashboard', 'sales-dashboard', 'project-overview', 'finance-dashboard', 'ecommerce-dashboard', 'hrms-overview', 'campaign-performance', 'lead-pipeline', 'billing-page', 'checkout-page'];

/** Whole screens on an ink band: a row of names over one wide live frame, so the screen is the loudest thing on the page. */
export function BlocksViewer() {
  const featured = FEATURED.map((s) => screens.find((x) => x.slug === s)).filter((x): x is NonNullable<typeof x> => !!x);
  const [slug, setSlug] = React.useState(featured[0]!.slug);
  // the screen on show stays (dimmed) until the next one has loaded
  const shown = React.useDeferredValue(slug);
  const b = featured.find((x) => x.slug === shown)!;
  return (
    <section className="ink-band" aria-labelledby="blocks">
      <div className={`${wrap} py-24`}>
        <SheetHead n={4} tag="src/dashboards/" dark />
        <div className="flex flex-wrap items-end justify-between gap-6">
          <h2 id="blocks" className={title}>{screens.length} whole<br />screens.</h2>
          <p className="font-display max-w-md text-pretty text-lg text-white/70">Pick one and it runs here, built only from the components above, with mock data you swap for your own API.</p>
        </div>
        <ul className="mt-12 flex gap-x-7 overflow-x-auto border-b border-white/15 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden" aria-label="Screens">
          {featured.map((x) => (
            <li key={x.slug} className="shrink-0">
              <button
                type="button" aria-current={x.slug === slug} onClick={() => setSlug(x.slug)}
                className="relative whitespace-nowrap py-3 text-sm text-white/60 outline-none transition-colors duration-(--dur-fast) after:absolute after:inset-x-0 after:-bottom-px after:h-0.5 after:origin-left after:scale-x-0 after:bg-(--ink-accent) after:transition-transform after:duration-(--dur-base) hover:text-white focus-visible:text-white focus-visible:underline aria-[current=true]:text-white aria-[current=true]:after:scale-x-100"
              >
                {x.name}
              </button>
            </li>
          ))}
        </ul>
        <div className="mt-5 flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
          <p className="max-w-2xl text-[13px] leading-relaxed text-white/65"><span className="font-medium text-white">{b.name}.</span> {b.description} Built from {list(b.uses)}.</p>
          <Link to={`/${dashboards.includes(b) ? 'dashboards' : 'blocks'}/${b.slug}`} className="text-[13px] font-medium text-white underline underline-offset-4">Open the screen</Link>
        </div>
        <div className={`mt-5 text-foreground ${shown === slug ? 'transition-opacity duration-200' : 'opacity-50 transition-opacity delay-150 duration-200'}`} aria-busy={shown !== slug}>
          <ScaledFrame height={720} design={1360}>
            <React.Suspense fallback={<Skeleton className="h-[36rem] w-full" aria-label={`Loading ${b.name}`} />}>
              <b.Demo key={b.slug} />
            </React.Suspense>
          </ScaledFrame>
        </div>
        <p className="mt-6 text-[13px]"><Link to="/dashboards" className="font-medium text-white underline underline-offset-4">All {dashboards.length} dashboards</Link> and <Link to="/blocks" className="font-medium text-white underline underline-offset-4">{blocks.length} blocks</Link></p>
      </div>
    </section>
  );
}

// ---- Agents ------------------------------------------------------------------------------------------------------

const TOOLS = [
  ['list_components', 'Browse or search every component and block.'],
  ['get_component', 'The exact source, import path, npm packages and a working example.'],
  ['add_components', 'Copy components, and what they need, into the project.'],
  ['get_design_rules', 'How to compose a screen so it looks designed, not assembled.'],
];
const INIT = 'npx github:RandomKid24/befui init';

/** What an AI agent gets: one command, then real tools instead of guessed props. */
export function Agents() {
  return (
    <section className="border-y bg-muted/40" aria-labelledby="agents">
      <div className={`${wrap} pt-20`}><SheetHead n={6} tag="AGENTS.md" /></div>
      <div className={`${wrap} grid gap-x-16 gap-y-10 pb-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,34rem)] lg:items-center`}>
        <div className="min-w-0">
          <h2 id="agents" className={h2}>Your coding agent reads the real source</h2>
          <p className={lede}>
            One command writes the befui rules into AGENTS.md and connects an MCP server. After that Claude Code, Cursor and Copilot reuse what exists and add what is missing, instead of retyping a button from memory.
          </p>
          <div className="mt-7 flex flex-wrap items-center gap-4">
            <div className="flex max-w-full items-center gap-2 rounded-md border bg-card py-1 pl-3.5 pr-1">
              <code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-[13px] text-muted-foreground"><span className="text-primary">$</span> {INIT}</code>
              <CopyButton value={INIT} className="size-8 shrink-0" />
            </div>
            <Link to="/ai" className="text-sm font-medium underline underline-offset-4">How it works with AI</Link>
          </div>
        </div>
        <div>
          <p className="pb-2.5 font-mono text-[11px] text-muted-foreground">befui mcp, {TOOLS.length} tools</p>
          <dl className="border-t">
            {TOOLS.map(([name, what], i) => (
              <div key={name} className="grid grid-cols-[1.75rem_minmax(0,1fr)] gap-x-2 border-b py-3.5 sm:grid-cols-[1.75rem_11rem_minmax(0,1fr)] sm:items-baseline">
                <span aria-hidden className="font-mono text-[11px] tabular-nums text-muted-foreground">{String(i + 1).padStart(2, '0')}</span>
                <dt className="font-mono text-[13px] font-medium">{name}</dt>
                <dd className="text-sm text-muted-foreground max-sm:col-start-2">{what}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}

// ---- Questions and close ---------------------------------------------------------------------------------------

export function Faq() {
  return (
    <section className={`${wrap} py-24`} aria-labelledby="faq">
      <SheetHead n={7} tag="questions" />
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)]">
        <h2 id="faq" className={title}>Questions</h2>
        <Accordion
          defaultOpen={['own']}
          items={[
            { id: 'own', title: 'Is this an npm package?', content: 'No. You copy the file you need into your project, or let the CLI do it: npx github:RandomKid24/befui add button. Nothing to version-lock.' },
            { id: 'deps', title: 'What does it depend on?', content: 'React, Tailwind 4, Radix primitives for behaviour, and our own icon set. The animated pieces use plain CSS and pointer events.' },
            { id: 'theme', title: 'How do I match my brand?', content: 'Paste a palette block into your CSS, as the theme controls on this page show, and set --radius and data-density if you want them. Light and dark both follow.' },
            { id: 'platforms', title: 'Is there more than React?', content: `Every component also has a <bef-*> HTML tag, and ${flutterSlugs.length} of them are Flutter widgets for Android and iOS.` },
            { id: 'rtl', title: 'Does it work right to left, and in other languages?', content: 'Calendar and date pickers take a locale, and components use logical start and end spacing so they flip on right-to-left pages. Every docs preview has an RTL switch.' },
            { id: 'motion', title: 'Does it respect reduced motion?', content: 'Yes. Animations switch off for people who ask their system for less motion.' },
          ]}
        />
      </div>
    </section>
  );
}

/** The page ends the way a drawing does, with a title block: what the library is, counted from the registry. */
export function Close() {
  const block: [string, React.ReactNode][] = [
    ['library', 'befui'],
    ['licence', 'MIT'],
    ['components', components.length],
    ['whole screens', blocks.length],
    ['flutter widgets', flutterSlugs.length],
    ['sheet', '08 of 08'],
  ];
  return (
    <section className="ink relative overflow-hidden bg-background text-foreground" aria-labelledby="close">
      <div className={`${wrap} relative pb-24 pt-20`}>
        <SheetHead n={8} tag="your project" />
        <div className="grid gap-x-16 gap-y-12 lg:grid-cols-[minmax(0,1fr)_26rem] lg:items-end">
          <div className="min-w-0">
            <h2 id="close" className="font-display text-[clamp(3.25rem,10vw,8.5rem)] font-bold leading-[0.9] tracking-[-0.05em]">Start with<br />one <span className="text-(--ink-accent)">file</span></h2>
            <p className={lede}>Run the command, open the file it adds, and change whatever you like. Nothing in your project depends on a befui package.</p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button asChild size="lg"><Link to="/docs">Read the setup guide <ArrowRightIcon draw /></Link></Button>
              <div className="flex max-w-full items-center gap-2 rounded-md border bg-background py-1 pl-3.5 pr-1">
                <code className="min-w-0 overflow-x-auto whitespace-nowrap font-mono text-[13px] text-muted-foreground"><span className="text-primary">$</span> npx github:RandomKid24/befui add button</code>
                <CopyButton value="npx github:RandomKid24/befui add button" className="size-7 shrink-0" />
              </div>
            </div>
          </div>
          <dl className="grid grid-cols-2 border-s border-t border-foreground/70 bg-background font-mono text-[12px]">
            {block.map(([k, v]) => (
              <div key={k} className="border-b border-e border-foreground/70 px-3.5 py-2.5">
                <dt className="text-[10px] uppercase tracking-[0.08em] text-muted-foreground">{k}</dt>
                <dd className="mt-0.5 text-[15px] font-medium tabular-nums">{v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
