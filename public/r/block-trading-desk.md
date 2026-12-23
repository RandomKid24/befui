# Trading desk (`block:trading-desk`)

> A dense market terminal with a scrolling tape, a watchlist that drives a candlestick chart, an order book, a buy and sell ticket and open positions. Square corners, monospace figures, no cards.

A whole screen, Money. See it work: https://befui.vercel.app/#/dashboards/trading-desk

## When to use it

- Money. Others for this job: `block:invoice-deck` (who owes what, by days late), `block:ledger-ops` (invoices and costs), `block:wealth-review`, `block:property-desk`.

## Add it

```bash
npx github:RandomKid24/befui add block:trading-desk
```

```tsx
import TradingDesk from '@/blocks/trading-desk';

<TradingDesk />
```

The file lands in `src/blocks/trading-desk.tsx`. The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-trading-desk.json (`files[0].content`).
