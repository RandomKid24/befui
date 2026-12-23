import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { CheckIcon, EyeIcon, LightbulbIcon, SparkleIcon, TargetIcon, XCircleIcon } from '@/components/ui/icons';
import { Kbd } from '@/components/ui/kbd';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip } from '@/components/ui/tooltip';
import { components, type ChartGuide } from '@/registry';
import { cn } from '@/lib/utils';
import { Command } from '@/site/docs/code';
import { Gallery, hasGallery } from '@/site/docs/gallery';
import { PlatformTabs } from '@/site/docs/platform';
import { Playground, hasPlayground } from '@/site/docs/playground';
import { Link, go } from '@/site/shell/router';
import { ComponentCard, LazyCode, LazyPreview, NotFound, PrevNext, demoFallback, h1, h2 } from './parts';

/** Position in the category with arrows and the [ and ] keys, so you can flip through components without going back to the list. */
function Flip({ slug }: { slug: string }) {
  const c = components.find((x) => x.slug === slug)!;
  const group = components.filter((x) => x.category === c.category);
  const at = group.findIndex((x) => x.slug === slug);
  const around = components[components.findIndex((x) => x.slug === slug) - 1];
  const after = components[components.findIndex((x) => x.slug === slug) + 1];
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      const to = e.key === '[' ? around : e.key === ']' ? after : undefined;
      if (to) go(`/components/${to.slug}`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [around, after]);
  const arrow = (to: typeof around, dir: 'Previous' | 'Next', key: string) =>
    to ? (
      <Tooltip content={<span>{dir}: {to.name} <Kbd>{key}</Kbd></span>}>
        <Link to={`/components/${to.slug}`} aria-label={`${dir} component, ${to.name}`} className="grid size-8 place-items-center rounded-md border text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50">{dir === 'Previous' ? '←' : '→'}</Link>
      </Tooltip>
    ) : <span className="size-8" aria-hidden />;
  return (
    <div className="flex items-center gap-2 text-[13px] text-muted-foreground">
      {arrow(around, 'Previous', '[')}
      <span className="min-w-24 text-center tabular-nums">{c.category} {at + 1} of {group.length}</span>
      {arrow(after, 'Next', ']')}
    </div>
  );
}

/** The next few in the same category, as cards, so the end of a page leads somewhere. */
function MoreInCategory({ slug }: { slug: string }) {
  const c = components.find((x) => x.slug === slug)!;
  const group = components.filter((x) => x.category === c.category);
  const at = group.findIndex((x) => x.slug === slug);
  const more = [1, 2, 3].map((n) => group[(at + n) % group.length]!).filter((x, i, a) => x.slug !== slug && a.indexOf(x) === i);
  if (!more.length) return null;
  return (
    <section className="mt-14" aria-label={`More in ${c.category}`}>
      <h2 className="mb-3 text-sm font-semibold">More in {c.category}</h2>
      <div className="grid gap-3 sm:grid-cols-3">{more.map((x) => <ComponentCard key={x.slug} c={x} />)}</div>
    </section>
  );
}

/** Copies a ready-to-paste prompt (install command, usage example and full source) for an AI coding tool. */
function CopyForAI({ c }: { c: (typeof components)[number] }) {
  const [state, setState] = React.useState<'idle' | 'busy' | 'done'>('idle');
  React.useEffect(() => setState('idle'), [c.slug]);
  const copy = async () => {
    setState('busy');
    const [src, demo] = await Promise.all([c.loadSource(), c.loadDemoSource()]);
    const text = `Use the befui "${c.name}" component (${c.description})\n\nInstall: npx github:RandomKid24/befui add ${c.slug}\nIt lives at src/${c.path}; import it from '@/components/ui/${c.slug}'.\n\nExample:\n\`\`\`tsx\n${demo}\`\`\`\n\nSource:\n\`\`\`tsx\n${src}\`\`\`\n`;
    try { await navigator.clipboard.writeText(text); setState('done'); setTimeout(() => setState('idle'), 2000); } catch { setState('idle'); }
  };
  return (
    <Button variant="outline" size="sm" onClick={copy} loading={state === 'busy'} className="h-10">
      {state === 'done' ? <CheckIcon /> : <SparkleIcon />} {state === 'done' ? 'Copied for AI' : 'Copy for AI'}
    </Button>
  );
}

