# Prompt suggestions (`prompt-suggestions`)

> Starter prompts for an empty chat, as two-line cards or compact chips. Selecting one fills the prompt box.

Group: AI. See it work: https://befui.vercel.app/#/components/prompt-suggestions

## When to use it

- AI features. Others for this job: `streaming-text`, `thinking`, `tool-call`, `agent-trace`, `sources`.

## Add it

```bash
npx github:RandomKid24/befui add prompt-suggestions
```

```tsx
import { PromptSuggestions } from '@/components/ui/prompt-suggestions';
```

The file lands in `src/components/ui/prompt-suggestions.tsx`.

## Props

### PromptSuggestions
Starter prompts under an empty chat. `layout="grid"` shows two-line cards (label and hint); `layout="chips"` shows compact pills that wrap. Selecting one calls `onSelect`, usually to fill the PromptInput.

- `items` (required): `Suggestion[]`
- `onSelect` (required): `(s: Suggestion) => void`
- `layout`: `'grid' | 'chips'`, default `'grid'`
- `className`: `string`

## Types

```ts
interface Suggestion { id: string; label: string; hint?: string; icon?: React.ReactNode }
```

## Example

```tsx
import * as React from 'react';
import { CalendarIcon, FileTextIcon, SparkleIcon, UsersIcon } from '@/components/ui/icons';
import { PromptSuggestions, type Suggestion } from '@/components/ui/prompt-suggestions';

const items: Suggestion[] = [
  { id: '1', label: 'Summarise this week', hint: 'Attendance, leave and approvals', icon: <CalendarIcon /> },
  { id: '2', label: 'Draft an offer letter', hint: 'From a role and a salary', icon: <FileTextIcon /> },
  { id: '3', label: 'Who is out tomorrow?', hint: 'Across all teams', icon: <UsersIcon /> },
  { id: '4', label: 'Explain this payslip', hint: 'Line by line, in plain words', icon: <SparkleIcon /> },
];

export default function PromptSuggestionsDemo() {
  const [picked, setPicked] = React.useState<string>();
  return (
    <div className="grid w-full max-w-xl gap-5">
      <PromptSuggestions items={items} onSelect={(s) => setPicked(s.label)} />
      <PromptSuggestions layout="chips" items={items.map(({ icon: _i, ...s }) => s)} onSelect={(s) => setPicked(s.label)} />
      <p className="text-xs text-muted-foreground">{picked ? `Picked: ${picked}` : 'Pick one.'}</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-prompt-suggestions>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/prompt-suggestions.json
- Flutter: `BefSuggestion`, `BefPromptSuggestions`, added with `npx github:RandomKid24/befui add prompt-suggestions --flutter`

Source: https://befui.vercel.app/r/prompt-suggestions.json (`files[0].content`).
