# Update progress (`update-progress`)

> App updater card: app and target version, large monospace percent, status line, segmented bar and a fetch, apply, reopen step row, with a Hide button.

Group: Feedback. See it work: https://befui.vercel.app/#/components/update-progress

## When to use it

- Tell the user. Others for this job: `toast` (passes by), `alert` (inline), `banner` (whole page), `notification-center` (bell and list), `notification-preferences`.

## Add it

```bash
npx github:RandomKid24/befui add update-progress
```

```tsx
import { UpdateProgress } from '@/components/ui/update-progress';
```

The file lands in `src/components/ui/update-progress.tsx`.

## Props

### UpdateProgress
Updater card: app name and target version, a large monospace percent, a status line, a segmented bar, and a step row (fetch, apply, reopen) where finished steps are filled and the current one is outlined. You drive it with `step` and `value`. Pass `onHide` to show the Hide button under the card.

- `name` (required): `string`
- `version` (required): `string`
- `steps`: `string[]`, default `['fetch', 'apply', 'reopen']`
- `step` (required): `number`. Index of the current step
- `value` (required): `number`. Progress of the current step, 0 to 100
- `message`: `string`
- `onHide`: `() => void`
- `className`: `string`

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { UpdateProgress } from '@/components/ui/update-progress';

const steps = ['fetch', 'apply', 'reopen'];
const messages = ['Connecting to GitHub', 'Downloading release', 'Installing files', 'Restarting the app'];

export default function UpdateProgressDemo() {
  const [tick, setTick] = React.useState(0); // 0 to 300: 100 per step
  const [shown, setShown] = React.useState(true);
  React.useEffect(() => {
    if (!shown || tick >= 299) return;
    const t = setTimeout(() => setTick((n) => n + 1), 60);
    return () => clearTimeout(t);
  }, [tick, shown]);
  const step = Math.floor(tick / 100);
  const value = tick % 100;
  if (!shown) return <Button variant="outline" onClick={() => { setTick(0); setShown(true); }}>Show update</Button>;
  return <UpdateProgress name="Serop" version="v2.15.1" steps={steps} step={step} value={value} message={value < 4 && step === 0 ? messages[0] : messages[step + 1 > 3 ? 3 : step + 1]} onHide={() => setShown(false)} />;
}
```

## Without React

- HTML and htmx: `<bef-update-progress>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/update-progress.json

Source: https://befui.vercel.app/r/update-progress.json (`files[0].content`).
