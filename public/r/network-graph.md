# Network graph (`network-graph`)

> Dots joined by lines for services, people or links. Settled layout (no jitter); hover lights up neighbours, click selects.

Group: Charts. See it work: https://befui.vercel.app/#/components/network-graph

## When to use it

- Shows: Dots for things and lines for the links between them.
- Read it: A bigger dot has more links. Dots drawn close together are tightly connected. Hover a dot to light up what it touches.
- Use it for: Service dependencies, who talks to whom, related topics.
- Skip it when: More than about 60 nodes or dense links, which become a hairball. Use a chord or sankey chart instead.

## Add it

```bash
npx github:RandomKid24/befui add network-graph
```

```tsx
import { NetworkGraph } from '@/components/ui/network-graph';
```

The file lands in `src/components/ui/network-graph.tsx`. It comes with: [charts](https://befui.vercel.app/r/charts.md).

## Props

### NetworkGraph
Dots joined by lines: people and who they talk to, services and what they call. Positions are worked out once, so it never jitters. Hover a node to light up its neighbours; click one to select it (`onSelect`).

- `nodes` (required): `GraphNode[]`
- `links` (required): `GraphLink[]`
- `groups`: `{ name: string; color?: string }[]`
- `onSelect`: `(id: string) => void`
- `className`: `string`

## Types

```ts
interface GraphNode {
  id: string;
  label?: string;
  /** Index into `groups`. */
  group?: number;
  /** Bigger value, bigger dot. Defaults to the number of links. */
  value?: number;
}

interface GraphLink { source: string; target: string; weight?: number }
```

## Example

```tsx
import { NetworkGraph } from '@/components/ui/network-graph';

const nodes = [
  { id: 'api', label: 'API gateway', group: 0 }, { id: 'auth', label: 'Auth', group: 0 }, { id: 'users', label: 'Users', group: 1 }, { id: 'billing', label: 'Billing', group: 1 },
  { id: 'orders', label: 'Orders', group: 1 }, { id: 'search', label: 'Search', group: 1 }, { id: 'pg', label: 'Postgres', group: 2 }, { id: 'redis', label: 'Redis', group: 2 },
  { id: 'queue', label: 'Queue', group: 2 }, { id: 'mail', label: 'Mailer', group: 3 }, { id: 'pay', label: 'Payments', group: 3 },
];
const links = [
  ['api', 'auth'], ['api', 'users'], ['api', 'orders'], ['api', 'search'], ['api', 'billing'], ['auth', 'redis'], ['users', 'pg'], ['orders', 'pg'], ['orders', 'queue'],
  ['billing', 'pg'], ['billing', 'pay'], ['queue', 'mail'], ['search', 'redis'], ['orders', 'pay'],
].map(([source, target]) => ({ source: source!, target: target! }));

export default function NetworkGraphDemo() {
  return <NetworkGraph className="w-[42rem] max-w-full" nodes={nodes} links={links} groups={[{ name: 'Edge' }, { name: 'Services' }, { name: 'Stores' }, { name: 'External' }]} />;
}
```

## Without React

- HTML and htmx: `<bef-network-graph>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/network-graph.json

Source: https://befui.vercel.app/r/network-graph.json (`files[0].content`).
