# Team page (`block:team-page`)

> Heading, a grid of team members with roles and short bios, and a hiring call to action.

A whole screen, Marketing. See it work: https://befui.vercel.app/#/blocks/team-page

## When to use it

- Marketing site. Others for this job: `block:contact-page`, `block:landing-page`, `block:pricing-page`.

## Add it

```bash
npx github:RandomKid24/befui add block:team-page
```

```tsx
import TeamPage from '@/blocks/team-page';

<TeamPage />
```

The file lands in `src/blocks/team-page.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [icons](https://befui.vercel.app/r/icons.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-team-page.json (`files[0].content`).
