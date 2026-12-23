import * as React from 'react';
import { SearchIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { Link } from '@/site/shell/router';
import { CodeBlock } from '@/site/docs/code';
import { htmlSlugs } from '@/site/docs/platform-lists';
import { components } from '@/registry';
import { h1, h2 } from './parts';

const START = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/RandomKid24/befui@main/cdn/befui.css">
<script type="module" src="https://cdn.jsdelivr.net/gh/RandomKid24/befui@main/cdn/befui.js"></script>

<bef-button variant="soft">Hello</bef-button>`;

const RULES: [string, string][] = [
  ['Props are attributes', 'variant="soft", default-value="x". A bare attribute is true.'],
  ['JSON with a colon', ':value="40", :items=\'[...]\'. A tag inside a JSON string becomes content.'],
  ['Slots', 'slot="action" on a child passes it as that prop.'],
  ['Events', 'emit="value-change" fires bef:value-change. Controlled values update themselves.'],
  ['Dates', '~selected="now", ~to="2026-12-31", ~at="now-14m".'],
  ['Functions in script', 'el.props = { columns, onSubmit } from a <script type="module">.'],
];

/** The /html page: how the <bef-*> build works. Each component has its own HTML page. */
export function HtmlPage() {
  const [q, setQ] = React.useState('');
  const term = q.trim().toLowerCase();
  const shown = components.filter((c) => htmlSlugs.includes(c.slug) && `${c.name} ${c.slug} ${c.keywords.join(' ')}`.toLowerCase().includes(term));
  return (
    <article>
      <h1 className={h1}>Use from HTML and htmx</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Every component is also a custom element, <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">&lt;bef-button&gt;</code>, <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">&lt;bef-dialog&gt;</code>, <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">&lt;bef-data-table&gt;</code>.
        One stylesheet and one script, no React in your app. It works with htmx, Django, Rails, PHP and static pages. Components load on demand, so a page with a button and a dialog downloads about 120 KB gzipped.
      </p>
      <div className="max-w-3xl">
      <h2 className={h2}>Quick start</h2>
      <CodeBlock html title="index.html" code={START} />
      <h2 className={h2}>How props map</h2>
      <dl className="divide-y border-y text-sm">
        {RULES.map(([title, text]) => <div key={title} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[10rem_1fr]"><dt className="font-medium">{title}</dt><dd className="text-muted-foreground">{text}</dd></div>)}
      </dl>
      <p className="mt-8 text-sm text-muted-foreground">
        Every component has its own page with the live tags, the HTML and the CSS it uses. The examples there are generated from the React ones, so they render the same markup.
      </p>
      </div>
      <section aria-label="All HTML components" className="mt-14">
        <h2 className={h2}>{htmlSlugs.length} components</h2>
        <Input leftIcon={<SearchIcon />} placeholder="Find a tag" aria-label="Find a tag" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-sm" />
        <ul className="mt-4 columns-2 gap-x-8 sm:columns-3 xl:columns-4">
          {shown.map((c) => <li key={c.slug} className="break-inside-avoid"><Link to={`/html/${c.slug}`} title={`<bef-${c.slug}>`} className="block truncate rounded py-1.5 text-sm outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/50">{c.name}</Link></li>)}
        </ul>
        {!shown.length && <p className="mt-4 text-sm text-muted-foreground">No component by that name.</p>}
      </section>
    </article>
  );
}
