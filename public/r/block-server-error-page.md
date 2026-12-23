# Server error page (`block:server-error-page`)

> A 500 page with a retry that loads, a status link and a short incident timeline.

A whole screen, Errors. See it work: https://befui.vercel.app/#/blocks/server-error-page

## When to use it

- Errors. Others for this job: `error-state`, `block:not-found-page`.

## Add it

```bash
npx github:RandomKid24/befui add block:server-error-page
```

```tsx
import ServerErrorPage from '@/blocks/server-error-page';

<ServerErrorPage />
```

The file lands in `src/blocks/server-error-page.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [card](https://befui.vercel.app/r/card.md), [error-state](https://befui.vercel.app/r/error-state.md), [icons](https://befui.vercel.app/r/icons.md), [timeline](https://befui.vercel.app/r/timeline.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-server-error-page.json (`files[0].content`).
