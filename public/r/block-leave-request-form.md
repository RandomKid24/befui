# Leave request form (`block:leave-request-form`)

> Date range, approver combobox, multi-select notify list, working-day count and field validation.

A whole screen, People. See it work: https://befui.vercel.app/blocks/leave-request-form

## When to use it

- People and HR. Others for this job: `block:new-hire-form`, `block:reorg-planner` (try a new structure), `block:hr-overview` (start here: who is away, leave, papers), `block:people-wall` (the whole team as tiles), `block:hrms-overview`.

## Add it

```bash
npx github:RandomKid24/befui add block:leave-request-form
```

```tsx
import LeaveRequestForm from '@/blocks/leave-request-form';

<LeaveRequestForm />
```

The file lands in `src/blocks/leave-request-form.tsx`. It comes with: [alert](https://befui.vercel.app/r/alert.md), [button](https://befui.vercel.app/r/button.md), [calendar](https://befui.vercel.app/r/calendar.md), [card](https://befui.vercel.app/r/card.md), [combobox](https://befui.vercel.app/r/combobox.md), [date-picker](https://befui.vercel.app/r/date-picker.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [select](https://befui.vercel.app/r/select.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-leave-request-form.json (`files[0].content`).
