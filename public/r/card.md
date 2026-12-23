# Card (`card`)

> Bordered surface with header, content and footer parts.

Group: Display. See it work: https://befui.vercel.app/#/components/card

## When to use it

- Group content. Others for this job: `accordion`, `collapsible`, `description-list` (label and value pairs), `separator`, `carousel`.

## Add it

```bash
npx github:RandomKid24/befui add card
```

```tsx
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from '@/components/ui/card';
```

The file lands in `src/components/ui/card.tsx`.

## Props

### Card

- `hoverable`: `boolean`

Also takes <div> attributes.

### CardHeader

Takes <div> attributes.

### CardTitle

Takes <h2> attributes.

### CardDescription

Takes <p> attributes.

### CardContent

Takes <div> attributes.

### CardFooter

Takes <div> attributes.

## Example

```tsx
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';

export default function CardDemo() {
  return (
    <div className="grid w-full max-w-2xl gap-4 sm:grid-cols-2">
      <Card>
        <CardHeader>
          <CardTitle>Payroll run</CardTitle>
          <CardDescription>October cycle closes in 3 days.</CardDescription>
        </CardHeader>
        <CardContent className="text-[13px] text-muted-foreground">142 employees, 6 pending adjustments.</CardContent>
        <CardFooter className="justify-end gap-2">
          <Button variant="ghost" size="sm">Later</Button>
          <Button size="sm">Review</Button>
        </CardFooter>
      </Card>
      <Card hoverable className="p-5">
        <p className="text-sm font-semibold">Hoverable</p>
        <p className="mt-1 text-[13px] text-muted-foreground">Lifts 2px and gains a shadow on hover. Good for clickable tiles.</p>
      </Card>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-card>`, `<bef-card-header>`, `<bef-card-title>`, `<bef-card-description>`, `<bef-card-content>`, `<bef-card-footer>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/card.json
- Flutter: `BefCard`, `BefCardHeader`, `BefCardTitle`, `BefCardDescription`, `BefCardContent`, `BefCardFooter`, added with `npx github:RandomKid24/befui add card --flutter`

Source: https://befui.vercel.app/r/card.json (`files[0].content`).
