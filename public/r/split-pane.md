# Split pane (`split-pane`)

> Two resizable panels with a draggable divider. Keyboard resizable. Horizontal or vertical.

Group: Layout. See it work: https://befui.vercel.app/components/split-pane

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
import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { FileIcon } from '@/components/ui/icons';
import { SplitPane } from '@/components/ui/split-pane';

const files: Record<string, string> = {
  'payroll-run.tsx': "import { employees } from './people';\nimport { tax } from './tax';\n\nexport function runPayroll(month: string) {\n  return employees.map((person) => {\n    const gross = person.salary / 12;\n    const off = tax(gross, month);\n    return { person, net: gross - off };\n  });\n}",
  'tax.ts': "// what goes to the tax office each month\nexport function tax(gross: number, month: string) {\n  const year = gross * 12;\n  if (year <= 1200000) return 0;\n  return ((year - 1200000) * 0.15) / 12;\n}",
  'leave-policy.md': '# Leave\n\n24 days a year, 12 of them can move to the next one.\nAsk two weeks ahead for more than three days.\nSick leave needs a note after the second day.',
  'org-chart.json': '{\n  "name": "Meera Iyer",\n  "leads": [\n    { "name": "Aarav Mehta", "team": "Engineering" },\n    { "name": "Diya Rao", "team": "Design" }\n  ]\n}',
  'holidays-2027.csv': 'day,name\n2027-01-26,Republic Day\n2027-03-22,Holi\n2027-08-15,Independence Day\n2027-10-02,Gandhi Jayanti\n2027-10-29,Diwali',
};

/** Drag the line between the two, or focus it and use the arrow keys. */
export default function SplitPaneDemo() {
  const [file, setFile] = React.useState('payroll-run.tsx');
  return (
    <SplitPane className="h-80 w-full" defaultSize={30} min={20} max={60}>
      {[
        <ul key="files" className="grid grid-cols-1 gap-0.5 p-2">
          {Object.keys(files).map((f) => <li key={f}><button type="button" aria-current={f === file || undefined} onClick={() => setFile(f)} className="flex w-full items-center gap-2 rounded-md px-2.5 py-1.5 text-start text-[13px] text-muted-foreground outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-accent aria-[current]:font-medium aria-[current]:text-accent-foreground"><FileIcon className="size-3.5 shrink-0" /><span className="truncate">{f}</span></button></li>)}
        </ul>,
        <div key="file" className="flex h-full flex-col">
          <div className="flex items-center gap-2 border-b px-4 py-2.5"><h3 className="text-[13px] font-semibold">{file}</h3><Badge variant="success" dot className="ms-auto">Saved</Badge></div>
          <pre tabIndex={0} className="flex-1 overflow-auto bg-muted/40 p-4 font-mono text-xs leading-relaxed outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring">{files[file]}</pre>
        </div>,
      ]}
    </SplitPane>
  );
}
```

## Without React

- HTML and htmx: `<bef-split-pane>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/split-pane.json

Source: https://befui.vercel.app/r/split-pane.json (`files[0].content`).
