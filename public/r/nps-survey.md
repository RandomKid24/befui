# NPS survey (`nps-survey`)

> The 0 to 10 recommend question with a follow-up that changes for detractors, passives and promoters. Arrow keys move the score.

Group: Feedback. See it work: https://befui.vercel.app/#/components/nps-survey

## When to use it

- Whole forms. Others for this job: `stepper`, `schema-form` (from a description), `form-wizard` (in steps), `login-pass` (sign-in screen).

## Add it

```bash
npx github:RandomKid24/befui add nps-survey
```

```tsx
import { NpsSurvey } from '@/components/ui/nps-survey';
```

The file lands in `src/components/ui/nps-survey.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### NpsSurvey
The 0 to 10 "how likely are you to recommend us" question. Picking a score opens a follow-up whose wording depends on the group (0-6 detractor, 7-8 passive, 9-10 promoter); Submit gives the score, group and comment once.

- `question`: `string`, default `'How likely are you to recommend us to a friend or colleague?'`
- `followUps`: `Record<NpsAnswer['segment'], string>`, default `{ detractor: 'What went wrong, and what should we fix first?', passive: 'What...`
- `onSubmit`: `(a: NpsAnswer) => void`
- `className`: `string`

## Types

```ts
interface NpsAnswer { score: number; segment: 'detractor' | 'passive' | 'promoter'; comment: string }
```

## Example

```tsx
import { NpsSurvey } from '@/components/ui/nps-survey';

export default function NpsSurveyDemo() {
  return <NpsSurvey className="w-[34rem] max-w-full" onSubmit={() => {}} />;
}
```

## Without React

- HTML and htmx: `<bef-nps-survey>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/nps-survey.json

Source: https://befui.vercel.app/r/nps-survey.json (`files[0].content`).
