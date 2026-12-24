import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { ArrowLeftIcon, ArrowRightIcon } from '@/components/ui/icons';
import { Kbd } from '@/components/ui/kbd';
import { Tooltip } from '@/components/ui/tooltip';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { components, item, useItem } from '@/registry';
import { useMounted } from '@/site/shell/client';
import { cn } from '@/lib/utils';
import { CodeBlock, Command } from './code';
import { h1, h2 } from '@/site/pages/parts';
import { Link, go } from '@/site/shell/router';
import { FlutterShot, snake } from './flutter-docs';
import { hasFlutter, hasHtml, platformList } from './platform-lists';
import { HtmlLive, styles, useText } from './html-docs';


export type Platform = 'react' | 'html' | 'flutter';

/** Start downloading what the other tab needs as soon as the pointer is near it, so the switch feels instant. */
function warm(id: Platform, slug: string) {
  void item(slug);
  if (id === 'html') {
    void import('@/html/entry');
  } else if (id === 'flutter') {
    for (const m of ['light', 'dark']) new Image().src = `${import.meta.env.BASE_URL}flutter/${slug}-${m}.webp`;
  }
}

const PLATFORMS: [Platform, string, string][] = [['react', 'React', '/components'], ['html', 'HTML', '/html'], ['flutter', 'Flutter', '/flutter']];

/** Previous and next, with the [ and ] keys, so you can flip through components without going back to the list. */
function Flip({ slug, list, base }: { slug: string; list: readonly { slug: string; name: string }[]; base: string }) {
  const at = list.findIndex((x) => x.slug === slug);
  const around = list[at - 1];
  const after = list[at + 1];
  React.useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName)) return;
      const to = e.key === '[' ? around : e.key === ']' ? after : undefined;
      if (to) go(`${base}/${to.slug}`);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [around, after, base]);
  const arrow = (to: typeof around, dir: 'Previous' | 'Next', key: string) =>
    to ? (
      <Tooltip content={<span>{dir}: {to.name} <Kbd>{key}</Kbd></span>}>
        <Link to={`${base}/${to.slug}`} aria-label={`${dir} component, ${to.name}`} className="grid size-8 place-items-center rounded-md border text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50">{dir === 'Previous' ? <ArrowLeftIcon className="size-4 rtl:rotate-180" /> : <ArrowRightIcon className="size-4 rtl:rotate-180" />}</Link>
      </Tooltip>
    ) : <span className="size-8" aria-hidden />;
  return (
    <div className="flex shrink-0 items-center gap-1 pt-1">
      {arrow(around, 'Previous', '[')}
      {arrow(after, 'Next', ']')}
    </div>
  );
}

/** The top of every component page, the same on all three platforms: the name, what it is, the platform switch, and how to get it. */
export function ComponentHead({ slug, active, about, children }: { slug: string; active: Platform; about?: string; children?: React.ReactNode }) {
  const c = components.find((x) => x.slug === slug)!;
  const has = { react: true, html: hasHtml(slug), flutter: hasFlutter(slug) };
  const tabs = PLATFORMS.filter(([id]) => has[id]);
  return (
    <header>
      <Breadcrumb className="mb-3 lg:hidden" items={[{ label: 'Components', href: '/components' }, { label: c.category, href: `/groups/${c.category.toLowerCase()}` }]} />
      <div className="flex items-start justify-between gap-4">
        <h1 className={h1}>{c.name}{c.isNew && <Badge variant="primary" className="ms-3 align-middle">New</Badge>}</h1>
        <Flip slug={slug} list={active === 'react' ? components : platformList(active)} base={PLATFORMS.find(([id]) => id === active)![2]} />
      </div>
      <p className="mt-3 max-w-2xl text-muted-foreground">{about || c.description}</p>
      {tabs.length > 1 && (
        <nav aria-label="Platform" className="mt-6 flex gap-6 border-b">
          {tabs.map(([id, label, base]) => (
            <Link
              key={id} to={`${base}/${slug}`} aria-current={id === active ? 'page' : undefined}
              onPointerEnter={() => warm(id, slug)} onTouchStart={() => warm(id, slug)} onFocus={() => warm(id, slug)}
              className="-mb-px rounded-t border-b-2 border-transparent pb-2.5 pt-1 text-sm font-medium text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/50 aria-[current=page]:border-primary aria-[current=page]:text-foreground"
            >
              {label}
            </Link>
          ))}
        </nav>
      )}
      {children && <div className="mt-5 flex flex-wrap items-center gap-2 [&>:first-child]:min-w-0 [&>:first-child]:flex-1 [&>:first-child]:basis-72">{children}</div>}
    </header>
  );
}

