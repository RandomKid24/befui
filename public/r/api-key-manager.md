# API key manager (`api-key-manager`)

> List, create and revoke API keys. A new key shows once with Show and Copy; stored keys show only their start. Revoke asks first.

Group: Inputs. See it work: https://befui.vercel.app/#/components/api-key-manager

## When to use it

- Developer settings. Others for this job: `feature-flag-table`, `webhook-log`, `kv-editor`.

## Add it

```bash
npx github:RandomKid24/befui add api-key-manager
```

```tsx
import { ApiKeyManager } from '@/components/ui/api-key-manager';
```

The file lands in `src/components/ui/api-key-manager.tsx`. It comes with: [badge](https://befui.vercel.app/r/badge.md), [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md).

## Props

### ApiKeyManager
List, create and revoke API keys. A key that has just been made (it has a `secret`) shows once with Show and Copy, with a note that it will not be shown again; stored keys show only their start and dots. Revoking asks first. You do the real work in the callbacks.

- `keys` (required): `ApiKey[]`
- `onCreate`: `(name: string) => void`. Called with the name. Make the key on your server, then add it to `keys` with its `secret` so it shows once
- `onRevoke`: `(id: string) => void`
- `className`: `string`

## Types

```ts
interface ApiKey {
  id: string;
  name: string;
  /** The full secret. Only keep it in memory right after creating the key; for stored keys pass just `prefix`. */
  secret?: string;
  /** Visible start of the key, such as `sk_live_4f2a`. */
  prefix: string;
  created: string;
  lastUsed?: string;
  revoked?: boolean;
}
```

## Example

```tsx
import * as React from 'react';
import { ApiKeyManager, type ApiKey } from '@/components/ui/api-key-manager';

export default function ApiKeyManagerDemo() {
  const [keys, setKeys] = React.useState<ApiKey[]>([
    { id: '1', name: 'Production server', prefix: 'sk_live_4f2a', created: '12 Aug', lastUsed: '2 min ago' },
    { id: '2', name: 'CI pipeline', prefix: 'sk_live_9c1d', created: '3 Sep', lastUsed: '4 days ago' },
    { id: '3', name: 'Old staging', prefix: 'sk_test_77be', created: '2 Jan', revoked: true },
  ]);
  return (
    <ApiKeyManager
      className="w-[40rem] max-w-full"
      keys={keys}
      onCreate={(name) => setKeys((k) => [{ id: String(k.length + 1), name, prefix: 'sk_live_', secret: 'sk_live_b83f19a7c2e44d0f91ab', created: 'Today' }, ...k])}
      onRevoke={(id) => setKeys((k) => k.map((x) => (x.id === id ? { ...x, revoked: true, secret: undefined } : x)))}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-api-key-manager>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/api-key-manager.json

Source: https://befui.vercel.app/r/api-key-manager.json (`files[0].content`).
