# Smart home tiles (`smart-home-tiles`)

> Devices filtered by room, each with a switch and an optional level slider. Offline devices are locked.

Group: Display. See it work: https://befui.vercel.app/#/components/smart-home-tiles

## When to use it

- Homes and property. Others for this job: `return-calculator`, `desk-kit` (small pieces for dashboards).

## Add it

```bash
npx github:RandomKid24/befui add smart-home-tiles
```

```tsx
import { SmartHomeTiles } from '@/components/ui/smart-home-tiles';
```

The file lands in `src/components/ui/smart-home-tiles.tsx`. It comes with: [slider](https://befui.vercel.app/r/slider.md), [stretch-nav](https://befui.vercel.app/r/stretch-nav.md), [switch](https://befui.vercel.app/r/switch.md).

## Props

### SmartHomeTiles
Devices by room, each with a switch and, where it has one, a level you can set.

- `devices` (required): `HomeDevice[]`
- `onChange` (required): `(device: HomeDevice) => void`
- `className`: `string`

## Types

```ts
interface HomeDevice {
  id: string;
  name: string;
  room: string;
  on: boolean;
  /** A dial for brightness, temperature, speed. Leave out for plain on or off. */
  level?: { value: number; min: number; max: number; step?: number; unit: string; label: string };
  /** Not reachable: controls are locked. */
  offline?: boolean;
}
```

## Example

```tsx
import * as React from 'react';
import { SmartHomeTiles, type HomeDevice } from '@/components/ui/smart-home-tiles';

// Demo data
const start: HomeDevice[] = [
  { id: 'l', name: 'Ceiling lights', room: 'Kitchen', on: true, level: { value: 80, min: 5, max: 100, unit: '%', label: 'brightness' } },
  { id: 'f', name: 'Fridge', room: 'Kitchen', on: true, level: { value: 3, min: 1, max: 8, unit: '°C', label: 'temperature' } },
  { id: 'a', name: 'Air conditioner', room: 'Bedroom', on: false, level: { value: 24, min: 16, max: 30, unit: '°C', label: 'temperature' } },
  { id: 'd', name: 'Door camera', room: 'Entrance', on: true },
  { id: 'p', name: 'Garden pump', room: 'Entrance', on: false, offline: true },
];

export default function SmartHomeTilesDemo() {
  const [devices, setDevices] = React.useState(start);
  return <SmartHomeTiles devices={devices} onChange={(next) => setDevices((all) => all.map((d) => (d.id === next.id ? next : d)))} />;
}
```

## Without React

- HTML and htmx: `<bef-smart-home-tiles>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/smart-home-tiles.json

Source: https://befui.vercel.app/r/smart-home-tiles.json (`files[0].content`).
