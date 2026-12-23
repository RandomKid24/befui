# Word cloud (`word-cloud`)

> Words sized by how often they appear, biggest in the middle. Words grow in; hover to focus one, or make them clickable filters.

Group: Charts. See it work: https://befui.vercel.app/#/components/word-cloud

## When to use it

- Shows: The words used most, sized by how often they appear.
- Read it: A bigger word was used more. Position does not matter except that the biggest words sit near the middle. Hover a word for its count.
- Use it for: Survey answers, support topics, search terms: a quick feel for what people talk about.
- Skip it when: Precise comparison (use a lollipop or bar chart) and long phrases. It also hides context, so do not use it for decisions alone.

## Add it

```bash
npx github:RandomKid24/befui add word-cloud
```

```tsx
import { WordCloud } from '@/components/ui/word-cloud';
```

The file lands in `src/components/ui/word-cloud.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### WordCloud
Word cloud: words sized by how often they appear (survey answers, support topics, search terms). Biggest words sit in the middle. Words fade and grow in biggest first on scroll; hover one to see its count and dim the rest. Pass `onSelect` to make words clickable filters.

- `words` (required): `{ text: string; value: number; color?: string }[]`
- `height`: `number`, default `300`
- `onSelect`: `(word: string) => void`
- `className`: `string`

## Example

```tsx
import { WordCloud } from '@/components/ui/word-cloud';

export default function WordCloudDemo() {
  const w = (text: string, value: number) => ({ text, value });
  return (
    <WordCloud
      className="w-[36rem] max-w-full"
      words={[w('pricing', 98), w('login', 84), w('export', 61), w('invoice', 57), w('slow', 52), w('mobile', 48), w('refund', 40), w('API', 38), w('dark mode', 33), w('SSO', 30), w('billing', 28), w('search', 24), w('import', 22), w('webhook', 19), w('GST', 17), w('crash', 15), w('reports', 14), w('onboarding', 12), w('widgets', 10), w('timezone', 9)]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-word-cloud>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/word-cloud.json

Source: https://befui.vercel.app/r/word-cloud.json (`files[0].content`).
