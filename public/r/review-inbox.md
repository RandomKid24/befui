# Review inbox (`review-inbox`)

> Customer reviews to answer: To reply and Replied lists beside the chosen review and its reply box. Drafts survive switching and failed sends.

Group: Planning. See it work: https://befui.vercel.app/#/components/review-inbox

## When to use it

- People and conversation. Others for this job: `team-invite`, `swipe-actions`, `avatar`, `profile-card`, `chat`.

## Add it

```bash
npx github:RandomKid24/befui add review-inbox
```

```tsx
import { ReviewInbox } from '@/components/ui/review-inbox';
```

The file lands in `src/components/ui/review-inbox.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [input](https://befui.vercel.app/r/input.md), [rating](https://befui.vercel.app/r/rating.md), [segmented](https://befui.vercel.app/r/segmented.md).

## Props

### ReviewInbox
Reviews to answer: a list beside the chosen review and its reply box. Drafts are kept while you move between reviews.

- `reviews` (required): `Review[]`
- `onReply` (required): `(id: string, text: string) => Promise<void> | void`. Send the reply, then pass it back in `reviews`. Throw to show the message and keep the draft
- `className`: `string`

## Types

```ts
interface Review { id: string; author: string; rating: number; title: string; body: string; date: string; /** Set once answered. */ reply?: string }
```

## Example

```tsx
import * as React from 'react';
import { ReviewInbox, type Review } from '@/components/ui/review-inbox';

// Demo data
const start: Review[] = [
  { id: '1', author: 'Meera Nair', rating: 2, title: 'Arrived a day late', body: 'The fitting was good, but nobody told me the visit had moved to the next day. I had taken the morning off.', date: '24 Nov' },
  { id: '2', author: 'Rohan Das', rating: 5, title: 'Clean and quick', body: 'Finished in two hours and cleared up afterwards. Would book again.', date: '23 Nov' },
  { id: '3', author: 'Sana Sheikh', rating: 4, title: 'Good work, hard to reach', body: 'Happy with the result. It took three calls to confirm the time.', date: '21 Nov' },
  { id: '4', author: 'Vikram Rao', rating: 5, title: 'Fair price', body: 'The final bill matched the quote exactly.', date: '18 Nov', reply: 'Thank you, Vikram. We quote the full job so there are no surprises.' },
];

export default function ReviewInboxDemo() {
  const [reviews, setReviews] = React.useState(start);
  return <ReviewInbox className="max-w-3xl" reviews={reviews} onReply={async (id, reply) => { await new Promise((r) => setTimeout(r, 600)); setReviews((all) => all.map((r) => (r.id === id ? { ...r, reply } : r))); }} />;
}
```

## Without React

- HTML and htmx: `<bef-review-inbox>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/review-inbox.json

Source: https://befui.vercel.app/r/review-inbox.json (`files[0].content`).
