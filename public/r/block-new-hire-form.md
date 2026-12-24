# New hire form (`block:new-hire-form`)

> Sectioned onboarding form with ten dropdowns: selects, searchable comboboxes and a multi-select, plus required-field validation.

A whole screen, People. See it work: https://befui.vercel.app/blocks/new-hire-form

## When to use it

- People and HR. Others for this job: `block:reorg-planner` (try a new structure), `block:people-shelf` (start here: who is here, time off, hiring, pay), `block:employee-directory`, `block:leave-approvals`, `block:leave-request-form`.

## Add it

```bash
npx github:RandomKid24/befui add block:new-hire-form
```

```tsx
import NewHireForm from '@/blocks/new-hire-form';

<NewHireForm />
```

The file lands in `src/blocks/new-hire-form.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [combobox](https://befui.vercel.app/r/combobox.md), [input](https://befui.vercel.app/r/input.md), [label](https://befui.vercel.app/r/label.md), [select](https://befui.vercel.app/r/select.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-new-hire-form.json (`files[0].content`).
