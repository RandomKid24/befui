# Token meter (`token-meter`)

> How much of a model context window is used: a bar that turns amber and red as it fills, token counts, an optional cost, and a split by prompt, files and reply.

Group: AI. See it work: https://befui.vercel.app/components/token-meter

## When to use it

- AI features. Others for this job: `eval-table`, `voice-wave`, `voice-thread`, `voice-shapes`, `voice-orb`.

## Add it

```bash
npx github:RandomKid24/befui add token-meter
```

```tsx
import { TokenMeter } from '@/components/ui/token-meter';
```

The file lands in `src/components/ui/token-meter.tsx`.

## Props

### TokenMeter
How much of a model's context window is used: a bar that turns amber past 70% and red past 90%, the counts, and an optional cost. Pass `segments` (prompt, files, reply) to split the bar by what the tokens are.

- `used` (required): `number`
- `limit` (required): `number`
- `cost`: `string`. Already formatted, e.g. "$0.04"
- `segments`: `{ label: string; tokens: number }[]`
- `className`: `string`

## Example

```tsx
import { TokenMeter } from '@/components/ui/token-meter';

export default function TokenMeterDemo() {
  return (
    <div className="grid w-full max-w-sm gap-6">
      <TokenMeter used={18_400} limit={200_000} cost="$0.04" />
      <TokenMeter used={152_000} limit={200_000} />
      <TokenMeter used={196_500} limit={200_000} />
      <TokenMeter used={88_000} limit={200_000} segments={[{ label: 'Prompt', tokens: 12_000 }, { label: 'Files', tokens: 61_000 }, { label: 'Reply', tokens: 15_000 }]} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-token-meter>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/token-meter.json
- Flutter: `BefTokenSegment`, `BefTokenMeter`, added with `npx github:RandomKid24/befui add token-meter --flutter`

Source: https://befui.vercel.app/r/token-meter.json (`files[0].content`).
