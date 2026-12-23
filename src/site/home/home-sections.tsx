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
import { ScreenShot } from '@/site/pages/parts';
import { lede, title, wrap } from './type';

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
    { id: 'react', name: 'React', count: `${components.length} components`, note: 'One TypeScript file per component.', code: <CodeBlock code={REACT} />, to: '/components/hierarchy' },
    { id: 'html', name: 'HTML', count: `${htmlSlugs.length} components`, note: 'One script and one stylesheet. Works with htmx, Rails, Django or a plain page.', code: <CodeBlock code={HTML} html />, to: '/html/hierarchy' },
    { id: 'flutter', name: 'Flutter', count: `${flutterSlugs.length} widgets`, note: 'One Dart file per widget, for Android and iOS. No package to depend on.', code: <CodeBlock code={DART} dart />, to: '/flutter/hierarchy' },
  ] as const;
  const loading = <Skeleton className="h-[28rem] w-full max-w-md" aria-label="Loading the example" />;
  return (
    <section className={`${wrap} py-28`} aria-labelledby="platforms">
      <div className="flex flex-wrap items-end justify-between gap-6">
        <h2 id="platforms" className={`${title} sec-in`}>One tree,<br />three platforms</h2>
        <p className={`${lede} sec-in max-w-md`}>Departments and their sub-departments, the numbers added up. The same component, props and look wherever your app runs.</p>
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
        <div className={`rise-far grid min-w-0 grid-cols-[minmax(0,1fr)] content-start lg:min-h-[41rem] justify-items-center transition-opacity duration-(--dur-base) ${shown === on ? '' : 'opacity-50'}`} aria-busy={shown !== on}>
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

// ---- AI tools ----------------------------------------------------------------------------------------------------

const INIT = 'npx github:RandomKid24/befui init';
const block = blocks.find((b) => b.slug === 'leave-approvals')!;

/** What happens after one request to an AI tool that has befui connected: three short reads, then the screen itself. */
export function Agents() {
  const steps: [string, string, React.ReactNode][] = [
    ['list_components', '"leave approvals"', <>Finds <b>block:{block.slug}</b> among {components.length + dashboards.length + blocks.length} names</>],
    ['get_component', `"block:${block.slug}"`, <>Reads one short page: what it does, its parts, an example</>],
    ['add_components', `["block:${block.slug}"]`, <>Copies the screen and the {block.uses.length} components it uses</>],
  ];
  return (
    <section className="ink-band" aria-labelledby="agents">
      <div className={`${wrap} grid gap-x-16 gap-y-14 py-28 lg:grid-cols-[minmax(0,1fr)_minmax(0,40rem)] lg:items-center`}>
        <div className="min-w-0">
          <h2 id="agents" className={`${title} sec-in`}>Ask for it<br />in words</h2>
          <p className={`${lede} sec-in mt-6 max-w-lg text-white/70!`}>Claude Code, Cursor and Copilot can search befui, read a component's props and add it for you. One command connects them.</p>
          <div className="sec-in mt-8 flex max-w-fit items-center gap-2 rounded-lg border border-white/25 bg-white/5 py-1.5 pe-1.5 ps-4">
            <code className="min-w-0 font-mono text-[13px] [overflow-wrap:anywhere]"><span className="text-(--ink-accent)">$</span> {INIT}</code>
            <CopyButton value={INIT} className="size-8 shrink-0 border-white/25 bg-transparent text-white hover:bg-white/10" />
          </div>
          <p className="mt-5 text-sm"><Link to="/ai" className="font-medium underline underline-offset-4">Setup for each tool, and the files they read</Link></p>
        </div>
        <div className="min-w-0">
          <p className="sec-in ms-auto w-fit max-w-md rounded-2xl rounded-ee-sm bg-primary px-5 py-3 text-[17px] text-primary-foreground">Add a page where a manager approves leave.</p>
          <ol className="mt-6 grid gap-px overflow-hidden rounded-xl border border-white/15 bg-white/15">
            {steps.map(([tool, arg, what]) => (
              <li key={tool} className="sec-in grid gap-1 bg-[#12151c] px-5 py-4 text-[13px]">
                <code className="font-mono [overflow-wrap:anywhere]"><span className="text-(--ink-accent)">{tool}</span> <span className="text-white/60">{arg}</span></code>
                <span className="text-white/75 [&_b]:font-medium [&_b]:text-white">{what}</span>
              </li>
            ))}
          </ol>
          <Link to={`/blocks/${block.slug}`} className="sec-in mt-6 block overflow-hidden rounded-xl border border-white/15 outline-none focus-visible:ring-2 focus-visible:ring-white" aria-label={`Open the ${block.name} block`}>
            <ScreenShot slug={block.slug} className="aspect-[5/2] w-full object-cover object-top" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ---- Questions and close ---------------------------------------------------------------------------------------

export function Faq() {
  return (
    <section className={`${wrap} py-28`} aria-labelledby="faq">
      <div className="grid gap-x-16 gap-y-8 lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)]">
        <h2 id="faq" className={title}>Questions</h2>
        <Accordion
          defaultOpen={['npm']}
          items={[
            { id: 'npm', title: 'Is this an npm package?', content: 'No. The files you pick are copied into your project, by hand or with the CLI: npx github:RandomKid24/befui add button.' },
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

/** Three screens standing one behind the other. They fan open as the page ends. */
export function Close() {
  const fan = ['invoice-deck', 'revenue-studio', 'warehouse-floor'].filter((x) => dashboards.some((d) => d.slug === x));
  return (
    <section className="close ink-band relative overflow-clip" aria-labelledby="close">
      <div className={`${wrap} grid gap-x-16 gap-y-16 py-28 lg:min-h-[44rem] lg:grid-cols-[minmax(0,34rem)_minmax(0,1fr)] lg:items-center`}>
        <div className="relative z-10 min-w-0">
          <h2 id="close" className={title}>Pick one and<br />change it</h2>
          <p className={`${lede} mt-6 max-w-md text-white/70!`}>Setup takes about five minutes. After that, every screen and component here is one command away.</p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button asChild size="lg"><Link to="/docs">Set it up <ArrowRightIcon draw /></Link></Button>
            <Button asChild size="lg" variant="outline" className="border-white/25 bg-transparent text-white hover:bg-white/10 hover:text-white"><Link to="/dashboards">See the dashboards</Link></Button>
          </div>
        </div>
        <div className="fan max-lg:hidden" aria-hidden>
          {fan.map((slug, i) => <div key={slug} className="fan-card overflow-hidden rounded-xl border border-white/20 shadow-2xl shadow-black/60" style={{ '--i': i } as React.CSSProperties}><ScreenShot slug={slug} className="block h-auto w-full" /></div>)}
        </div>
      </div>
    </section>
  );
}
