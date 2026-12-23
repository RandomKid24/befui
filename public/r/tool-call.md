# Tool call (`tool-call`)

> A card for one tool or function call an AI made: name, running, done or failed, how long it took, and its input and output to expand.

Group: AI. See it work: https://befui.vercel.app/#/components/tool-call

## When to use it

- AI features. Others for this job: `agent-trace`, `sources`, `citation-popover`, `attachment`, `artifact-panel`.

## Add it

```bash
npx github:RandomKid24/befui add tool-call
```

```tsx
import { ToolCall } from '@/components/ui/tool-call';
```

The file lands in `src/components/ui/tool-call.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### ToolCall
A card for one tool or function call an AI made: name, status, how long it took, and the input and output you can expand. Pass `input` and `output` as strings (JSON, text) or nodes.

- `name` (required): `string`
- `status` (required): `'running' | 'done' | 'error'`
- `input`: `React.ReactNode`
- `output`: `React.ReactNode`
- `duration`: `string`
- `defaultOpen`: `boolean`, default `false`
- `className`: `string`

## Example

```tsx
import { ToolCall } from '@/components/ui/tool-call';

export default function ToolCallDemo() {
  return (
    <div className="grid w-full max-w-lg gap-2">
      <ToolCall name="get_leave_balance" status="done" duration="0.4s" defaultOpen input={'{\n  "employee": "aarav.mehta",\n  "type": "casual"\n}'} output={'{\n  "balance": 7,\n  "carry_forward": 12\n}'} />
      <ToolCall name="search_policies" status="running" input={'{ "query": "encashment" }'} />
      <ToolCall name="send_email" status="error" duration="1.2s" input={'{ "to": "hr@acme.co" }'} output="SMTP 550: mailbox unavailable" />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-tool-call>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/tool-call.json
- Flutter: `BefToolCall`, added with `npx github:RandomKid24/befui add tool-call --flutter`

Source: https://befui.vercel.app/r/tool-call.json (`files[0].content`).
