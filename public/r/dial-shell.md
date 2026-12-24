# Dial shell (`dial-shell`)

> An app frame whose menu is one big wheel, cut off by the edge of the screen. It turns until the page you picked stands in the blue window: press a name, drag the wheel or use the arrow keys. A line on the rim shows how much is behind each name, and rows can follow the curve. On a phone it comes up from the bottom.

Group: Layout. See it work: https://befui.vercel.app/components/dial-shell

## When to use it

- App frame: sidebar, top bar and page (the menu is a big wheel). Others for this job: `block:order-wheel` (a finished screen on it), `flood-shell` (the page is the progress bar), `block:goal-flood` (a finished screen on it), `block:admin-shell` (plain), `block:top-nav-layout` (plain, no sidebar).

## Add it

```bash
npx github:RandomKid24/befui add dial-shell
```

```tsx
import { DialShell, besideDial } from '@/components/ui/dial-shell';
```

The file lands in `src/components/ui/dial-shell.tsx`.

## Props

### DialShell
The menu is one big wheel, cut off by the edge of the frame. It turns until the page you picked stands in the blue window: press a name, drag the wheel, or use the arrow keys. On a narrow screen the wheel comes up from the bottom. Three to nine items with short names. Place rows with `besideDial` and they follow its curve.

- `brand` (required): `React.ReactNode`
- `items` (required): `readonly DialItem[]`
- `value` (required): `string`
- `onChange` (required): `(id: string) => void`
- `actions`: `React.ReactNode`
- `label`: `string`, default `'Menu'`
- `children` (required): `React.ReactNode`
- `className`: `string`

## Types

```ts
interface DialItem { id: string; label: string; /** Stands behind the label, and sets how long the line on the rim is. */ count?: number }
```

## Functions

- `besideDial(dy: number)`: How far something must stand in to follow the wheel, in rem. `dy` is its distance from the middle of the page, up or down.

## Example

```tsx
import * as React from 'react';
import { besideDial, DialShell } from '@/components/ui/dial-shell';

const days = [
  { id: 'mon', label: 'Monday', jobs: ['Fix the lift', 'Paint room 12', 'Order linen'] }, { id: 'tue', label: 'Tuesday', jobs: ['Check the boiler', 'Meet the baker'] },
  { id: 'wed', label: 'Wednesday', jobs: ['Garden day', 'New menu', 'Staff photo', 'Pay bills'] }, { id: 'thu', label: 'Thursday', jobs: ['Clean the pool'] },
  { id: 'fri', label: 'Friday', jobs: ['Wedding set-up', 'Flowers', 'Extra beds', 'Sound check', 'Late dinner'] }, { id: 'sat', label: 'Saturday', jobs: ['Wedding', 'Breakfast for 60'] },
];

export default function DialShellDemo() {
  const [day, setDay] = React.useState('wed'), jobs = days.find((d) => d.id === day)!.jobs;
  return (
    <DialShell className="h-[36rem] w-full rounded-[2rem]" label="Days" brand={<span className="text-lg font-semibold tracking-tight">Harbour Inn</span>}
      items={days.map((d) => ({ id: d.id, label: d.label, count: d.jobs.length }))} value={day} onChange={setDay}>
      <ul key={day} className="flex min-h-full flex-col justify-center px-4 @3xl/dial:pe-8 @3xl/dial:ps-0">
        {jobs.map((j, i) => <li key={j} className="flex h-16 items-center @3xl/dial:ms-(--in)" style={{ '--in': `${besideDial((i - (jobs.length - 1) / 2) * 4) + 1.25}rem` } as React.CSSProperties}><span className="flex h-13 w-full items-center rounded-full bg-secondary px-6 text-sm font-medium">{j}</span></li>)}
      </ul>
    </DialShell>
  );
}
```

Source: https://befui.vercel.app/r/dial-shell.json (`files[0].content`).
