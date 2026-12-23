# Swipe actions (`swipe-actions`)

> List row you swipe left to reveal action buttons. Touch, mouse drag and keyboard.

Group: Display. See it work: https://befui.vercel.app/#/components/swipe-actions

## When to use it

- People and conversation. Others for this job: `avatar`, `profile-card`, `chat`, `comment-thread`, `review-inbox`.

## Add it

```bash
npx github:RandomKid24/befui add swipe-actions
```

```tsx
import { SwipeActions } from '@/components/ui/swipe-actions';
```

The file lands in `src/components/ui/swipe-actions.tsx`.

## Props

### SwipeActions
List row you swipe left (touch or mouse drag) to reveal action buttons behind it. Release past half to keep it open. Keyboard: focus the row and press Left arrow to open, Right or Escape to close. Put it around one row at a time.

- `actions` (required): `SwipeAction[]`
- `children` (required): `React.ReactNode`
- `className`: `string`

## Types

```ts
interface SwipeAction {
  label: string;
  icon?: React.ReactNode;
  onClick: () => void;
  tone?: 'default' | 'primary' | 'danger' | 'warning';
}
```

## Example

```tsx
import { ArchiveIcon, StarIcon, TrashIcon } from '@/components/ui/icons';
import { Avatar } from '@/components/ui/avatar';
import { SwipeActions } from '@/components/ui/swipe-actions';
import { toast } from '@/components/ui/toast';

const mails = [
  { name: 'Diya Rao', subject: 'Offer letter for Kabir', preview: 'Sent it this morning, joining is 3 Nov.' },
  { name: 'Finance', subject: 'September payroll is ready', preview: 'Please review and approve before Friday.' },
  { name: 'Rohan Das', subject: 'Laptop request', preview: 'Need a 16 GB machine for the new hire.' },
];

export default function SwipeActionsDemo() {
  return (
    <div className="grid w-full max-w-sm gap-2">
      {mails.map((m) => (
        <SwipeActions
          key={m.subject}
          actions={[
            { label: 'Star', icon: <StarIcon />, tone: 'warning', onClick: () => toast.info('Starred', m.subject) },
            { label: 'Archive', icon: <ArchiveIcon />, tone: 'primary', onClick: () => toast.success('Archived', m.subject) },
            { label: 'Delete', icon: <TrashIcon />, tone: 'danger', onClick: () => toast.error('Deleted', m.subject) },
          ]}
        >
          <div className="flex items-center gap-3 p-3">
            <Avatar name={m.name} />
            <div className="min-w-0"><p className="truncate text-[13px] font-medium">{m.subject}</p><p className="truncate text-xs text-muted-foreground">{m.name} · {m.preview}</p></div>
          </div>
        </SwipeActions>
      ))}
      <p className="px-1 text-xs text-muted-foreground">Swipe or drag a row left. Keyboard: focus a row, press Left.</p>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-swipe-actions>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/swipe-actions.json
- Flutter: `BefSwipeAction`, `BefSwipeActions`, added with `npx github:RandomKid24/befui add swipe-actions --flutter`

Source: https://befui.vercel.app/r/swipe-actions.json (`files[0].content`).