/** Plain-language help under a chart: what it shows, how to read it, when to use it and when not to. */
function GuidePanel({ guide }: { guide: ChartGuide }) {
  const rows = [
    { icon: <LightbulbIcon />, title: 'What it shows', text: guide.what, tone: 'text-primary bg-primary/10' },
    { icon: <EyeIcon />, title: 'How to read it', text: guide.read, tone: 'text-info bg-info/10' },
    { icon: <TargetIcon />, title: 'Use it for', text: guide.use, tone: 'text-success bg-success/10' },
    { icon: <XCircleIcon />, title: 'Skip it when', text: guide.avoid, tone: 'text-warning bg-warning/10' },
  ];
  return (
    <section aria-label="How to read this chart" className="mt-8">
      <h2 className="mb-3 text-sm font-semibold text-muted-foreground">New to this chart? Start here</h2>
      <div className="grid gap-3 sm:grid-cols-2">
        {rows.map((r) => (
          <div key={r.title} className="flex gap-3 rounded-xl border bg-card p-4">
            <span className={cn('grid size-8 shrink-0 place-items-center rounded-lg [&_svg]:size-4', r.tone)}>{r.icon}</span>
            <div className="grid content-start gap-1">
              <h3 className="text-[13px] font-semibold">{r.title}</h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground">{r.text}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export function ComponentPage({ slug }: { slug: string }) {
  const c = components.find((x) => x.slug === slug);
  if (!c) return <NotFound />;
  const packages = [...new Set(['clsx', 'tailwind-merge', 'class-variance-authority', ...c.deps])];
  const needs = c.requires.map((r) => (r === 'icons' ? { slug: 'icons', name: 'Icons', to: '/icons' } : { slug: r, name: components.find((x) => x.slug === r)!.name, to: `/components/${r}` }));
  // every page gets the same frame: one Preview with the same tabs, whatever the component has to show
  return (
    <article className="max-w-4xl">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <Breadcrumb items={[{ label: 'Components', href: '#/components' }, { label: c.category, href: `#/groups/${c.category.toLowerCase()}` }, { label: c.name }]} />
        <Flip slug={slug} />
      </div>
      <h1 className={h1}>{c.name}{c.isNew && <Badge variant="primary" className="ml-3 align-middle">New</Badge>}</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{c.description}</p>
      <PlatformTabs slug={slug} active="react"><CopyForAI c={c} /></PlatformTabs>

      <div className="mt-8">
        <LazyPreview
          bleed={c.wide}
          title={`examples/${c.slug}.tsx`}
          load={c.loadDemoSource}
          variants={hasGallery(slug) ? <Gallery slug={slug} /> : undefined}
          playground={hasPlayground(slug) ? <Playground slug={slug} /> : undefined}
        >
          <React.Suspense fallback={demoFallback}><c.Demo /></React.Suspense>
        </LazyPreview>
      </div>

      {c.guide && <GuidePanel guide={c.guide} />}

      <h2 className={h2}>Install</h2>
      <Tabs defaultValue="cli">
        <TabsList variant="pill">
          <TabsTrigger value="cli">CLI</TabsTrigger>
          <TabsTrigger value="manual">Copy by hand</TabsTrigger>
        </TabsList>
        <TabsContent value="cli" className="mt-3">
          <p className="mb-3 text-[13px] text-muted-foreground">Installs the packages and adds any components this one needs.</p>
          <Command>{`npx github:RandomKid24/befui add ${c.slug}`}</Command>
        </TabsContent>
        <TabsContent value="manual" className="mt-3">
          <p className="mb-3 text-[13px] text-muted-foreground">Packages, skipping any you already have:</p>
          <Command>{`npm i ${packages.join(' ')}`}</Command>
          <p className="mb-1 mt-5 text-[13px] text-muted-foreground">
            Then copy the file below to <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">src/{c.path}</code>
            {needs.length > 0 && (
              <>
                , along with {needs.map((n, i) => (
                  <React.Fragment key={n.slug}>{i > 0 && ', '}<Link to={n.to} className="font-medium text-primary hover:underline">{n.name}</Link></React.Fragment>
                ))}
              </>
            )}
            .
          </p>
        </TabsContent>
      </Tabs>
      <h2 className={h2}>Source</h2>
      <LazyCode load={c.loadSource} title={c.path} maxHeight={420} />

      <MoreInCategory slug={slug} />
      <PrevNext list={components} slug={slug} base="/components" label={(x) => x.category} />
    </article>
  );
}
