# Feature flag table (`feature-flag-table`)

> Flags with a switch, key, environments and a rollout slider (percent of users) that dims while off. Searchable, controlled.

Group: Tables. See it work: https://befui.vercel.app/#/components/feature-flag-table

## When to use it

- Developer settings. Others for this job: `webhook-log`, `kv-editor`, `api-key-manager`.

## Add it

```bash
npx github:RandomKid24/befui add feature-flag-table
```

```tsx
import { FeatureFlagTable } from '@/components/ui/feature-flag-table';
```

The file lands in `src/components/ui/feature-flag-table.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md), [switch](https://befui.vercel.app/r/switch.md).

## Props

### FeatureFlagTable
The flags page of a product: each row has a switch, the flag key, where it is on, and a rollout slider (0 to 100 percent of users) that is dimmed while the flag is off. Controlled: pass `flags` and `onChange` gets the whole updated list.

- `flags` (required): `FeatureFlag[]`
- `onChange` (required): `(flags: FeatureFlag[]) => void`
- `className`: `string`

## Types

```ts
interface FeatureFlag {
  key: string;
  name: string;
  description?: string;
  enabled: boolean;
  /** Percent of users who get it while it is on. */
  rollout: number;
  /** Where it runs, such as `Production`. */
  environments?: string[];
  owner?: string;
}
```

## Example

```tsx
import * as React from 'react';
import { FeatureFlagTable, type FeatureFlag } from '@/components/ui/feature-flag-table';

export default function FeatureFlagTableDemo() {
  const [flags, setFlags] = React.useState<FeatureFlag[]>([
    { key: 'new-checkout', name: 'New checkout', description: 'One-page checkout', enabled: true, rollout: 25, environments: ['Production', 'Staging'], owner: 'Payments' },
    { key: 'ai-search', name: 'AI search', description: 'Semantic results', enabled: true, rollout: 100, environments: ['Staging'], owner: 'Search' },
    { key: 'dark-mode', name: 'Dark mode', enabled: false, rollout: 0, environments: ['Production'], owner: 'Design' },
    { key: 'bulk-export', name: 'Bulk export', description: 'CSV of everything', enabled: true, rollout: 50, environments: ['Production'], owner: 'Data' },
  ]);
  return <FeatureFlagTable className="w-[44rem] max-w-full" flags={flags} onChange={setFlags} />;
}
```

## Without React

- HTML and htmx: `<bef-feature-flag-table>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/feature-flag-table.json

Source: https://befui.vercel.app/r/feature-flag-table.json (`files[0].content`).
