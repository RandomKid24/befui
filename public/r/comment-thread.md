# Comment thread (`comment-thread`)

> Nested comments with inline reply boxes, three levels deep.

Group: Display. See it work: https://befui.vercel.app/#/components/comment-thread

## When to use it

- People and conversation. Others for this job: `review-inbox`, `team-invite`, `swipe-actions`, `avatar`, `profile-card`.
- Messages. Others for this job: `block:inbox`, `block:chat-app`.

## Add it

```bash
npx github:RandomKid24/befui add comment-thread
```

```tsx
import { CommentThread } from '@/components/ui/comment-thread';
```

The file lands in `src/components/ui/comment-thread.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [input](https://befui.vercel.app/r/input.md).

## Props

### CommentThread
Nested comments with inline reply boxes (three levels deep). You own the state: `onReply` gets the parent id and text.

- `comments` (required): `Comment[]`
- `onReply`: `(parentId: string, text: string) => void`
- `className`: `string`

## Types

```ts
interface Comment {
  id: string;
  author: string;
  time: string;
  body: string;
  replies?: Comment[];
}
```

## Example

```tsx
import * as React from 'react';
import { CommentThread, type Comment } from '@/components/ui/comment-thread';

const add = (list: Comment[], parent: string, c: Comment): Comment[] =>
  list.map((x) => (x.id === parent ? { ...x, replies: [...(x.replies ?? []), c] } : { ...x, replies: x.replies && add(x.replies, parent, c) }));

export default function CommentThreadDemo() {
  const [comments, setComments] = React.useState<Comment[]>([
    { id: '1', author: 'Meera Shah', time: '2h ago', body: 'Can we move the review to Thursday?', replies: [
      { id: '2', author: 'Rohan Iyer', time: '1h ago', body: 'Thursday works for me.' },
    ] },
    { id: '3', author: 'Kabir Anand', time: '30m ago', body: 'Added the updated budget sheet.' },
  ]);
  return <CommentThread className="w-full max-w-lg" comments={comments} onReply={(p, text) => setComments((c) => add(c, p, { id: crypto.randomUUID(), author: 'You', time: 'just now', body: text }))} />;
}
```

## Without React

- HTML and htmx: `<bef-comment-thread>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/comment-thread.json
- Flutter: `BefComment`, `BefCommentThread`, added with `npx github:RandomKid24/befui add comment-thread --flutter`

Source: https://befui.vercel.app/r/comment-thread.json (`files[0].content`).
