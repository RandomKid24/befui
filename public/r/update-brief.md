# Update brief (`update-brief`)

> What is new, in one small card: a date, a picture, a few short lines and a button. For an ERP or any app, on a page or in a dialog.

Group: Display. See it work: https://befui.vercel.app/components/update-brief

## Add it

```bash
npx github:RandomKid24/befui add update-brief
```

```tsx
import { UpdateBrief } from '@/components/ui/update-brief';
```

The file lands in `src/components/ui/update-brief.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md).

## Props

### UpdateBrief
What is new, in one small card: a date, a picture and a few short lines. Put it on a page or inside a Dialog. For the full history use Changelog.

- `title`: `string`, default `"What's new"`
- `date` (required): `string`. Shown as you write it: "Sunday 10 January"
- `media`: `React.ReactNode`. A picture of the biggest change
- `todo`: `React.ReactNode`. The one thing people have to do themselves, if there is one
- `items` (required): `UpdateItem[]`. Three to five. The rest belongs in a changelog
- `onDone`: `() => void`. Shows the button. Close the dialog here, and remember that they saw it
- `doneLabel`: `string`, default `'Got it'`
- `className`: `string`

## Types

```ts
interface UpdateItem {
  /** The thing by the name people use for it. */
  title: string;
  /** One sentence: what they can do now. */
  text: string;
  href?: string;
}
```

## Example

```tsx
import * as React from 'react';
import { Button } from '@/components/ui/button';
import { UpdateBrief } from '@/components/ui/update-brief';

/** The new thing itself, small: tax that is already there. */
const Invoice = () => (
  <dl className="grid grid-cols-[1fr_auto] gap-y-2 rounded-lg bg-primary/10 p-5 text-[15px] tabular-nums">
    <dt>Teak planks, 40</dt><dd className="text-end">₹74,000</dd>
    <dt className="font-medium text-primary">Tax, filled in for you</dt><dd className="text-end font-medium text-primary">₹13,320</dd>
    <dt className="border-t border-primary/30 pt-2 font-semibold">Total</dt><dd className="border-t border-primary/30 pt-2 text-end font-semibold">₹87,320</dd>
  </dl>
);

export default function UpdateBriefDemo() {
  const [open, setOpen] = React.useState(true);
  if (!open) return <Button variant="outline" onClick={() => setOpen(true)}>What's new</Button>;
  return (
    <UpdateBrief
      date="Sunday 10 January"
      media={<Invoice />}
      items={[
        { title: 'Invoices', text: 'Tax fills in by itself. You can still change it.' },
        { title: 'Stock transfers', text: 'See what is on the way to your store.' },
        { title: 'Payslips', text: 'Download yours from your profile.' },
      ]}
      todo={<span><strong className="font-semibold">Before Sunday:</strong> finish your open stock counts.</span>}
      onDone={() => setOpen(false)}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-update-brief>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/update-brief.json

Source: https://befui.vercel.app/r/update-brief.json (`files[0].content`).
