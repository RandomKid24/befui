# Terminal (`terminal`)

> Dark terminal window with prompt lines and output. Optional typing animation.

Group: Display. See it work: https://befui.vercel.app/#/components/terminal

## When to use it

- Group content. Others for this job: `markdown`, `kbd`, `brand-icons`, `qr-code` (drawn in the page, no service), `card`.

## Add it

```bash
npx github:RandomKid24/befui add terminal
```

```tsx
import { Terminal } from '@/components/ui/terminal';
```

The file lands in `src/components/ui/terminal.tsx`.

## Props

### Terminal
Terminal window. A plain string is a command (shown after a `$`); use `{ text, kind }` for output, success, error or muted lines. With `animate`, lines appear one after another and the command text types out. Always dark, in both themes.

- `lines` (required): `TerminalLine[]`
- `title`: `string`, default `'bash'`
- `animate`: `boolean`, default `false`
- `speed`: `number`, default `28`. Milliseconds per typed character
- `className`: `string`

## Types

```ts
type TerminalLine = string | { text: string; kind?: 'input' | 'output' | 'success' | 'error' | 'muted' };
```

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Terminal } from '@/components/ui/terminal';

export default function TerminalDemo() {
  const [run, setRun] = React.useState(0);
  return (
    <div className="grid w-full max-w-xl justify-items-center gap-3">
      <Terminal
        key={run}
        animate
        title="~/projects/hrms"
        lines={[
          'npx github:RandomKid24/befui init',
          { text: 'Wrote src/index.css and src/lib/utils.ts', kind: 'muted' },
          'npx github:RandomKid24/befui add data-table kanban',
          { text: 'Installed 2 components and 1 dependency', kind: 'output' },
          { text: 'Done in 2.1s', kind: 'success' },
        ]}
      />
      <Button size="xs" variant="outline" onClick={() => setRun(run + 1)}>Replay</Button>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-terminal>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/terminal.json

Source: https://befui.vercel.app/r/terminal.json (`files[0].content`).
