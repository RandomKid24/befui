# Loader (`loader`)

> Six loading animations (ring, dots, bars, pulse, orbit, dual), an indeterminate or determinate bar loader, and a loading overlay.

Group: Feedback. See it work: https://befui.vercel.app/#/components/loader

## When to use it

- Loading, empty, failed. Others for this job: `spinner`, `empty-state`, `error-state`, `pull-to-refresh`, `skeleton`.

## Add it

```bash
npx github:RandomKid24/befui add loader
```

```tsx
import { Loader, BarLoader, LoadingOverlay } from '@/components/ui/loader';
```

The file lands in `src/components/ui/loader.tsx`.

## Props

### Loader
Loading indicator in six styles. Color follows the text color: `<Loader variant="dots" className="text-primary" />`. Uses the loader-* animations from index.css.

- `variant`: `'ring' | 'dots' | 'bars' | 'pulse' | 'orbit' | 'dual'`, default `'ring'`
- `size`: `'sm' | 'md' | 'lg'`, default `'md'`
- `label`: `string`, default `'Loading'`
- `className`: `string`

### BarLoader
Thin indeterminate bar for page or section loading. Pass `value` (0 to 100) to make it determinate.

- `value`: `number`
- `className`: `string`

### LoadingOverlay
Dims its children and puts a loader and label on top while `loading` is true.

- `loading` (required): `boolean`
- `label`: `string`
- `variant`: `'ring' | 'dots' | 'bars' | 'pulse' | 'orbit' | 'dual'`, default `'ring'`
- `className`: `string`
- `children` (required): `React.ReactNode`

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarLoader, Loader, LoadingOverlay, type LoaderVariant } from '@/components/ui/loader';
import { Skeleton } from '@/components/ui/skeleton';

const variants: LoaderVariant[] = ['ring', 'dots', 'bars', 'pulse', 'orbit', 'dual'];

export default function LoaderDemo() {
  const [loading, setLoading] = React.useState(true);
  return (
    <div className="grid w-full max-w-lg gap-6">
      <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
        {variants.map((v) => (
          <div key={v} className="grid justify-items-center gap-2 rounded-lg border py-4">
            <Loader variant={v} />
            <span className="text-[11px] text-muted-foreground">{v}</span>
          </div>
        ))}
      </div>
      <div className="grid gap-3">
        <BarLoader />
        <BarLoader value={64} />
      </div>
      <Button size="sm" variant="outline" className="justify-self-start" onClick={() => setLoading((l) => !l)}>{loading ? 'Stop loading' : 'Reload report'}</Button>
      <LoadingOverlay loading={loading} label="Fetching report" variant="orbit">
        <Card>
          <CardHeader>
            <CardTitle>Monthly revenue</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2">
            <Skeleton className="h-6 w-1/3" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
          </CardContent>
        </Card>
      </LoadingOverlay>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-loader>`, `<bef-bar-loader>`, `<bef-loading-overlay>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/loader.json
- Flutter: `BefLoader`, `BefBarLoader`, `BefLoadingOverlay`, added with `npx github:RandomKid24/befui add loader --flutter`

Source: https://befui.vercel.app/r/loader.json (`files[0].content`).
