# Avatar (`avatar`)

> Image with initials fallback in a stable color. Five sizes, circle or square, presence dot (online, away, busy, offline), a stacked group with hover names, and UserInfo for avatar plus name and subtitle.

Group: Display. See it work: https://befui.vercel.app/#/components/avatar

## When to use it

- People and conversation. Others for this job: `profile-card`, `chat`, `comment-thread`, `review-inbox`, `team-invite`.

## Add it

```bash
npx github:RandomKid24/befui add avatar
```

```tsx
import { Avatar, AvatarGroup, UserInfo } from '@/components/ui/avatar';
```

The file lands in `src/components/ui/avatar.tsx`. npm packages: `@radix-ui/react-avatar`.

## Props

### Avatar
Shows the image when it loads, otherwise colored initials derived from `name`. `shape="square"` for workspaces and brands, `status` adds a presence dot (online, away, busy, offline).

- `name` (required): `string`
- `src`: `string`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'`, default `'sm'`
- `shape`: `'circle' | 'square'`, default `'circle'`
- `status`: `'online' | 'away' | 'busy' | 'offline'`
- `className`: `string`

### AvatarGroup
Overlapping stack. Hover an avatar for its name; the +N chip lists everyone hidden.

- `names` (required): `string[]`
- `max`: `number`, default `4`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'`, default `'sm'`
- `shape`: `'circle' | 'square'`, default `'circle'`

### UserInfo
Avatar with a name and a second line (role, email, team). Use it in table cells, menus and headers.

- `name` (required): `string`
- `subtitle`: `React.ReactNode`
- `src`: `string`
- `size`: `'xs' | 'sm' | 'md' | 'lg' | 'xl'`, default `'sm'`
- `status`: `'online' | 'away' | 'busy' | 'offline'`
- `className`: `string`

## Example

```tsx
import { Avatar, AvatarGroup, UserInfo } from '@/components/ui/avatar';

const team = ['Aarav Mehta', 'Diya Rao', 'Kabir Shah', 'Meera Iyer', 'Rohan Das', 'Isha Nair', 'Vikram Joshi'];

export default function AvatarDemo() {
  return (
    <div className="grid justify-items-start gap-6">
      <div className="flex items-end gap-3">
        <Avatar name="Aarav Mehta" size="xs" />
        <Avatar name="Diya Rao" size="sm" />
        <Avatar name="Kabir Shah" size="md" />
        <Avatar name="Meera Iyer" size="lg" />
        <Avatar name="Rohan Das" size="xl" />
      </div>
      <div className="flex items-center gap-4">
        <Avatar name="Aarav Mehta" size="md" status="online" />
        <Avatar name="Diya Rao" size="md" status="away" />
        <Avatar name="Kabir Shah" size="md" status="busy" />
        <Avatar name="Meera Iyer" size="md" status="offline" />
        <Avatar name="Acme Labs" size="md" shape="square" />
        <Avatar name="Globex" size="md" shape="square" status="online" />
      </div>
      <AvatarGroup names={team} max={4} />
      <AvatarGroup names={team} max={3} size="md" shape="square" />
      <div className="grid gap-3">
        <UserInfo name="Aarav Mehta" subtitle="Senior engineer · Pune" status="online" size="md" />
        <UserInfo name="Diya Rao" subtitle="diya.rao@acme.in" />
      </div>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-avatar>`, `<bef-avatar-group>`, `<bef-user-info>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/avatar.json
- Flutter: `BefAvatar`, `BefAvatarGroup`, `BefUserInfo`, added with `npx github:RandomKid24/befui add avatar --flutter`

Source: https://befui.vercel.app/r/avatar.json (`files[0].content`).
