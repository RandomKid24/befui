# Autocomplete (`autocomplete`)

> Text input that suggests as you type, from a fixed list or an async search (address, place). Keyboard friendly.

Group: Inputs. See it work: https://befui.vercel.app/#/components/autocomplete

## When to use it

- Pick a value (suggests as you type). Others for this job: `radio-group`, `segmented` (2 to 5 views), `chip`, `checkbox`, `switch`.

## Add it

```bash
npx github:RandomKid24/befui add autocomplete
```

```tsx
import { Autocomplete } from '@/components/ui/autocomplete';
```

The file lands in `src/components/ui/autocomplete.tsx`. It comes with: [input](https://befui.vercel.app/r/input.md).

## Props

### Autocomplete
Text input that suggests as you type. Pass `options` to filter a fixed list, or `onSearch` (returns a promise of strings) to ask a server, which is how an address or place field works: fetch from your geocoding API and return the labels. Arrow keys and Enter pick; typing free text still works. `onSearch` is debounced.

- `value` (required): `string`
- `onValueChange` (required): `(v: string) => void`
- `options`: `string[]`
- `onSearch`: `(query: string) => Promise<string[]>`
- `placeholder`: `string`
- `debounce`: `number`, default `250`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Autocomplete } from '@/components/ui/autocomplete';

const places = ['Bandra, Mumbai', 'Bangalore, Karnataka', 'Banjara Hills, Hyderabad', 'Baner, Pune', 'Bhopal, Madhya Pradesh', 'Connaught Place, Delhi', 'Koramangala, Bangalore', 'Salt Lake, Kolkata'];

/** `onSearch` stands in for your geocoding API: it returns a promise of labels. Pass `options` instead for a fixed list. */
export default function AutocompleteDemo() {
  const [v, setV] = React.useState('');
  return <Autocomplete className="w-80" value={v} onValueChange={setV} placeholder="Search a place" onSearch={(q) => new Promise((r) => setTimeout(() => r(places.filter((p) => p.toLowerCase().includes(q.toLowerCase()))), 300))} />;
}
```

## Without React

- HTML and htmx: `<bef-autocomplete>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/autocomplete.json

Source: https://befui.vercel.app/r/autocomplete.json (`files[0].content`).
