# Kanban board (`kanban`)

> Columns of cards you drag with a mouse or finger: the card lifts, a space opens where it will land and the rest slide aside. Alt and the arrow keys move a focused card. No drag library.

Group: Planning. See it work: https://befui.vercel.app/#/components/kanban

## When to use it

- Plan people and work (cards in columns). Others for this job: `orderlane-kanban` (columns in groups), `approval-flow`, `paint-grid` (a weekly on and off plan), `challenge-tracker` (a day-by-day goal), `shift-roster` (a week of shifts, people by days).

## Add it

```bash
npx github:RandomKid24/befui add kanban
```

```tsx
import { Kanban } from '@/components/ui/kanban';
```

The file lands in `src/components/ui/kanban.tsx`. It comes with: [motion-hooks](https://befui.vercel.app/r/motion-hooks.md).

## Props

### Kanban
Board of columns with draggable cards. Controlled: `value` maps column id to its cards, `onChange` gets the new map. Drag with a mouse or a finger (hold a moment on touch): the card lifts and tilts, a space opens where it will land and the others slide aside. Keyboard: focus a card, then Alt + arrows moves it. Cards need a unique `id`. `renderCard` draws what is inside the card.

- `columns` (required): `KanbanColumn[]`
- `value` (required): `Record<string, T[]>`
- `onChange` (required): `(next: Record<string, T[]>) => void`
- `renderCard` (required): `(item: T) => React.ReactNode`
- `onAdd`: `(columnId: string) => void`
- `className`: `string`

## Types

```ts
interface KanbanColumn {
  id: string;
  title: string;
  /** Dot color next to the title. */
  tone?: 'default' | 'info' | 'warning' | 'success' | 'danger';
}
```

## Example

```tsx
import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Kanban, type KanbanColumn } from '@/components/ui/kanban';

interface Task { id: string; title: string; tag: string; owner: string; due: string }

const columns: KanbanColumn[] = [
  { id: 'todo', title: 'To do', tone: 'default' },
  { id: 'doing', title: 'In progress', tone: 'info' },
  { id: 'review', title: 'In review', tone: 'warning' },
  { id: 'done', title: 'Done', tone: 'success' },
];

const tagTone = { Bug: 'danger', Feature: 'info', Chore: 'default', Design: 'warning' } as const;

export default function KanbanDemo() {
  const [board, setBoard] = React.useState<Record<string, Task[]>>({
    todo: [
      { id: 't1', title: 'Onboarding checklist for new hires', tag: 'Feature', owner: 'Isha Nair', due: '14 Oct' },
      { id: 't2', title: 'Fix payslip PDF margins', tag: 'Bug', owner: 'Rohan Das', due: '12 Oct' },
      { id: 't3', title: 'Archive 2023 attendance logs', tag: 'Chore', owner: 'Meera Iyer', due: '30 Oct' },
    ],
    doing: [
      { id: 't4', title: 'Leave balance widget', tag: 'Feature', owner: 'Aarav Mehta', due: '16 Oct' },
      { id: 't5', title: 'Refresh login screen', tag: 'Design', owner: 'Diya Rao', due: '15 Oct' },
    ],
    review: [{ id: 't6', title: 'Holiday calendar import', tag: 'Feature', owner: 'Kabir Shah', due: '11 Oct' }],
    done: [
      { id: 't7', title: 'Dark mode for dashboards', tag: 'Design', owner: 'Diya Rao', due: '03 Oct' },
      { id: 't8', title: 'Duplicate employee IDs', tag: 'Bug', owner: 'Vikram Joshi', due: '05 Oct' },
    ],
  });
  return (
    <Kanban
      columns={columns}
      value={board}
      onChange={setBoard}
      renderCard={(t) => (
        <div className="grid gap-2">
          <p className="font-medium leading-snug">{t.title}</p>
          <div className="flex items-center justify-between gap-2">
            <Badge variant={tagTone[t.tag as keyof typeof tagTone]}>{t.tag}</Badge>
            <span className="flex items-center gap-1.5 text-xs text-muted-foreground">{t.due}<Avatar name={t.owner} size="xs" /></span>
          </div>
        </div>
      )}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-kanban>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/kanban.json
- Flutter: `BefKanbanColumn`, `BefKanban`, added with `npx github:RandomKid24/befui add kanban --flutter`

Source: https://befui.vercel.app/r/kanban.json (`files[0].content`).
