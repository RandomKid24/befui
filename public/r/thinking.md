# Thinking (`thinking`)

> A shimmering "Thinking" status with bouncing dots, or a collapsible list of the steps the model is working through that settles into "Thought for 4s".

Group: AI. See it work: https://befui.vercel.app/#/components/thinking

## When to use it

- AI features. Others for this job: `tool-call`, `agent-trace`, `sources`, `citation-popover`, `attachment`.

## Add it

```bash
npx github:RandomKid24/befui add thinking
```

```tsx
import { Thinking } from '@/components/ui/thinking';
```

The file lands in `src/components/ui/thinking.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Thinking
"Thinking" status for a model that is working: a shimmering label with three bouncing dots. Give it `steps` and it becomes a collapsible list of what the model is doing, with a check on each finished step. Set `done` to settle it into "Thought for 4s".

- `label`: `string`, default `'Thinking'`
- `steps`: `ThinkingStep[]`
- `done`: `boolean`, default `false`
- `took`: `string`
- `className`: `string`

## Types

```ts
interface ThinkingStep { label: string; done?: boolean }
```

## Example

```tsx
import { Thinking } from '@/components/ui/thinking';

export default function ThinkingDemo() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <Thinking />
      <Thinking label="Searching the handbook" steps={[{ label: 'Read the question', done: true }, { label: 'Search leave policy', done: true }, { label: 'Compare with your balance' }]} />
      <Thinking done took="4s" steps={[{ label: 'Read the question', done: true }, { label: 'Wrote the answer', done: true }]} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-thinking>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/thinking.json
- Flutter: `BefThinkingStep`, `BefThinking`, added with `npx github:RandomKid24/befui add thinking --flutter`

Source: https://befui.vercel.app/r/thinking.json (`files[0].content`).
