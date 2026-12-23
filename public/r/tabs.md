# Tabs (`tabs`)

> Underline or pill tabs on Radix Tabs.

Group: Navigation. See it work: https://befui.vercel.app/#/components/tabs

## When to use it

- Frame and navigation. Others for this job: `breadcrumb`, `pagination`, `table-of-contents`, `scroll-progress`, `user-menu`.

## Add it

```bash
npx github:RandomKid24/befui add tabs
```

```tsx
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/tabs';
```

The file lands in `src/components/ui/tabs.tsx`. It comes with: [motion-hooks](https://befui.vercel.app/r/motion-hooks.md). npm packages: `@radix-ui/react-tabs`.

## Props

### Tabs

- `value`: `string`. The value for the selected tab, if controlled
- `defaultValue`: `string`. The value of the tab to select by default, if uncontrolled
- `onValueChange`: `(value: string) => void`. A function called when a new tab is selected
- `orientation`: `Orientation`. The orientation the tabs are layed out
- `dir`: `'ltr' | 'rtl'`. The direction of navigation between toolbar items
- `activationMode`: `'automatic' | 'manual'`. Whether a tab is activated automatically or manually

Also takes <div> attributes.

### TabsList
`underline` is flat with a bottom rule, `pill` is a contained segmented look.

- `variant`: `'underline' | 'pill'`, default `'underline'`
- `loop`: `boolean`

Also takes <div> attributes.

### TabsTrigger

- `value` (required): `string`

Also takes <button> attributes.

### TabsContent

- `value` (required): `string`

Also takes <div> attributes, the placing and dismiss props of its Radix part.

## Example

```tsx
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export default function TabsDemo() {
  return (
    <div className="grid w-full max-w-lg gap-8">
      <Tabs defaultValue="overview">
        <TabsList>
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="leave">Leave</TabsTrigger>
          <TabsTrigger value="docs">Documents</TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="text-[13px] text-muted-foreground">Underline tabs, good for page sections.</TabsContent>
        <TabsContent value="leave" className="text-[13px] text-muted-foreground">Leave balance and history.</TabsContent>
        <TabsContent value="docs" className="text-[13px] text-muted-foreground">Contracts and ID proofs.</TabsContent>
      </Tabs>
      <Tabs defaultValue="a">
        <TabsList variant="pill">
          <TabsTrigger value="a">Weekly</TabsTrigger>
          <TabsTrigger value="b">Monthly</TabsTrigger>
          <TabsTrigger value="c">Yearly</TabsTrigger>
        </TabsList>
        <TabsContent value="a" className="text-[13px] text-muted-foreground">Pill tabs, good for toggling a view.</TabsContent>
        <TabsContent value="b" className="text-[13px] text-muted-foreground">Monthly view.</TabsContent>
        <TabsContent value="c" className="text-[13px] text-muted-foreground">Yearly view.</TabsContent>
      </Tabs>
    </div>
  );
}
```

## Without React

- HTML and htmx: `<bef-tabs>`, `<bef-tabs-list>`, `<bef-tabs-trigger>`, `<bef-tabs-content>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/tabs.json
- Flutter: `BefTab`, `BefTabs`, added with `npx github:RandomKid24/befui add tabs --flutter`

Source: https://befui.vercel.app/r/tabs.json (`files[0].content`).
