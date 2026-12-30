import * as React from 'react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { ChevronDownIcon, SearchIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { blocks, components, dashboards } from '@/registry';
import data from '@/registry/changelog.json';
import { Command } from '@/site/docs/code';
import { Link } from '@/site/shell/router';
import { ScreenShot, h1, thumb } from './parts';

type Kind = 'added' | 'changed' | 'fixed' | 'removed';
interface Change { kind: Kind; text: string; slugs?: string[] }
interface Release { version: string; date: string; title: string; entries: Change[] }

const releases = data as Release[];
const KINDS: Kind[] = ['added', 'changed', 'fixed', 'removed'];
const label = (k: string) => k[0]!.toUpperCase() + k.slice(1);
const tone = { added: 'text-success', changed: 'text-info', fixed: 'text-warning', removed: 'text-destructive' } as const;

// the date is a plain day, so it is written in UTC: the server and every browser then agree on it
const say = (d: string, o: Intl.DateTimeFormatOptions) => new Date(d).toLocaleDateString('en-GB', { ...o, timeZone: 'UTC' });
const day = (d: string) => say(d, { day: 'numeric', month: 'short' });
const month = (d: string) => say(d, { month: 'long', year: 'numeric' });

/** Where a changelog slug leads. Screens are `block:<slug>`, whether they are a block or a dashboard. */
const find = (slug: string) => {
  const s = slug.replace(/^block:/, '');
  if (s === slug) { const c = components.find((x) => x.slug === s); return c && { slug, name: c.name, to: `/components/${s}`, screen: false }; }
  const d = dashboards.find((x) => x.slug === s), b = d ?? blocks.find((x) => x.slug === s);
  return b && { slug, name: b.name, to: `/${d ? 'dashboards' : 'blocks'}/${s}`, screen: true };
};
type Item = NonNullable<ReturnType<typeof find>>;
const itemsOf = (entries: Change[]) => [...new Set(entries.flatMap((e) => e.slugs ?? []))].map(find).filter((x): x is Item => !!x);

