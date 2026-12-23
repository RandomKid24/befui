# Not found page (`block:not-found-page`)

> A terminal-style 404: block-letter ASCII art with a flickering zero, and a working prompt that searches your routes and suggests close matches. Swap the route list and reuse it for 403 and 500.

A whole screen, Errors. See it work: https://befui.vercel.app/#/blocks/not-found-page

## When to use it

- Errors. Others for this job: `block:server-error-page`, `error-state`.

## Add it

```bash
npx github:RandomKid24/befui add block:not-found-page
```

```tsx
import NotFoundPage from '@/blocks/not-found-page';

<NotFoundPage />
```

The file lands in `src/blocks/not-found-page.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-not-found-page.json (`files[0].content`).
