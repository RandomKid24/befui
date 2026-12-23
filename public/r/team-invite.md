# Team invite (`team-invite`)

> Invite people by email: type or paste a list, each address becomes a chip, bad ones are flagged, one role for all, then Send.

Group: Inputs. See it work: https://befui.vercel.app/#/components/team-invite

## When to use it

- People and conversation. Others for this job: `swipe-actions`, `avatar`, `profile-card`, `chat`, `comment-thread`.

## Add it

```bash
npx github:RandomKid24/befui add team-invite
```

```tsx
import { TeamInvite } from '@/components/ui/team-invite';
```

The file lands in `src/components/ui/team-invite.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### TeamInvite
Invite people by email: type or paste a list (commas, spaces or new lines), each address becomes a chip, bad ones are flagged, one role applies to all, and Send gives you the list. Duplicates and people already in `existing` are skipped with a note.

- `roles`: `InviteRole[]`, default `[{ value: 'member', label: 'Member' }, { value: 'admin', label: 'Admin' }, { ...`
- `defaultRole`: `string`, default `'member'`
- `existing`: `string[]`, default `[]`. Emails already on the team
- `onSend`: `(invites: Invite[]) => void`
- `className`: `string`

## Types

```ts
interface InviteRole { value: string; label: string }

interface Invite { email: string; role: string }
```

## Example

```tsx
import { TeamInvite } from '@/components/ui/team-invite';

export default function TeamInviteDemo() {
  return <TeamInvite className="w-[34rem] max-w-full" existing={['aarav@acme.co']} onSend={() => {}} />;
}
```

## Without React

- HTML and htmx: `<bef-team-invite>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/team-invite.json

Source: https://befui.vercel.app/r/team-invite.json (`files[0].content`).