/* --------------------------------------------------------------- Flutter */

interface Prop { name: string; type: string; doc: string }

/** Reads the widget's own constructor fields and their doc comments out of the Dart source: the props table. */
function parseProps(src: string): { doc: string; className: string; props: Prop[] } {
  const lines = src.split('\n');
  const start = lines.findIndex((l) => /^class Bef\w+ extends (StatelessWidget|StatefulWidget)/.test(l));
  if (start < 0) return { doc: '', className: '', props: [] };
  const className = lines[start].match(/^class (\w+)/)![1];
  let doc: string[] = [];
  for (let i = start - 1; i >= 0 && lines[i].startsWith('///'); i--) doc.unshift(lines[i].replace(/^\/\/\/ ?/, ''));
  const props: Prop[] = [];
  let pending = '';
  for (let i = start + 1; i < lines.length; i++) {
    const l = lines[i];
    if (/^\}/.test(l) || /@override/.test(l)) break;
    const d = l.match(/^\s*\/\/\/ ?(.*)/);
    if (d) { pending += (pending ? ' ' : '') + d[1]; continue; }
    const f = l.match(/^\s*final\s+(.+?)\s+([\w, ]+);\s*$/);
    if (f) {
      for (const name of f[2].split(',').map((n) => n.trim())) props.push({ name, type: f[1].trim(), doc: pending });
    }
    pending = '';
  }
  return { doc: doc.join(' ').replace(/\[([^\]]+)\]/g, '$1'), className, props };
}

/** The widget working on screen (the web version of the same design), plain or inside a phone, and Flutter's own render as a picture. */
function FlutterPreview({ slug }: { slug: string }) {
  const c = components.find((x) => x.slug === slug)!;
  const [view, setView] = React.useState<'widget' | 'phone'>('widget');
  const btn = (id: typeof view, label: string) => (
    <button
      type="button"
      aria-pressed={view === id}
      onClick={() => setView(id)}
      className={cn('rounded-md px-3 py-1 text-[13px] font-medium transition-colors', view === id ? 'bg-background text-foreground shadow-sm' : 'text-muted-foreground hover:text-foreground')}
    >
      {label}
    </button>
  );
  const live = useMounted();
  const blank = <div className="h-24 animate-pulse rounded-lg bg-muted" />;
  const demo = !live ? blank : (
    <React.Suspense fallback={blank}>
      <c.Demo />
    </React.Suspense>
  );
  return (
    <section aria-label="Preview" className="mt-8">
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="inline-flex gap-1 rounded-lg bg-secondary p-1">{btn('widget', 'Preview')}{btn('phone', 'Phone preview')}</div>
        <span className="text-xs text-muted-foreground">
          Try it here. Same design as the Flutter widget, at phone width.
        </span>
      </div>
      {view === 'widget' && (
        <div className="grid place-items-center rounded-xl border bg-background bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] px-4 py-8">
          <div className="w-full max-w-[390px] rounded-xl border bg-background p-5 shadow-sm">{demo}</div>
        </div>
      )}
      {view === 'phone' && <FlutterShot slug={slug} width={320} body={demo} title={c.name} description={c.description} className="rounded-xl border bg-muted/40 px-4 py-10" />}
    </section>
  );
}

