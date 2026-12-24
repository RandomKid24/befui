import * as React from 'react';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { SearchIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { GROUPS, NEW_SLUGS, categories, components, type Category, type Entry } from '@/registry';
import { ComponentsNav } from '@/site/shell/layout';
import { ComponentCard, NotFound, h1 } from './parts';

const Grid = ({ list }: { list: readonly Entry[] }) => <ul className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-3 xl:grid-cols-4">{list.map((c) => <li key={c.slug}><ComponentCard c={c} /></li>)}</ul>;

const order = [...NEW_SLUGS];
const fresh = components.filter((c) => c.isNew).sort((a, b) => order.indexOf(a.slug) - order.indexOf(b.slug)).slice(0, 4);

/** Every component, or every one of a group. Nothing is left out or one click further: what you see is what there is. */
function Catalogue({ k }: { k?: Category }) {
  const from = k ? components.filter((c) => c.category === k) : components;
  const [q, setQ] = React.useState('');
  const term = React.useDeferredValue(q.trim().toLowerCase()); // typing stays instant, the list catches up a beat later
  const rank = (c: Entry) => (c.name.toLowerCase().startsWith(term) ? 0 : c.name.toLowerCase().includes(term) ? 1 : 2); // the name counts before the description
  const shown = term ? from.filter((c) => `${c.name} ${c.description} ${c.keywords.join(' ')}`.toLowerCase().includes(term)).sort((a, b) => rank(a) - rank(b)) : from;
  const title = k ?? 'Components', placeholder = k ? `Find in ${k}` : 'Find a component, like date or invoice';
  const section = (name: string, list: readonly Entry[], about?: string) => list.length > 0 && (
    <section key={name} className="mt-12 first:mt-6" aria-label={name}>
      <h2 className="text-xl font-semibold tracking-tight">{name}</h2>
      {about && <p className="mt-1 text-sm text-muted-foreground">{about}</p>}
      <div className="mt-4"><Grid list={list} /></div>
    </section>
  );
  return (
    <div>
      <h1 className={h1}>{title}</h1>
      <p className="mt-2 text-muted-foreground">{k ? GROUPS[k].about : `All ${components.length}. Open one to try it and copy it into your project.`}</p>
      <ComponentsNav path={k ? `/groups/${k.toLowerCase()}` : '/components'} row />
      <div className="sticky top-14 z-10 -mx-1 mt-3 bg-background px-1 py-3">
        <Input leftIcon={<SearchIcon />} placeholder={placeholder} aria-label={placeholder} value={q} onChange={(e) => setQ(e.target.value)} className="h-11 text-base sm:max-w-xl" />
      </div>
      <p className="sr-only" aria-live="polite">{term && `${shown.length} found`}</p>
      {!shown.length ? (
        <EmptyState className="mt-6" icon={<SearchIcon />} title={`Nothing called "${q.trim()}"`} description="Try a shorter or a different word." action={<Button variant="outline" size="sm" onClick={() => setQ('')}>Clear the search</Button>} />
      ) : k || term ? <div className="mt-3"><Grid list={shown} /></div> : (
        <div>
          {section('New', fresh.map((c) => ({ ...c, isNew: false })))}
          {categories.map((c) => section(c, shown.filter((x) => x.category === c), GROUPS[c].about))}
        </div>
      )}
    </div>
  );
}

export const ComponentsIndex = () => <Catalogue />;

export function GroupPage({ slug }: { slug: string }) {
  const k = categories.find((c) => c.toLowerCase() === slug);
  return k ? <Catalogue key={k} k={k} /> : <NotFound />;
}
