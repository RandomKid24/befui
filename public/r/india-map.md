# India map (`india-map`)

> India by state and union territory, with a 3D bar or pin standing on every state in your data. Zoom and pan it; click a name in the list to highlight a state.

Group: Charts. See it work: https://befui.vercel.app/#/components/india-map

## When to use it

- Shows: India drawn state by state, with a bar or pin standing on each state you have data for.
- Read it: A taller bar (or bigger pin) and a darker state mean a bigger number. Hover or click a state, or a row in the list, for its name and value.
- Use it for: Orders, customers or users by state, where the place matters more than the exact number.
- Skip it when: Comparing close values (use a bar list next to it), or anything finer than a state (districts, cities).

## Add it

```bash
npx github:RandomKid24/befui add india-map
```

```tsx
import { IndiaMap, indiaRegionNames } from '@/components/ui/india-map';
```

The file lands in `src/components/ui/india-map.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### IndiaMap
India by state and union territory, with a 3D bar or pin standing on every state in `data` (tall = bigger). States with data are tinted by value. Drag to pan, zoom with the + and - buttons, Ctrl/Cmd + scroll or a double click; click a state (or a row in the list) to highlight it. Color it with a text-* class. `onSelect` fires with the state name when you pick one.

- `data` (required): `IndiaMapDatum[]`
- `marker`: `'bar' | 'pin'`, default `'bar'`. What stands on each state: a 3D column or a pin
- `zoomable`: `boolean`, default `true`
- `legend`: `boolean`, default `true`. Clickable list of the states in `data` under the map
- `groups`: `Record<string, string[]>`. Merge states into named regions, e.g. `{ M1: ['Maharashtra', 'Goa'] }`. Use the region name as `id` in `data`; the merged states act as one: one tint, one outline, one marker, one click
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `onSelect`: `(id: string) => void`
- `className`: `string`
- `label`: `string`, default `'Map of India by state'`

## Types

```ts
interface IndiaMapDatum {
  /** State or union territory: "Maharashtra", "Tamil Nadu", "Delhi", "Jammu and Kashmir", "Andaman and Nicobar". */
  id: string;
  value: number;
  /** Shown in the tooltip and list instead of `id`. */
  label?: string;
}
```

## Functions

- `indiaRegionNames()`: Names accepted by `data[].id`.

## Example

```tsx
import { useState } from 'react';
import { IndiaMap } from '@/components/ui/india-map';
import { Segmented } from '@/components/ui/segmented';

const data = [
  { id: 'M1', label: 'M1 (Maharashtra + Goa)', value: 19280 },
  { id: 'South', value: 34210 },
  { id: 'Delhi', value: 11380 },
  { id: 'Gujarat', value: 8240 },
  { id: 'Uttar Pradesh', value: 7610 },
  { id: 'West Bengal', value: 4120 },
  { id: 'Rajasthan', value: 3560 },
  { id: 'Punjab', value: 2480 },
  { id: 'Assam', value: 1390 },
];

// Merge states into your own regions: the region name is what you use as `id` in the data.
const groups = {
  M1: ['Maharashtra', 'Goa'],
  South: ['Karnataka', 'Tamil Nadu', 'Kerala', 'Telangana', 'Andhra Pradesh'],
};

export default function IndiaMapDemo() {
  const [marker, setMarker] = useState<'bar' | 'pin'>('bar');
  return (
    <div className="grid w-full gap-4">
      <Segmented value={marker} onValueChange={setMarker} options={[{ value: 'bar', label: 'Bars' }, { value: 'pin', label: 'Pins' }]} className="justify-self-start" />
      <IndiaMap data={data} groups={groups} marker={marker} format={(n) => `${n.toLocaleString('en-IN')} orders`} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-india-map>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/india-map.json

Source: https://befui.vercel.app/r/india-map.json (`files[0].content`).
