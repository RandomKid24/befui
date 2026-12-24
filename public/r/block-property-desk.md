# Property desk (`block:property-desk`)

> A property investor dashboard with a floating sidebar: portfolio value, rent to chase, value by city, yields, searchable homes and a return calculator.

A whole screen, Money. See it work: https://befui.vercel.app/dashboards/property-desk

## When to use it

- Money and accounts. Others for this job: `block:trading-desk`, `block:accounts-overview` (start here: the bank balance ahead, bills, GST), `block:cash-ahead` (which payment can wait), `invoice-entry` (GST bill), `journal-entry`.

## Add it

```bash
npx github:RandomKid24/befui add block:property-desk
```

```tsx
import PropertyDesk from '@/blocks/property-desk';

<PropertyDesk />
```

The file lands in `src/blocks/property-desk.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [charts](https://befui.vercel.app/r/charts.md), [desk-kit](https://befui.vercel.app/r/desk-kit.md), [floating-shell](https://befui.vercel.app/r/floating-shell.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [line-chart](https://befui.vercel.app/r/line-chart.md), [number-ticker](https://befui.vercel.app/r/number-ticker.md), [return-calculator](https://befui.vercel.app/r/return-calculator.md), [reveal](https://befui.vercel.app/r/reveal.md), [search-input](https://befui.vercel.app/r/search-input.md), [segmented](https://befui.vercel.app/r/segmented.md), [toast](https://befui.vercel.app/r/toast.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

Source: https://befui.vercel.app/r/block-property-desk.json (`files[0].content`).
