# Return calculator (`return-calculator`)

> Rental property sliders with net and gross yield, yearly and monthly income, and a bar showing where the rent goes.

Group: Charts. See it work: https://befui.vercel.app/#/components/return-calculator

## When to use it

- Homes and property. Others for this job: `desk-kit` (small pieces for dashboards), `smart-home-tiles`.

## Add it

```bash
npx github:RandomKid24/befui add return-calculator
```

```tsx
import { ReturnCalculator, rentalReturn } from '@/components/ui/return-calculator';
```

The file lands in `src/components/ui/return-calculator.tsx`. It comes with: [format](https://befui.vercel.app/r/format.md), [slider](https://befui.vercel.app/r/slider.md).

## Props

### ReturnCalculator
Sliders for a rental property with the yield and where the year's rent goes, updating as you move them.

- `defaultValue`: `RentalInput`, default `{ price: 8000000, monthlyRent: 35000, monthlyCosts: 5000, emptyWeeks: 3, agen...`
- `limits`: `Partial<Record<keyof RentalInput, RentalLimit>>`. Change slider ranges. The defaults suit rupees
- `currency`: `string`
- `locale`: `string`
- `onChange`: `(input: RentalInput) => void`
- `className`: `string`

## Types

```ts
interface RentalInput {
  price: number;
  monthlyRent: number;
  monthlyCosts: number;
  emptyWeeks: number;
  /** Agent's share of the rent collected, in percent. */
  agentFee: number;
}

interface RentalLimit { min: number; max: number; step: number }
```

## Functions

- `rentalReturn({ price, monthlyRent, monthlyCosts, emptyWeeks, agentFee }: RentalInput)`: One year of a rental, before tax and loan payments. Yields are fractions of the price.

## Example

```tsx
import { ReturnCalculator } from '@/components/ui/return-calculator';

export default function ReturnCalculatorDemo() {
  return <ReturnCalculator />;
}
```

## Without React

- HTML and htmx: `<bef-return-calculator>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/return-calculator.json

Source: https://befui.vercel.app/r/return-calculator.json (`files[0].content`).
