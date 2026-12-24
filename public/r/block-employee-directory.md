# Employee directory (`block:employee-directory`)

> Searchable table with status filter, row selection, actions and pagination.

A whole screen, People. See it work: https://befui.vercel.app/blocks/employee-directory

## When to use it

- People and HR. Others for this job: `block:leave-approvals`, `block:leave-request-form`, `block:new-hire-form`, `block:reorg-planner` (try a new structure), `block:people-shelf` (start here: who is here, time off, hiring, pay).

## Add it

```bash
npx github:RandomKid24/befui add block:employee-directory
```

```tsx
import EmployeeDirectory from '@/blocks/employee-directory';

<EmployeeDirectory />
```

The file lands in `src/blocks/employee-directory.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [badge](https://befui.vercel.app/r/badge.md), [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [checkbox](https://befui.vercel.app/r/checkbox.md), [dropdown-menu](https://befui.vercel.app/r/dropdown-menu.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [pagination](https://befui.vercel.app/r/pagination.md), [segmented](https://befui.vercel.app/r/segmented.md), [table](https://befui.vercel.app/r/table.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-employee-directory.json (`files[0].content`).
