# Onboarding carousel (`onboarding-carousel`)

> Mobile first-run intro with swipeable slides, dots, Skip and a final Get started button.

Group: Navigation. See it work: https://befui.vercel.app/#/components/onboarding-carousel

## When to use it

- Guide a new user (mobile). Others for this job: `tour` (spotlight steps), `coachmark` (one hint), `onboarding-checklist`.

## Add it

```bash
npx github:RandomKid24/befui add onboarding-carousel
```

```tsx
import { OnboardingCarousel } from '@/components/ui/onboarding-carousel';
```

The file lands in `src/components/ui/onboarding-carousel.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md).

## Props

### OnboardingCarousel
First-run intro for mobile: swipe (or tap Next) through full-width slides with a dot indicator, Skip, and a final Get started button.

- `slides` (required): `OnboardingSlide[]`
- `onFinish`: `() => void`
- `onSkip`: `() => void`
- `finishLabel`: `string`, default `'Get started'`
- `className`: `string`

## Types

```ts
interface OnboardingSlide {
  title: string;
  description: string;
  /** Illustration area: an icon, image or any element. */
  visual?: React.ReactNode;
}
```

## Example

```tsx
import { BellIcon, CalendarIcon, UsersIcon } from '@/components/ui/icons';
import { OnboardingCarousel } from '@/components/ui/onboarding-carousel';
import { toast } from '@/components/ui/toast';

export default function OnboardingCarouselDemo() {
  return (
    <OnboardingCarousel
      onFinish={() => toast.success('Welcome aboard')}
      slides={[
        { title: 'Apply for leave in seconds', description: 'Pick your dates, choose an approver and send. No emails, no spreadsheets.', visual: <CalendarIcon /> },
        { title: 'Know where your team is', description: 'See who is in, out or on leave today, right from the home screen.', visual: <UsersIcon /> },
        { title: 'Never miss an approval', description: 'Get a nudge when something needs your attention, and none when it does not.', visual: <BellIcon /> },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-onboarding-carousel>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/onboarding-carousel.json
- Flutter: `BefOnboardingSlide`, `BefOnboardingCarousel`, added with `npx github:RandomKid24/befui add onboarding-carousel --flutter`

Source: https://befui.vercel.app/r/onboarding-carousel.json (`files[0].content`).
