# Outcome bar (`outcome-bar`)

> One thick rounded bar split green and red in proportion (won vs lost), a pale piece for what is still open, a big conversion number above and the counts under each part.

Group: Charts. See it work: https://befui.vercel.app/#/components/outcome-bar

## When to use it

- Shows: One bar split into parts in proportion, such as won and lost, with a pale part for what is still open.
- Read it: The big number is the first part (won) out of the counted parts (won plus lost); the open part is not counted. Wider means more. Each count sits under its own part.
- Use it for: Win rate, pass and fail, approved and rejected, with a count of what is still pending.
- Skip it when: More than about four parts, or values that are not parts of one whole. Use a bar or pie chart.

## Add it

```bash
npx github:RandomKid24/befui add outcome-bar
```

```tsx
import { OutcomeBar } from '@/components/ui/outcome-bar';
```

The file lands in `src/components/ui/outcome-bar.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### OutcomeBar
One thick rounded bar split in proportion (won and lost). `ghost` adds a pale piece for what is still open and is not counted in the headline. The headline is the first segment's share of the counted segments (4 won, 17 lost = 19%) unless you pass your own. Every part keeps a minimum width, so a tiny value is still a real chunk, and its count sits under it. The bar fills the card width and the text never gets cut.

- `segments` (required): `OutcomeSegment[]`
- `ghost`: `{ label: string; value: number }`
- `headline`: `React.ReactNode`
- `headlineLabel`: `string`
- `className`: `string`

## Types

```ts
interface OutcomeSegment {
  label: string;
  value: number;
  /** Any text color class, e.g. 'text-success'. Defaults: first green, second red, then primary and warning. */
  color?: string;
}
```

## Example

```tsx
import { OutcomeBar } from '@/components/ui/outcome-bar';

/** 4 won, 17 lost, 51 still open: the headline is won out of closed (19%). */
export default function OutcomeBarDemo() {
  return (
    <OutcomeBar
      className="w-[26rem] max-w-full"
      headlineLabel="conversion"
      segments={[{ label: 'Won', value: 4 }, { label: 'Lost', value: 17 }]}
      ghost={{ label: 'Open', value: 51 }}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-outcome-bar>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/outcome-bar.json

Source: https://befui.vercel.app/r/outcome-bar.json (`files[0].content`).
