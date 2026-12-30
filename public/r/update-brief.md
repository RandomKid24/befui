# Update brief (`update-brief`)

> Release notes for people who work in an ERP or another business system: what to do before the update, by when and who, then every screen as it is now and as it will be, per department.

Group: Display. See it work: https://befui.vercel.app/components/update-brief

## Add it

```bash
npx github:RandomKid24/befui add update-brief
```

```tsx
import { UpdateBrief } from '@/components/ui/update-brief';
```

The file lands in `src/components/ui/update-brief.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [changelog](https://befui.vercel.app/r/changelog.md), [checkbox](https://befui.vercel.app/r/checkbox.md), [icons](https://befui.vercel.app/r/icons.md), [segmented](https://befui.vercel.app/r/segmented.md).

## Props

### UpdateBrief
What an update means for the people who work in the system: what they have to do before it goes live, by when and who, then every screen that changes, as it is now and as it will be. It opens on the reader's own department. For a history of versions use Changelog; for who changed which record use an audit log.

- `title` (required): `string`
- `live` (required): `string`. ISO date the update goes live
- `notice`: `React.ReactNode`. What people will notice at that moment: hours, read-only time, who to call
- `tasks` (required): `UpdateTask[]`
- `changes` (required): `UpdateChange[]`
- `defaultArea`: `string`. The reader's own department: the brief opens on it
- `today`: `string`. ISO date to count from. Today, unless you say otherwise
- `onTaskChange`: `(id: string, done: boolean) => void`
- `onRead`: `() => void`. Shows a button for "I have read this", for places that must be able to prove it
- `read`: `boolean`, default `false`. They confirmed earlier
- `className`: `string`

## Types

```ts
interface UpdateTask {
  id: string;
  text: string;
  /** What goes wrong if nobody does it. */
  why?: string;
  /** Department or module, like Accounts. */
  area: string;
  owner?: string;
  /** ISO date, 2027-01-08. */
  due?: string;
  done?: boolean;
}

interface UpdateChange {
  id: string;
  area: string;
  /** The screen people know it by. */
  screen: string;
  /** How it works today. Leave it out for something that did not exist. */
  was?: string;
  now: string;
  /** `everyone`: it is simply there. `setup`: it stays off until an admin turns it on. */
  rollout?: 'everyone' | 'setup';
  href?: string;
}
```

## Example

```tsx
import { toast } from '@/components/ui/toast';
import { UpdateBrief } from '@/components/ui/update-brief';

export default function UpdateBriefDemo() {
  return (
    <UpdateBrief
      className="mx-auto max-w-4xl"
      title="January update"
      live="2027-01-10"
      today="2027-01-05"
      notice="From 22:00 to 23:30 you can look things up but not save. Questions: help desk, extension 204."
      onRead={() => toast.success('Saved. Thank you.')}
      tasks={[
        { id: 'drafts', area: 'Accounts', text: 'Post or delete draft journal entries', why: 'Drafts from before the update cannot be posted after it.', owner: 'Meera Nair', due: '2027-01-08' },
        { id: 'count', area: 'Stock', text: 'Finish open stock counts', why: 'An open count is cancelled and has to be started again.', owner: 'Imran Shaikh', due: '2027-01-04' },
        { id: 'bank', area: 'Payroll', text: 'Check the bank details of new staff', owner: 'Asha Rao', due: '2027-01-07', done: true },
      ]}
      changes={[
        { id: 'inv', area: 'Accounts', screen: 'Purchase invoice', was: 'You type the tax for every line.', now: 'Tax fills in from the supplier and the item. You can still change it.' },
        { id: 'pay', area: 'Accounts', screen: 'Payment run', was: 'One person can create and release a payment.', now: 'Payments above ₹50,000 need a second person to release them.', rollout: 'setup' },
        { id: 'trf', area: 'Stock', screen: 'Stock transfer', was: 'Stock leaves one store and arrives in the other at once.', now: 'It shows as "On the way" until the other store accepts it.' },
        { id: 'slip', area: 'Payroll', screen: 'Payslips', now: 'Everyone can download their own payslip from their profile.' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-update-brief>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/update-brief.json

Source: https://befui.vercel.app/r/update-brief.json (`files[0].content`).