export function FlutterComponentPage({ slug }: { slug: string }) {
  const c = components.find((x) => x.slug === slug);
  const file = snake(slug);
  const { flutter } = useItem(slug);
  const [tab, setTab] = React.useState('example');
  if (!c || !hasFlutter(slug)) return <NotFoundPlatform name="Flutter" />;
  const code = flutter?.example, source = flutter?.files[0]?.content ?? '';
  const info = source ? parseProps(source) : null;
  return (
    <article className="max-w-4xl">
      <ComponentHead slug={slug} active="flutter" about={info?.doc}><Command>{`npx github:RandomKid24/befui add ${slug} --flutter`}</Command></ComponentHead>
      <p className="mt-3 text-[13px] text-muted-foreground">
        Run it in the folder with your pubspec.yaml. New to befui on Flutter? <Link to="/flutter" className="font-medium text-primary hover:underline">Set the theme once</Link>, then every widget works.
      </p>

      <FlutterPreview slug={slug} />

      <h2 className={h2}>Example</h2>
      <Tabs value={tab === 'example' && !code ? 'source' : tab} onValueChange={setTab} className="min-w-0">
        <TabsList variant="pill">
          {code && <TabsTrigger value="example">Example</TabsTrigger>}
          <TabsTrigger value="source">Widget source</TabsTrigger>
        </TabsList>
        {code && (
          <TabsContent value="example" className="mt-3">
            <CodeBlock dart code={code} title={`${file}_example.dart`} maxHeight={460} />
          </TabsContent>
        )}
        <TabsContent value="source" className="mt-3">
          {source && <CodeBlock dart code={source} title={`lib/befui/${file}.dart`} maxHeight={460} />}
        </TabsContent>
      </Tabs>

      {info && info.props.length > 0 && (
        <>
          <h2 className={h2}>{info.className} properties</h2>
          <div className="overflow-x-auto rounded-xl border">
            <table className="w-full text-left text-[13px]">
              <thead className="border-b bg-muted/50 text-xs text-muted-foreground">
                <tr><th className="px-3 py-2 font-medium">Name</th><th className="px-3 py-2 font-medium">Type</th><th className="px-3 py-2 font-medium">What it does</th></tr>
              </thead>
              <tbody>
                {info.props.map((p) => (
                  <tr key={p.name} className="border-b last:border-b-0 align-top">
                    <td className="px-3 py-2 font-mono text-xs font-medium">{p.name}</td>
                    <td className="px-3 py-2 font-mono text-xs text-muted-foreground">{p.type}</td>
                    <td className="px-3 py-2 text-muted-foreground">{p.doc.replace(/\[([^\]]+)\]/g, '$1') || '—'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </article>
  );
}

/* ------------------------------------------------------------------ HTML */

export function HtmlComponentPage({ slug }: { slug: string }) {
  const c = components.find((x) => x.slug === slug);
  const html = useItem(slug).htmlExample ?? '';
  const css = useText(styles, `/src/html/css/${slug}.css`);
  if (!c || !hasHtml(slug)) return <NotFoundPlatform name="HTML" />;
  const tag = `bef-${slug}`;
  return (
    <article className="max-w-4xl">
      <ComponentHead slug={slug} active="html" />

      <div className="mt-8">
        <HtmlLive html={html} wide={c.wide} />
      </div>

      <h2 className={h2}>Install</h2>
      <p className="mb-3 text-[13px] text-muted-foreground">
        One stylesheet and one script on the page, then use the <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">&lt;{tag}&gt;</code> tag. The component's code loads only when it is on screen.{' '}
        <Link to="/html" className="font-medium text-primary hover:underline">How props map</Link>
      </p>
      <CodeBlock
        html
        title="index.html"
        code={`<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/RandomKid24/befui@main/cdn/befui.css">\n<script type="module" src="https://cdn.jsdelivr.net/gh/RandomKid24/befui@main/cdn/befui.js"></script>`}
      />

      <h2 className={h2}>Example</h2>
      <Tabs defaultValue="html" className="min-w-0">
        <TabsList variant="pill">
          <TabsTrigger value="html">HTML</TabsTrigger>
          {css !== '' && <TabsTrigger value="css">CSS</TabsTrigger>}
        </TabsList>
        <TabsContent value="html" className="mt-3">
          {html && <CodeBlock html code={html} title={`${slug}.html`} maxHeight={460} />}
        </TabsContent>
        <TabsContent value="css" className="mt-3">
          {css && <CodeBlock code={css} title={`${slug}.css`} maxHeight={460} />}
        </TabsContent>
      </Tabs>
    </article>
  );
}

function NotFoundPlatform({ name }: { name: string }) {
  return (
    <div className="py-16 text-center">
      <h1 className={h1}>Not available in {name}</h1>
      <p className="mt-3 text-muted-foreground">This component has no {name} version yet.</p>
      <Button asChild className="mt-6"><Link to={name === 'HTML' ? '/html' : '/flutter'}>See what is available</Link></Button>
    </div>
  );
}
