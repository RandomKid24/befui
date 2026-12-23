import * as React from 'react';
import { Button } from '@/components/ui/button';
import { CheckIcon, EyeIcon, LightbulbIcon, SparkleIcon, TargetIcon, XCircleIcon } from '@/components/ui/icons';
import { Kbd } from '@/components/ui/kbd';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Tooltip } from '@/components/ui/tooltip';
import { components, type ChartGuide } from '@/registry';
import { cn } from '@/lib/utils';
import { CodeBlock, Command } from '@/site/docs/code';
import { Gallery, hasGallery } from '@/site/docs/gallery';
import { ComponentHead } from '@/site/docs/platform';
import { Playground, hasPlayground } from '@/site/docs/playground';
import { Link, go } from '@/site/shell/router';
import { ComponentCard, LazyCode, LazyPreview, NotFound, PrevNext, demoFallback, h2 } from './parts';

/** Previous and next, with the [ and ] keys, so you can flip through components without going back to the list. */
function Flip({ slug }: { slug: string }) {
  const at = components.findIndex((x) => x.slug === slug);
  const around = components[at - 1];
  const after = components[at + 1];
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
    <div className="ms-1 flex items-center gap-1">
      {arrow(around, 'Previous', '[')}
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

/** Copies the component's own markdown page: what it is, props, install and an example. The same page AI tools read. */
function CopyForAI({ slug }: { slug: string }) {
  const [state, setState] = React.useState<'idle' | 'busy' | 'done' | 'failed'>('idle');
  const url = `${import.meta.env.BASE_URL}r/${slug}.md`;
  React.useEffect(() => setState('idle'), [slug]);
  const copy = async () => {
    setState('busy');
    try {
      const r = await fetch(url);
      if (!r.ok) throw new Error(String(r.status));
      await navigator.clipboard.writeText(await r.text());
      setState('done');
    } catch { setState('failed'); }
    setTimeout(() => setState('idle'), 2000);
  };
  return (
    <>
      <Button variant="outline" size="sm" onClick={copy} loading={state === 'busy'}>
        {state === 'done' ? <CheckIcon /> : <SparkleIcon />} {state === 'done' ? 'Copied' : state === 'failed' ? 'Could not copy' : 'Copy for AI'}
      </Button>
      <Tooltip content="This page as plain text, for AI tools"><Button asChild variant="ghost" size="sm"><a href={url} target="_blank" rel="noreferrer">.md</a></Button></Tooltip>
    </>
  );
}

interface PropRow { name: string; type: string; optional?: boolean; default?: string; doc?: string }
interface PropGroup { name: string; doc?: string; extends?: string[]; props: PropRow[]; types?: { name: string; text: string }[] }

/** A doc comment as text, with its `names` set as code. */
const Doc = ({ text }: { text: string }) => <>{text.split('`').map((t, i) => (i % 2 ? <code key={i} className="rounded bg-secondary px-1 py-px font-mono text-xs">{t}</code> : t))}</>;

/** Every prop, read from the component's own types by scripts/component-props.mjs. */
function Props({ slug }: { slug: string }) {
  const [all, setAll] = React.useState<Record<string, PropGroup[]>>();
  React.useEffect(() => { let live = true; import('@/registry/props.json').then((m) => live && setAll(m.default as unknown as Record<string, PropGroup[]>)).catch(() => {}); return () => { live = false; }; }, []);
  const groups = (all?.[slug] ?? []).filter((g) => g.props.length);
  if (!groups.length) return null;
  const types = groups.flatMap((g) => g.types ?? []).filter((t, i, a) => a.findIndex((x) => x.name === t.name) === i);
  return (
    <>
      <h2 className={h2}>Props</h2>
      {groups.map((g) => (
        <section key={g.name} className="mb-8" aria-label={`${g.name} props`}>
          <h3 className="font-mono text-sm font-medium">{g.name}</h3>
          {!!g.extends?.length && <p className="mt-1 text-[13px] text-muted-foreground">Also takes everything {g.extends.map((e, i) => <React.Fragment key={e}>{i > 0 && ' and '}<code className="font-mono text-xs">{e}</code></React.Fragment>)} takes.</p>}
          <div tabIndex={0} role="group" aria-label={`${g.name} props table`} className="mt-3 overflow-x-auto rounded-xl border outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
            <table className="w-full min-w-[36rem] text-left text-[13px]">
              <thead className="border-b bg-muted/50 text-xs text-muted-foreground">
                <tr><th className="w-40 px-4 py-2 font-medium">Prop</th><th className="px-4 py-2 font-medium">Type</th><th className="w-24 px-4 py-2 font-medium">Default</th></tr>
              </thead>
              <tbody>
                {g.props.map((p) => (
                  <tr key={p.name} className="border-b align-top last:border-b-0">
                    <td className="px-4 py-2.5 font-mono text-xs font-medium">{p.name}{!p.optional && <span className="text-destructive" title="Required"> *<span className="sr-only">required</span></span>}</td>
                    <td className="px-4 py-2.5"><code className="font-mono text-xs text-muted-foreground [overflow-wrap:anywhere]">{p.type}</code>{p.doc && <p className="mt-1 max-w-[65ch] leading-relaxed"><Doc text={p.doc} /></p>}</td>
                    <td className="px-4 py-2.5 font-mono text-xs text-muted-foreground">{p.default ?? '–'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      ))}
      {types.length > 0 && <CodeBlock code={types.map((t) => t.text).join('\n\n')} title="Types" maxHeight={320} />}
    </>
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
  // one page, top to bottom, the same order for every component: see it, install it, its looks, its props, its source
  return (
    <article className="max-w-4xl">
      <ComponentHead slug={slug} active="react"><CopyForAI slug={slug} /><Flip slug={slug} /></ComponentHead>

      <div className="mt-6">
        <LazyPreview bleed={c.wide} title={`examples/${c.slug}.tsx`} load={c.loadDemoSource}>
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

      {hasGallery(slug) && <><h2 className={h2}>Variants</h2><Gallery slug={slug} /></>}
      {hasPlayground(slug) && <><h2 className={h2}>Try the props</h2><Playground slug={slug} /></>}
      <Props slug={slug} />

      <h2 className={h2}>Source</h2>
      <LazyCode load={c.loadSource} title={c.path} maxHeight={420} />

      <MoreInCategory slug={slug} />
      <PrevNext list={components} slug={slug} base="/components" label={(x) => x.category} />
    </article>
  );
}
