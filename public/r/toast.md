# Toast (`toast`)

> Call toast.success() from anywhere. No provider needed.

Group: Feedback. See it work: https://befui.vercel.app/#/components/toast

## When to use it

- Tell the user (passes by). Others for this job: `alert` (inline), `banner` (whole page), `notification-center` (bell and list), `notification-preferences`, `cookie-consent`.

## Add it

```bash
npx github:RandomKid24/befui add toast
```

```tsx
import { Toaster, toast } from '@/components/ui/toast';
```

The file lands in `src/components/ui/toast.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Types

```ts
interface ToastOptions {
  /** A button on the toast, like Undo. Clicking it runs `onClick` and dismisses the toast. */
  action?: { label: string; onClick: () => void };
  /** Milliseconds before it goes away; 0 keeps it until dismissed. */
  duration?: number;
}
```

## Functions

- `toast.success(title: string, description?: string, options?: ToastOptions)`: Call from anywhere: `toast.success('Saved')`. Render <Toaster /> once near the app root.
- `toast.error(title: string, description?: string, options?: ToastOptions)`
- `toast.info(title: string, description?: string, options?: ToastOptions)`
- `toast.progress(title: string, description?: string)`

## Example

```tsx
import { Button } from '@/components/ui/button';
import { toast } from '@/components/ui/toast';

export default function ToastDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Button variant="outline" onClick={() => toast.success('Saved', 'Your changes are live.')}>Success</Button>
      <Button variant="outline" onClick={() => toast.error('Could not save', 'Check your connection.')}>Error</Button>
      <Button variant="outline" onClick={() => toast.info('Heads up')}>Info</Button>
      <Button
        variant="outline"
        onClick={() => {
          const t = toast.progress('Exporting report.pdf', '0%');
          let n = 0;
          const timer = setInterval(() => { n += 20; t.update(n, `${n}%`); if (n >= 100) { clearInterval(timer); t.success('Report ready', 'report.pdf'); } }, 500);
        }}
      >
        With progress
      </Button>
      <Button variant="outline" onClick={() => toast.success('Message deleted', undefined, { action: { label: 'Undo', onClick: () => toast.info('Restored') } })}>With undo</Button>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-toaster>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/toast.json
- Flutter: `BefToast`, added with `npx github:RandomKid24/befui add toast --flutter`

Source: https://befui.vercel.app/r/toast.json (`files[0].content`).
