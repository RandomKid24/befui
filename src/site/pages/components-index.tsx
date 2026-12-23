import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { ArrowRightIcon, LayoutGridIcon, ListIcon, SearchIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { Segmented } from '@/components/ui/segmented';
import { Tooltip } from '@/components/ui/tooltip';
import { GROUPS, NEW_SLUGS, categories, components, type Category, type Entry } from '@/registry';
import { cn } from '@/lib/utils';
import { Link } from '@/site/shell/router';
import { ComponentCard, ComponentRow, NotFound, PrevNext, h1, thumb } from './parts';

const groupPath = (k: Category) => `/groups/${k.toLowerCase()}`;
const inGroup = (k: Category) => components.filter((c) => c.category === k);

type View = 'grid' | 'list';
function useView() {
  const [view, set] = React.useState<View>(() => { try { return localStorage.getItem('befui-view') === 'list' ? 'list' : 'grid'; } catch { return 'grid'; } });
  return [view, (v: View) => { set(v); try { localStorage.setItem('befui-view', v); } catch { /* storage can be blocked */ } }] as const;
}

const Items = ({ list, view }: { list: Entry[]; view: View }) =>
  view === 'list'
    ? <div className="divide-y overflow-hidden rounded-xl border">{list.map((c) => <ComponentRow key={c.slug} c={c} />)}</div>
    : <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">{list.map((c) => <ComponentCard key={c.slug} c={c} />)}</div>;

/** The filter box and the pictures or list switch, kept in reach while you scroll. */
function FilterBar({ q, setQ, view, setView, placeholder }: { q: string; setQ: (q: string) => void; view: View; setView: (v: View) => void; placeholder: string }) {
  return (
    <div className="sticky top-14 z-10 -mx-1 mt-6 flex items-center gap-3 bg-background px-1 py-3">
      <Input leftIcon={<SearchIcon />} placeholder={placeholder} aria-label={placeholder} value={q} onChange={(e) => setQ(e.target.value)} className="max-w-sm" />
      <Segmented<View> className="ms-auto" value={view} onValueChange={setView} options={[
        { value: 'grid', label: <Tooltip content="Previews"><LayoutGridIcon aria-label="Previews" /></Tooltip> },
        { value: 'list', label: <Tooltip content="Compact list"><ListIcon aria-label="Compact list" /></Tooltip> },
      ]} />
    </div>
  );
}

const useFilter = (from: Entry[]) => {
  const [q, setQ] = React.useState('');
  const term = React.useDeferredValue(q.trim().toLowerCase()); // typing stays instant, the list catches up a beat later
  return { q, setQ, term, shown: term ? from.filter((c) => `${c.name} ${c.description} ${c.keywords.join(' ')}`.toLowerCase().includes(term)) : from };
};

const Nothing = ({ onClear }: { onClear: () => void }) => (
  <EmptyState className="mt-10" icon={<SearchIcon />} title="Nothing matches" description="Try a different word." action={<Button variant="outline" size="sm" onClick={onClear}>Clear the filter</Button>} />
);

/** The pictures frame a 480px canvas in 896px: at this size, show just the canvas. Page-wide demos already fill theirs. */
const zoom = (c: Entry) => !c.wide && 'scale-[1.7]';

/** One group on the overview: what it is for, and four of its parts. The rest are one click away, on the group's own page. */
function GroupBand({ k }: { k: Category }) {
  const list = inGroup(k);
  const picks = GROUPS[k].picks.slice(0, 4).map((s) => list.find((c) => c.slug === s)).filter((c) => !!c);
  return (
    <section className="grid gap-x-8 gap-y-4 border-t py-6 md:grid-cols-[13rem_minmax(0,1fr)]" aria-labelledby={`g-${k}`}>
      <div>
        <h2 id={`g-${k}`} className="scroll-mt-32 text-lg font-semibold tracking-tight">
          <Link to={groupPath(k)} className="rounded outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50">{k}</Link>
        </h2>
        <p className="mt-1 text-[13px] leading-relaxed text-muted-foreground">{GROUPS[k].about}</p>
        <Link to={groupPath(k)} className="mt-2 inline-flex items-center gap-1 rounded text-[13px] font-medium text-primary outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/50">All {list.length} <ArrowRightIcon className="size-3.5" /></Link>
      </div>
      <ul className="grid grid-cols-2 gap-3 sm:grid-cols-4">
        {picks.map((c) => (
          <li key={c.slug}>
            <Link to={`/components/${c.slug}`} className="group block rounded-lg outline-none focus-visible:ring-2 focus-visible:ring-ring/50">
              <span className="block aspect-[8/5] overflow-hidden rounded-lg border bg-muted/40 transition-colors group-hover:border-primary/50">
                <img src={thumb(c.slug, 'light')} alt="" loading="lazy" width={448} height={280} className={cn('size-full object-cover dark:hidden', zoom(c))} />
                <img src={thumb(c.slug, 'dark')} alt="" loading="lazy" width={448} height={280} className={cn('hidden size-full object-cover dark:block', zoom(c))} />
              </span>
              <span className="mt-1.5 block truncate text-[13px] font-medium">{c.name}</span>
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ComponentsIndex() {
  const { q, setQ, term, shown } = useFilter(components);
  const [view, setView] = useView();
  const order = [...NEW_SLUGS];
  const fresh = components.filter((c) => c.isNew).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)).slice(0, 8);
  return (
    <div>
      <h1 className={h1}>Components <Badge variant="outline" className="ms-2 align-middle">{components.length}</Badge></h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">Each is a single file with a live example, sorted into {categories.length} groups. The folders in the repository follow the same names.</p>
      <FilterBar q={q} setQ={setQ} view={view} setView={setView} placeholder="Find a component" />
      {term ? (
        shown.length ? (
          <>
            <p className="mb-6 mt-2 text-[13px] tabular-nums text-muted-foreground" aria-live="polite">{shown.length} found</p>
            {categories.filter((k) => shown.some((c) => c.category === k)).map((k) => (
              <section key={k} className="mb-10">
                <h2 className="mb-3 text-sm font-semibold">{k} <span className="ms-1 text-xs font-normal tabular-nums text-muted-foreground">{shown.filter((c) => c.category === k).length}</span></h2>
                <Items list={shown.filter((c) => c.category === k)} view={view} />
              </section>
            ))}
          </>
        ) : <Nothing onClear={() => setQ('')} />
      ) : (
        <>
          <section className="mb-10 mt-3">
            <h2 className="mb-3 text-lg font-semibold tracking-tight">Newly added</h2>
            <Items list={fresh} view={view} />
          </section>
          {categories.map((k) => <GroupBand key={k} k={k} />)}
        </>
      )}
    </div>
  );
}

export function GroupPage({ slug }: { slug: string }) {
  const k = categories.find((c) => c.toLowerCase() === slug);
  if (!k) return <NotFound />;
  return <Group key={k} k={k} />;
}

function Group({ k }: { k: Category }) {
  const all = inGroup(k);
  const { q, setQ, term, shown } = useFilter(all);
  const [view, setView] = useView();
  return (
    <div>
      <Breadcrumb className="mb-4" items={[{ label: 'Components', href: '#/components' }, { label: k }]} />
      <h1 className={h1}>{k} <Badge variant="outline" className="ms-2 align-middle">{all.length}</Badge></h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">{GROUPS[k].about}</p>
      <FilterBar q={q} setQ={setQ} view={view} setView={setView} placeholder={`Find in ${k}`} />
      {term && <p className="mb-4 text-[13px] tabular-nums text-muted-foreground" aria-live="polite">{shown.length} of {all.length}</p>}
      <div className="mt-1">{shown.length ? <Items list={shown} view={view} /> : <Nothing onClear={() => setQ('')} />}</div>
      <PrevNext list={categories.map((c) => ({ slug: c.toLowerCase(), name: c }))} slug={k.toLowerCase()} base="/groups" />
    </div>
  );
}
