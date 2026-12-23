# Profile card (`profile-card`)

> Person card with banner, avatar, role, stats and an actions slot.

Group: Display. See it work: https://befui.vercel.app/#/components/profile-card

## When to use it

- People and conversation. Others for this job: `chat`, `comment-thread`, `review-inbox`, `team-invite`, `swipe-actions`.

## Add it

```bash
npx github:RandomKid24/befui add profile-card
```

```tsx
import { ProfileCard } from '@/components/ui/profile-card';
```

The file lands in `src/components/ui/profile-card.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md).

## Props

### ProfileCard
Person card: banner, avatar, name and role, a row of stats, and an actions slot (buttons).

- `name` (required): `string`
- `role`: `string`
- `location`: `string`
- `avatar`: `string`
- `status`: `string`. Small green "Online"-style text next to the name
- `stats`: `{ label: string; value: React.ReactNode }[]`
- `children`: `React.ReactNode`. Action buttons, shown at the bottom
- `className`: `string`

## Example

```tsx
import { Button } from '@/components/ui/button';
import { ProfileCard } from '@/components/ui/profile-card';

export default function ProfileCardDemo() {
  return (
    <ProfileCard name="Aarav Mehta" role="Senior engineer, Platform" location="Pune, India" status="Online" stats={[{ label: 'Projects', value: 14 }, { label: 'Reports', value: 5 }, { label: 'Years', value: '4.5' }]}>
      <Button variant="outline">Message</Button>
      <Button>View profile</Button>
    </ProfileCard>
  );
}
```

## Without React

- HTML and htmx: `<bef-profile-card>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/profile-card.json
- Flutter: `BefProfileStat`, `BefProfileCard`, added with `npx github:RandomKid24/befui add profile-card --flutter`

Source: https://befui.vercel.app/r/profile-card.json (`files[0].content`).
