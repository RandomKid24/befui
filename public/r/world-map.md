# World map (`world-map`)

> Countries on a flat map or a draggable globe, with a 3D bar or pin standing on every country in your data. Zoom, pan and spin it; click a name in the list to highlight a country.

Group: Charts. See it work: https://befui.vercel.app/#/components/world-map

## When to use it

- Shows: The world as a flat map or a globe, with a bar standing on each country you have data for.
- Read it: A taller bar and a darker country mean a bigger number. Hover a country for its name and value. On the globe, drag or use the arrow keys to turn it.
- Use it for: Visitors, orders or customers by country, where the place matters more than the exact number.
- Skip it when: Comparing close values (use a bar list next to it), or regions smaller than a country.

## Add it

```bash
npx github:RandomKid24/befui add world-map
```

```tsx
import { WorldMap, worldCountryNames } from '@/components/ui/world-map';
```

The file lands in `src/components/ui/world-map.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### WorldMap
Countries on a flat map or a spinning globe, with a 3D bar or pin standing on every country in `data` (tall = bigger). Countries with data are tinted by value. Drag to pan the map or turn the globe (arrow keys work too), zoom with the + and - buttons, Ctrl/Cmd + scroll or a double click, hover for a readout. Color it with a text-* class. `onSelect` fires with the country name when you click one that has data.

- `data` (required): `WorldMapDatum[]`
- `projection`: `'flat' | 'globe'`, default `'flat'`
- `marker`: `'bar' | 'pin'`, default `'bar'`. What stands on each country: a 3D column or a pin
- `zoomable`: `boolean`, default `true`. Zoom buttons, Ctrl/Cmd + scroll, double click, and panning when zoomed in
- `legend`: `boolean`, default `true`. Clickable list of the countries in `data` under the map. Click one to highlight it (and turn the globe or pan the map to it)
- `spin`: `boolean`, default `true`. Globe turns by itself until you touch it
- `format`: `(n: number) => string`, default `(n) => n.toLocaleString('en-IN')`
- `onSelect`: `(id: string) => void`
- `className`: `string`
- `label`: `string`, default `'World map'`

## Types

```ts
interface WorldMapDatum {
  /** Country name as in Natural Earth: "India", "United States of America", "Germany". */
  id: string;
  value: number;
  /** Shown in the tooltip instead of `id`. */
  label?: string;
}
```

## Functions

- `worldCountryNames()`: Names accepted by `data[].id`.

## Example

```tsx
import { useState } from 'react';
import { Segmented } from '@/components/ui/segmented';
import { WorldMap } from '@/components/ui/world-map';

const data = [
  { id: 'India', value: 1240 },
  { id: 'United States of America', value: 980 },
  { id: 'Brazil', value: 410 },
  { id: 'Germany', value: 360 },
  { id: 'United Kingdom', value: 330 },
  { id: 'Nigeria', value: 190 },
  { id: 'Australia', value: 170 },
  { id: 'Japan', value: 260 },
  { id: 'Canada', value: 220 },
  { id: 'South Africa', value: 120 },
  { id: 'Indonesia', value: 150 },
];

export default function WorldMapDemo() {
  const [view, setView] = useState<'flat' | 'globe'>('flat');
  const [marker, setMarker] = useState<'bar' | 'pin'>('bar');
  return (
    <div className="grid w-full gap-4">
      <div className="flex flex-wrap gap-2">
        <Segmented value={view} onValueChange={setView} options={[{ value: 'flat', label: 'Map' }, { value: 'globe', label: 'Globe' }]} />
        <Segmented value={marker} onValueChange={setMarker} options={[{ value: 'bar', label: 'Bars' }, { value: 'pin', label: 'Pins' }]} />
      </div>
      <WorldMap data={data} projection={view} marker={marker} format={(n) => `${n.toLocaleString('en-IN')} users`} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-world-map>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/world-map.json

Source: https://befui.vercel.app/r/world-map.json (`files[0].content`).
