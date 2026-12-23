# Split pane (`split-pane`)

> Two resizable panels with a draggable divider. Keyboard resizable. Horizontal or vertical.

Group: Layout. See it work: https://befui.vercel.app/#/components/split-pane

## When to use it

- Frame and navigation. Others for this job: `resizable-panels`, `app-shell`, `sidebar`, `sidebar-workspace`, `sidebar-split`.

## Add it

```bash
npx github:RandomKid24/befui add split-pane
```

```tsx
import { SplitPane } from '@/components/ui/split-pane';
```

The file lands in `src/components/ui/split-pane.tsx`.

## Props

### SplitPane
Two panels with a draggable divider. Drag it, or focus it and use the arrow keys (Home and End jump to the limits). Sizes are percentages of the container. Give the container a height, e.g. `className="h-80"`.

- `children` (required): `[React.ReactNode, React.ReactNode]`
- `direction`: `'horizontal' | 'vertical'`, default `'horizontal'`. horizontal = side by side, vertical = stacked
- `defaultSize`: `number`, default `40`. First panel size in percent
- `min`: `number`, default `15`
- `max`: `number`, default `85`
- `className`: `string`

## Example

```tsx
import { Badge } from '@/components/ui/badge';
import { SplitPane } from '@/components/ui/split-pane';

const files = ['invoice-template.tsx', 'payroll-run.tsx', 'leave-policy.md', 'org-chart.json', 'holidays-2026.csv'];

export default function SplitPaneDemo() {
  return (
    <SplitPane className="h-72 w-full max-w-2xl" defaultSize={34} min={20} max={70}>
      {[
        <ul key="a" className="p-2">
          {files.map((f, i) => <li key={f} className={`rounded-md px-2.5 py-1.5 text-[13px] ${i === 1 ? 'bg-accent font-medium' : 'text-muted-foreground'}`}>{f}</li>)}
        </ul>,
        <div key="b" className="grid gap-3 p-5 text-[13px]">
          <div className="flex items-center gap-2"><h3 className="text-sm font-semibold">payroll-run.tsx</h3><Badge variant="success" dot>Saved</Badge></div>
          <p className="text-muted-foreground">Drag the divider, or focus it and use the arrow keys. Shift moves in bigger steps; Home and End jump to the limits.</p>
          <pre className="rounded-lg bg-muted p-3 font-mono text-xs">{'export function runPayroll(month: string) {\n  return employees.map(pay);\n}'}</pre>
        </div>,
      ]}
    </SplitPane>
  );
}
```

## Without React

- HTML and htmx: `<bef-split-pane>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/split-pane.json

Source: https://befui.vercel.app/r/split-pane.json (`files[0].content`).
