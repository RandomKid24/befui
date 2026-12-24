# Floating action button (`fab`)

> Round primary action, extended with a label, or a speed dial that fans out actions.

Group: Inputs. See it work: https://befui.vercel.app/components/fab

## When to use it

- Buttons (round, on mobile). Others for this job: `copy-button`, `theme-toggle`, `button`, `split-button` (one action and its relatives).

## Add it

```bash
npx github:RandomKid24/befui add fab
```

```tsx
import { Fab } from '@/components/ui/fab';
```

The file lands in `src/components/ui/fab.tsx`. It comes with: [icons](https://befui.vercel.app/r/icons.md).

## Props

### Fab
Floating action button. With `label` it becomes an extended pill. With `actions` it opens a speed dial that fans the actions upward. It does not position itself: wrap it or add `fixed bottom-6 right-6` where you use it.

- `icon`: `React.ReactNode`
- `label`: `string`
- `onClick`: `() => void`
- `actions`: `FabAction[]`
- `className`: `string`

## Types

```ts
interface FabAction {
  label: string;
  icon: React.ReactNode;
  onClick: () => void;
}
```

## Example

```tsx
import { toast } from '@/components/ui/toast';
import { Fab } from '@/components/ui/fab';
import { EditIcon, FileIcon, PlusIcon, UsersIcon } from '@/components/ui/icons';

const notes = [['Hiring plan', 'Two designers, one for Pune'], ['Office move', 'Boxes arrive on 4 January'], ['Laptop list', '9 to replace this year'], ['Offsite', 'Ask Diya about the dates']];

/** Press the round button for more choices. The wide one does one thing. */
export default function FabDemo() {
  return (
    <div className="relative h-[21rem] w-full max-w-sm overflow-hidden rounded-xl border bg-card">
      <ul className="divide-y text-[13px]">{notes.map(([title, note]) => <li key={title} className="px-4 py-3"><b className="block font-medium">{title}</b><span className="text-muted-foreground">{note}</span></li>)}</ul>
      <Fab
        className="absolute bottom-4 end-4"
        actions={[
          { label: 'New employee', icon: <UsersIcon />, onClick: () => toast.info('New employee') },
          { label: 'New document', icon: <FileIcon />, onClick: () => toast.info('New document') },
          { label: 'Quick note', icon: <EditIcon />, onClick: () => toast.info('Quick note') },
        ]}
      />
      <Fab className="absolute bottom-4 start-4" icon={<PlusIcon />} label="Compose" onClick={() => toast.success('Compose')} />
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-fab>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/fab.json
- Flutter: `BefFabAction`, `BefFab`, added with `npx github:RandomKid24/befui add fab --flutter`

Source: https://befui.vercel.app/r/fab.json (`files[0].content`).
