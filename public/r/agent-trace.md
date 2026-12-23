# Agent trace (`agent-trace`)

> An AI agent run as a tree of model calls, tool calls and lookups, each with a bar on a shared time scale. Click a step for its input and output.

Group: AI. See it work: https://befui.vercel.app/#/components/agent-trace

## When to use it

- AI features. Others for this job: `sources`, `citation-popover`, `attachment`, `artifact-panel`, `message-feedback`.

## Add it

```bash
npx github:RandomKid24/befui add agent-trace
```

```tsx
import { AgentTrace } from '@/components/ui/agent-trace';
```

The file lands in `src/components/ui/agent-trace.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### AgentTrace
The run of an AI agent as a tree: each model call, tool call and lookup is a row with a bar on a shared time scale, so you can see what ran when and which step was slow. Click a row to see its input and output. Nested rows are steps the parent started.

- `spans` (required): `TraceSpan[]`
- `className`: `string`

## Types

```ts
interface TraceSpan {
  id: string;
  name: string;
  kind: TraceKind;
  status: 'running' | 'done' | 'error';
  /** Milliseconds from the start of the whole run. */
  start: number;
  /** How long it took in milliseconds. */
  duration: number;
  tokens?: number;
  input?: React.ReactNode;
  output?: React.ReactNode;
  /** Spans started by this one. */
  children?: TraceSpan[];
}

type TraceKind = 'llm' | 'tool' | 'retrieval' | 'agent';
```

## Example

```tsx
import { AgentTrace } from '@/components/ui/agent-trace';

export default function AgentTraceDemo() {
  return (
    <AgentTrace
      className="w-[48rem] max-w-full"
      spans={[
        { id: 'run', name: 'support_agent', kind: 'agent', status: 'done', start: 0, duration: 5200, children: [
          { id: 'plan', name: 'claude-sonnet · plan', kind: 'llm', status: 'done', start: 0, duration: 1100, tokens: 1820, input: 'Customer: "Where is my order 4471?"', output: 'Plan: look up the order, then the courier status.' },
          { id: 'order', name: 'get_order', kind: 'tool', status: 'done', start: 1100, duration: 380, input: '{ "id": 4471 }', output: '{ "status": "shipped", "carrier": "Delhivery", "awb": "DL88213" }' },
          { id: 'kb', name: 'search_help_center', kind: 'retrieval', status: 'done', start: 1500, duration: 640, input: 'delivery delays', output: '3 articles' },
          { id: 'track', name: 'track_shipment', kind: 'tool', status: 'error', start: 1500, duration: 2300, input: '{ "awb": "DL88213" }', output: 'Error: courier API timed out after 2s' },
          { id: 'reply', name: 'claude-sonnet · reply', kind: 'llm', status: 'done', start: 3900, duration: 1300, tokens: 2310, output: 'Your order shipped with Delhivery (AWB DL88213). Live tracking is down right now, so I will email you once it is out for delivery.' },
        ] },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-agent-trace>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/agent-trace.json

Source: https://befui.vercel.app/r/agent-trace.json (`files[0].content`).
