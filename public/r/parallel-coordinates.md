# Parallel coordinates (`parallel-coordinates`)

> One vertical axis per measure and one line per item crossing each at its value. Compare many measures at once; hover to isolate a line.

Group: Charts. See it work: https://befui.vercel.app/#/components/parallel-coordinates

## When to use it

- Shows: One vertical axis for each measure, and one line per item that crosses every axis at its value.
- Read it: Lines that run side by side are alike on those measures; lines that cross between two axes are opposites there. Hover a line to isolate it and read its exact values.
- Use it for: Comparing items on four to eight measures at once: products, cars, candidates, regions.
- Skip it when: Fewer than three measures (use a scatter) or more than about 30 lines (they turn to noise).

## Add it

```bash
npx github:RandomKid24/befui add parallel-coordinates
```

```tsx
import { ParallelCoordinates } from '@/components/ui/parallel-coordinates';
```

The file lands in `src/components/ui/parallel-coordinates.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### ParallelCoordinates
One vertical axis per measure and one line per item, crossing every axis at its value. Lines that run together are alike; lines that cross are opposites. Hover a line (or its legend entry) to pull it out from the rest.

- `axes` (required): `ParallelAxis[]`
- `rows` (required): `ParallelRow[]`
- `groups`: `{ name: string; color?: string }[]`
- `className`: `string`

## Types

```ts
interface ParallelAxis {
  key: string;
  label: string;
  /** Defaults to the smallest and largest value in the data. */
  min?: number;
  max?: number;
  format?: (n: number) => string;
}

interface ParallelRow {
  name: string;
  values: Record<string, number>;
  /** Index into `groups`. */
  group?: number;
}
```

## Example

```tsx
import { ParallelCoordinates } from '@/components/ui/parallel-coordinates';

const cars = [
  ['Sedan A', 28, 210, 6.1, 14.2, 0], ['Sedan B', 31, 190, 7.4, 13.1, 0], ['Hatch C', 38, 160, 9.8, 11.4, 0], ['Hatch D', 36, 170, 9.1, 11.9, 0],
  ['SUV E', 22, 230, 8.2, 21.5, 1], ['SUV F', 24, 215, 8.9, 19.8, 1], ['SUV G', 20, 250, 7.1, 26.0, 1],
  ['EV H', 0, 260, 4.6, 38.0, 2], ['EV I', 0, 220, 6.2, 31.5, 2], ['EV J', 0, 190, 7.8, 24.9, 2],
] as const;

export default function ParallelCoordinatesDemo() {
  return (
    <ParallelCoordinates
      className="w-[42rem] max-w-full"
      axes={[
        { key: 'mpg', label: 'Mileage', format: (n) => `${n} km/l` },
        { key: 'top', label: 'Top speed', format: (n) => `${n} km/h` },
        { key: 'acc', label: '0-100 s', format: (n) => `${n}s` },
        { key: 'price', label: 'Price', format: (n) => `₹${n}L` },
      ]}
      groups={[{ name: 'Petrol' }, { name: 'Diesel SUV' }, { name: 'Electric' }]}
      rows={cars.map(([name, mpg, top, acc, price, group]) => ({ name, group, values: { mpg, top, acc, price } }))}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-parallel-coordinates>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/parallel-coordinates.json

Source: https://befui.vercel.app/r/parallel-coordinates.json (`files[0].content`).
