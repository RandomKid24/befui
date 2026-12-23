# Heat calendar (`heat-calendar`)

> One month as a calendar grid, every day tinted by its value. Hover a day for its number; click to select.

Group: Charts. See it work: https://befui.vercel.app/#/components/heat-calendar

## When to use it

- Shows: One month as a calendar, each day tinted by its value.
- Read it: Darker days have more, empty grey days have no data. Hover or focus a day to read its number; click a day to select it.
- Use it for: Daily sales, tickets, attendance or commits for a single month.
- Skip it when: More than one month at a time. Use the year heatmap.

## Add it

```bash
npx github:RandomKid24/befui add heat-calendar
```

```tsx
import { HeatCalendar } from '@/components/ui/heat-calendar';
```

The file lands in `src/components/ui/heat-calendar.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### HeatCalendar
One month as a calendar grid, every day tinted by its value (darker is more). Hover a day for its number. Pass `values` as the amount for each day of the month, index 0 being the 1st; days with no value stay empty. Good for sales, attendance or tickets per day.

- `year` (required): `number`
- `month` (required): `number`
- `values` (required): `(number | undefined)[]`
- `format`: `(n: number) => string`, default `(n) => String(n)`
- `weekStartsOn`: `0 | 1`, default `1`
- `onSelect`: `(day: number) => void`
- `className`: `string`

## Example

```tsx
import { HeatCalendar } from '@/components/ui/heat-calendar';

/** October 2026, one number per day (leave a day out for no data). */
export default function HeatCalendarDemo() {
  const values = Array.from({ length: 31 }, (_, i) => (i % 7 === 5 || i % 7 === 6 ? undefined : Math.round(20 + 60 * Math.abs(Math.sin(i * 1.7)))));
  return <HeatCalendar year={2026} month={10} values={values} format={(n) => `${n} deals`} />;
}
```

## Without React

- HTML and htmx: `<bef-heat-calendar>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/heat-calendar.json

Source: https://befui.vercel.app/r/heat-calendar.json (`files[0].content`).
