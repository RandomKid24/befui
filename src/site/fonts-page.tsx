import { CopyButton } from '@/components/ui/copy-button';

const LINK = '<link href="https://fonts.googleapis.com/css2?family=Onest:wght@400..800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />';
const CSS = `@theme {
  --font-sans: 'Onest', ui-sans-serif, system-ui, sans-serif;
  --font-mono: 'JetBrains Mono', ui-monospace, monospace;
}`;

const scale = [
  ['11', 'Uppercase labels, tracked', 'text-[11px] uppercase tracking-wider'],
  ['12', 'Captions, helper text', 'text-xs'],
  ['13', 'Dense UI: tables, menus', 'text-[13px]'],
  ['14', 'Default body and inputs', 'text-sm'],
  ['16', 'Lead text', 'text-base'],
  ['20', 'Card and section titles', 'text-xl'],
  ['30', 'Page titles', 'text-3xl'],
  ['36+', 'Hero headlines, tight tracking', 'text-4xl'],
] as const;

const uses = [
  ['Onest', 'font-sans', 'Everything people read: body, headings, buttons, labels, table cells, prices and stats. Weights 400 body, 500 labels and buttons, 600 titles. Add tabular-nums for numbers in columns.'],
  ['JetBrains Mono', 'font-mono', 'Code, keys, IDs, file paths, CLI commands, kbd. Weights 400 and 500. Never body copy or headings.'],
] as const;

function Code({ children }: { children: string }) {
  return (
    <div className="relative mt-3 rounded-lg border bg-muted/50">
      <CopyButton value={children} aria-label="Copy" className="absolute right-2 top-2" />
      <pre className="overflow-x-auto p-4 pr-12 font-mono text-[13px] leading-relaxed">{children}</pre>
    </div>
  );
}

export function FontsPage() {
  return (
    <article className="max-w-3xl">
      <h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Fonts</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">befui uses two families and nothing else. Use them as they are and your screens match every component.</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {uses.map(([name, cls, text]) => (
          <section key={name} className="rounded-xl border bg-card p-5">
            <p className={`${cls} text-4xl font-semibold tracking-tight`}>Aa 0123</p>
            <h2 className="mt-4 text-lg font-semibold">{name} <code className="ml-1 rounded bg-muted px-1.5 py-0.5 font-mono text-xs font-normal">{cls}</code></h2>
            <p className="mt-1.5 text-sm text-muted-foreground">{text}</p>
          </section>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">Which one where</h2>
      <ul className="mt-3 list-disc space-y-1.5 pl-5 text-sm text-muted-foreground">
        <li>Default is <code className="font-mono text-foreground">font-sans</code>. You only write <code className="font-mono text-foreground">font-mono</code> for code, keys and IDs.</li>
        <li>Use the tokens (<code className="font-mono text-foreground">font-sans</code>, <code className="font-mono text-foreground">var(--font-sans)</code>), never a literal family name, so a theme can change it in one place.</li>
        <li>Do not add a third family. Hierarchy comes from size and weight, not from another typeface.</li>
        <li>Headlines use <code className="font-mono text-foreground">tracking-tight</code>. Small uppercase labels use wide tracking.</li>
      </ul>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">Size scale</h2>
      <p className="mt-1.5 text-sm text-muted-foreground">Follows Tailwind. Pick from this list; do not invent in-between sizes.</p>
      <div className="mt-4 divide-y rounded-xl border bg-card">
        {scale.map(([px, use, cls]) => (
          <div key={px} className="flex items-baseline gap-4 px-4 py-3">
            <span className="w-10 shrink-0 font-mono text-xs text-muted-foreground">{px}</span>
            <span className={`min-w-0 flex-1 truncate font-medium ${cls}`}>The quick brown fox</span>
            <span className="hidden text-xs text-muted-foreground sm:block">{use}</span>
          </div>
        ))}
      </div>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">Numbers</h2>
      <p className="mt-1.5 text-sm text-muted-foreground">Keep Onest and add <code className="font-mono text-foreground">tabular-nums</code> so digits line up in tables, stats and prices. It is already on <code className="font-mono text-foreground">table</code>, <code className="font-mono text-foreground">output</code>, <code className="font-mono text-foreground">time</code> and <code className="font-mono text-foreground">kbd</code>.</p>
      <div className="mt-3 rounded-xl border bg-card p-4 text-right text-lg font-medium tabular-nums">
        <div>1,111.00</div><div>9,008.50</div><div>   42.00</div>
      </div>

      <h2 className="mt-12 text-xl font-semibold tracking-tight">Install</h2>
      <p className="mt-1.5 text-sm text-muted-foreground">The theme CSS from <code className="font-mono text-foreground">init</code> names the fonts but does not download them. Load both once in your <code className="font-mono text-foreground">&lt;head&gt;</code>:</p>
      <Code>{LINK}</Code>
      <p className="mt-4 text-sm text-muted-foreground">Then point the tokens at them (already in the CSS <code className="font-mono text-foreground">init</code> writes):</p>
      <Code>{CSS}</Code>
      <p className="mt-4 text-sm text-muted-foreground">Plain HTML components get the same families from the CDN stylesheet. Flutter widgets use bundled Inter instead, set by the befui theme.</p>
    </article>
  );
}
