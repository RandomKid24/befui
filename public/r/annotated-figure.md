# Annotated figure (`annotated-figure`)

> A drawing or photo with its parts named. Labels stand beside it, joined by thin lines, and never overlap; pick one to select the part. In a narrow space they become numbered pins and a list.

Group: Display. See it work: https://befui.vercel.app/#/components/annotated-figure

## When to use it

- Things with a place (name the parts of a drawing or photo). Others for this job: `india-map`, `world-map`, `network-graph` (services or people joined by lines), `floating-stage` (a scene that fills the screen, with panels over it), `seat-map` (rows, aisles and price zones).

## Add it

```bash
npx github:RandomKid24/befui add annotated-figure
```

```tsx
import { AnnotatedFigure, spread } from '@/components/ui/annotated-figure';
```

The file lands in `src/components/ui/annotated-figure.tsx`.

## Props

### AnnotatedFigure
A drawing or photo with its parts named: labels stand in columns beside it, joined by thin lines, and never overlap. Labels are buttons, so the figure doubles as navigation. In a narrow space the lines go away: numbered pins on the figure, the same numbers in a list below.

- `children` (required): `React.ReactNode`. An `<svg>`, `<img>` or anything that fills its box
- `width` (required): `number`. The figure's own size: the units `x` and `y` are given in
- `height` (required): `number`
- `points` (required): `FigurePoint[]`
- `value`: `string`
- `onValueChange`: `(id: string) => void`
- `label` (required): `string`
- `column`: `number`, default `176`. Width of a label column in px
- `className`: `string`

## Types

```ts
interface FigurePoint {
  id: string;
  /** Where the part is on the figure, in the figure's own units. */
  x: number;
  y: number;
  label: string;
  /** Second line, such as a reading. */
  note?: React.ReactNode;
  tone?: 'default' | 'success' | 'warning' | 'destructive';
  /** The word behind the colour, such as "Too hot". Shown with the label, so colour is never the only sign. */
  state?: string;
  /** Which side the label sits on. Defaults to the nearer edge. */
  side?: 'left' | 'right';
}
```

## Functions

- `spread(ys: number[], gap: number, height: number): number[]`: Slides labels apart until none overlap, keeping their order and staying inside `height`. Returns the centre of each.

## Example

```tsx
import * as React from 'react';
import { AnnotatedFigure, type FigurePoint } from '@/components/ui/annotated-figure';

const PARTS: FigurePoint[] = [
  { id: 'tank', x: 92, y: 66, label: 'Water tank', note: '1.8 litres left' },
  { id: 'boiler', x: 168, y: 110, label: 'Boiler', state: 'Too hot', note: '138 °C', tone: 'destructive' },
  { id: 'pump', x: 92, y: 168, label: 'Pump', note: '9.1 bar', tone: 'success', state: 'Normal' },
  { id: 'group', x: 250, y: 128, label: 'Group head', note: '92 °C', tone: 'success', state: 'Normal' },
  { id: 'wand', x: 322, y: 152, label: 'Steam wand', state: 'Clean soon', note: '41 uses', tone: 'warning' },
  { id: 'tray', x: 262, y: 220, label: 'Drip tray', note: 'Emptied 08:10' },
];

export default function AnnotatedFigureDemo() {
  const [part, setPart] = React.useState('boiler');
  return (
    <AnnotatedFigure label="Coffee machine 2" width={380} height={250} points={PARTS} value={part} onValueChange={setPart} className="max-w-3xl">
      <svg viewBox="0 0 380 250" fill="none" stroke="currentColor" strokeWidth={1.5} strokeLinejoin="round" className="text-foreground/70" aria-hidden>
        <path d="M44 34h252v56h-34v112H44z" className="fill-muted" />
        <path d="M44 202h290v14H34v-14zM52 216v14M318 216v14" />
        <rect x="58" y="46" width="68" height="92" rx="4" className="fill-background" />
        <path d="M58 74h68" strokeDasharray="4 3" />
        <rect x="142" y="72" width="54" height="78" rx="27" className="fill-background" />
        <path d="M152 88h34M152 100h34M152 112h34M152 124h34" />
        <rect x="70" y="154" width="46" height="30" rx="3" className="fill-background" /><circle cx="92" cy="169" r="8" />
        <path d="M116 169h53v-19M196 96h34M92 138v16" />
        <path d="M224 84h54v26l-10 12h-34l-10-12zM236 122v12h30v-12M266 128h26" className="fill-background" />
        <path d="M296 62h26v66l8 34" />
        <path d="M212 202v-6h100v6M236 196v-30h30v30M266 172h10v14h-10" />
      </svg>
    </AnnotatedFigure>
  );
}
```

## Without React

- HTML and htmx: `<bef-annotated-figure>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/annotated-figure.json
- Flutter: `BefFigurePoint`, `BefAnnotatedFigure`, added with `npx github:RandomKid24/befui add annotated-figure --flutter`

Source: https://befui.vercel.app/r/annotated-figure.json (`files[0].content`).
