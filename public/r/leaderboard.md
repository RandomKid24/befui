# Leaderboard (`leaderboard`)

> Ranked people or teams with avatars, score bars, gold, silver and bronze badges and place changes. Sorted for you; bars fill in on scroll.

Group: Tables. See it work: https://befui.vercel.app/#/components/leaderboard

## When to use it

- Reports to read or print. Others for this job: `report-view` (from data to a full report), `invoice`, `income-statement`, `balance-sheet`, `sales-report`.

## Add it

```bash
npx github:RandomKid24/befui add leaderboard
```

```tsx
import { Leaderboard } from '@/components/ui/leaderboard';
```

The file lands in `src/components/ui/leaderboard.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [charts](https://befui.vercel.app/r/charts.md), [icons](https://befui.vercel.app/r/icons.md), [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### Leaderboard
Ranked list of people or teams with a bar behind each score (top sellers, most active members, quiz scores). Sorted for you. Bars fill in on scroll; the top three get gold, silver and bronze rank badges.

- `items` (required): `LeaderboardItem[]`
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `limit`: `number`
- `className`: `string`

## Types

```ts
interface LeaderboardItem {
  name: string;
  value: number;
  /** Place change since the last period: positive moved up, negative moved down. */
  delta?: number;
  subtitle?: string;
  src?: string;
}
```

## Example

```tsx
import { Leaderboard } from '@/components/ui/leaderboard';

export default function LeaderboardDemo() {
  return (
    <Leaderboard
      className="w-[30rem] max-w-full"
      format={(n) => `₹${(n / 100000).toFixed(1)}L`}
      items={[
        { name: 'Rohan Das', subtitle: 'Enterprise', value: 2450000, delta: 2 },
        { name: 'Diya Rao', subtitle: 'Mid-market', value: 3120000, delta: -1 },
        { name: 'Isha Nair', subtitle: 'Enterprise', value: 2980000, delta: 1 },
        { name: 'Kabir Shah', subtitle: 'SMB', value: 1620000, delta: 0 },
        { name: 'Ananya Kulkarni', subtitle: 'SMB', value: 1240000, delta: -2 },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-leaderboard>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/leaderboard.json
- Flutter: `BefLeaderboardItem`, `BefLeaderboard`, added with `npx github:RandomKid24/befui add leaderboard --flutter`

Source: https://befui.vercel.app/r/leaderboard.json (`files[0].content`).