/** Text between backticks is code; "Label: details" gets a bold label, so a long list can be skimmed. */
function Prose({ text }: { text: string }) {
  const lead = /^([^:.`]{3,48}):\s/.exec(text);
  const rest = lead ? text.slice(lead[0].length) : text;
  return (
    <p className="text-[15px] leading-relaxed text-foreground/90 [overflow-wrap:anywhere]">
      {lead && <strong className="font-semibold text-foreground">{lead[1]}: </strong>}
      {rest.split('`').map((t, i) => (i % 2 ? <code key={i} className="rounded bg-secondary px-1 py-0.5 font-mono text-[0.86em]">{t}</code> : t))}
    </p>
  );
}

/** What arrived, as pictures: whole screens first, because they say the most. */
function Pictures({ items }: { items: Item[] }) {
  const shown = [...items].sort((a, b) => +b.screen - +a.screen).slice(0, 3);
  if (!shown.length) return null;
  const img = 'size-full object-cover object-top';
  return (
    <ul className={cn('mt-5 grid gap-3', shown.length === 1 ? 'max-w-lg' : shown.length === 2 ? 'grid-cols-2' : 'grid-cols-2 sm:grid-cols-3')}>
      {shown.map((x, i) => (
        <li key={x.slug} className={cn(i === 2 && 'max-sm:hidden')}>
          <Link to={x.to} className="group block rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring">
            <span className="block aspect-[8/5] overflow-hidden rounded-lg border bg-muted/40 transition-colors group-hover:border-primary">
              {x.screen ? <ScreenShot slug={x.slug.slice(6)} className={img} /> : (
                <>
                  <img src={thumb(x.slug, 'light')} alt="" loading="lazy" width={896} height={560} className={cn(img, 'dark:hidden')} />
                  <img src={thumb(x.slug, 'dark')} alt="" loading="lazy" width={896} height={560} className={cn(img, 'hidden dark:block')} />
                </>
              )}
            </span>
            <span className="mt-1.5 block truncate text-[13px] font-medium group-hover:text-primary">{x.name}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

function ReleaseRow({ r, entries, latest }: { r: Release; entries: Change[]; latest: boolean }) {
  const all = itemsOf(r.entries).map((x) => x.slug); // the command is for the whole release, whatever the filter shows
  const id = `v${r.version}`;
  return (
    <li id={id} className="scroll-mt-20 border-t py-8 sm:scroll-mt-36 md:grid md:grid-cols-[7.5rem_minmax(0,1fr)] md:gap-x-6">
      <div className="flex items-baseline gap-x-3 self-start md:sticky md:top-36 md:block">
        <a href={`#${id}`} aria-label={`Link to version ${r.version}`} className="rounded font-mono text-base font-semibold outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/50">{r.version}</a>
        <p className="text-[13px] text-muted-foreground md:mt-0.5"><time dateTime={r.date}>{day(r.date)}</time>{latest && <span className="font-medium text-primary"> · Latest</span>}</p>
      </div>
      <div className="min-w-0 max-md:mt-2">
        <h3 className="text-balance text-xl font-semibold leading-snug tracking-tight">{r.title}</h3>
        <Pictures items={itemsOf(entries.filter((e) => e.kind === 'added'))} />
        <div className="mt-5 grid gap-6">
          {KINDS.map((k) => {
            const group = entries.filter((e) => e.kind === k);
            return group.length > 0 && (
              <section key={k} aria-label={`${label(k)} in ${r.version}`} className="grid gap-x-4 gap-y-1.5 sm:grid-cols-[4.5rem_minmax(0,1fr)]">
                <h4 className={cn('text-sm font-semibold leading-[1.55rem]', tone[k])}>{label(k)}</h4>
                <ul className="grid gap-4">
                  {group.map((e) => {
                    const links = itemsOf([e]);
                    return (
                      <li key={e.text}>
                        <Prose text={e.text} />
                        {links.length > 0 && (
                          <p className="mt-1 text-[13px] leading-6 text-muted-foreground">
                            {links.map((x, i) => (
                              <React.Fragment key={x.slug}>
                                {i > 0 && ', '}
                                <Link to={x.to} className="rounded-sm underline decoration-border underline-offset-4 outline-none transition-colors hover:text-primary hover:decoration-primary focus-visible:ring-2 focus-visible:ring-ring/50">{x.name}</Link>
                              </React.Fragment>
                            ))}
                          </p>
                        )}
                      </li>
                    );
                  })}
                </ul>
              </section>
            );
          })}
        </div>
        {all.length > 0 && (
          <details className="group/get mt-6">
            <summary className="flex w-fit cursor-pointer list-none items-center gap-1.5 rounded text-sm font-medium outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/50 [&::-webkit-details-marker]:hidden">
              <ChevronDownIcon className="size-4 -rotate-90 text-muted-foreground transition-transform group-open/get:rotate-0" />
              Get {all.length === 1 ? 'this component' : `these ${all.length} components`}<span className="sr-only"> from {r.version}</span>
            </summary>
            <div className="mt-3 grid gap-2">
              <Command>{`npx github:RandomKid24/befui add ${all.join(' ')} --force`}</Command>
              <Command>npx github:RandomKid24/befui update</Command>
              <p className="text-[13px] leading-relaxed text-muted-foreground">The first command replaces your copies, and the components they depend on, with the newest version. Commit your work before you run it. The second adds any new animations to your <code className="font-mono">index.css</code>.</p>
            </div>
          </details>
        )}
      </div>
    </li>
  );
}

export function ChangelogPage() {
  const [q, setQ] = React.useState('');
  const [since, setSince] = React.useState('all');
  const [kind, setKind] = React.useState('all');
  const term = React.useDeferredValue(q.trim().toLowerCase());

  // a link to one version: the page's code loads after the address, so the browser cannot scroll there by itself
  React.useEffect(() => {
    const id = decodeURIComponent(location.hash.slice(1));
    if (!id) return;
    const t = setTimeout(() => document.getElementById(id)?.scrollIntoView(), 60); // after the router has put the page at its top
    return () => clearTimeout(t);
  }, []);

  const newer = since === 'all' ? releases : releases.slice(0, releases.findIndex((r) => r.version === since));
  const shown = newer.flatMap((r) => {
    const whole = `${r.version} ${r.title}`.toLowerCase().includes(term); // the version or title matches: keep all of it
    const entries = r.entries.filter((e) => (kind === 'all' || e.kind === kind) && (whole || `${e.text} ${itemsOf([e]).map((x) => x.name).join(' ')}`.toLowerCase().includes(term)));
    return entries.length ? [{ r, entries }] : [];
  });
  const months = [...new Set(shown.map((x) => month(x.r.date)))];
  const changes = shown.reduce((n, x) => n + x.entries.length, 0);
  const filtered = !!term || since !== 'all' || kind !== 'all';
  const clear = () => { setQ(''); setSince('all'); setKind('all'); };

  return (
    <article className="max-w-4xl">
      <h1 className={h1}>Changelog</h1>
      <p className="mt-2 max-w-2xl text-muted-foreground">What changed in each version, the newest first. Pick the version you have to see only what came after it.</p>
      <div className="z-10 -mx-1 mt-4 grid grid-cols-2 gap-2 bg-background px-1 py-3 sm:sticky sm:top-14 sm:grid-cols-[minmax(0,1fr)_12.5rem_10rem]">
        <div className="max-sm:col-span-2"><Input leftIcon={<SearchIcon />} placeholder="Find a change, like date picker" aria-label="Find a change" value={q} onChange={(e) => setQ(e.target.value)} /></div>
        <Select value={since} onValueChange={setSince}>
          <SelectTrigger aria-label="The version you have"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Every version</SelectItem>
            {releases.slice(1).map((r) => <SelectItem key={r.version} value={r.version}>Newer than {r.version}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={kind} onValueChange={setKind}>
          <SelectTrigger aria-label="Kind of change"><SelectValue /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">Every change</SelectItem>
            {KINDS.map((k) => <SelectItem key={k} value={k}>{label(k)}</SelectItem>)}
          </SelectContent>
        </Select>
      </div>
      <div className={cn('flex min-h-8 items-center gap-3 text-sm text-muted-foreground', !filtered && 'sr-only')}>
        <p aria-live="polite">{filtered && `${changes} ${changes === 1 ? 'change' : 'changes'} in ${shown.length} ${shown.length === 1 ? 'version' : 'versions'}`}</p>
        {filtered && shown.length > 0 && <Button variant="ghost" size="xs" onClick={clear}>Show everything</Button>}
      </div>
      {!shown.length && <EmptyState className="mt-6" icon={<SearchIcon />} title="No change matches this" description="Try another word, an older version or every kind of change." action={<Button variant="outline" size="sm" onClick={clear}>Show everything</Button>} />}
      {months.map((m) => (
        <section key={m} aria-label={m} className="mt-6">
          <h2 className="scroll-mt-32 pb-3 text-sm font-medium text-muted-foreground">{m}</h2>
          <ol>
            {shown.filter((x) => month(x.r.date) === m).map((x) => <ReleaseRow key={x.r.version} r={x.r} entries={x.entries} latest={x.r === releases[0]} />)}
          </ol>
        </section>
      ))}
    </article>
  );
}
