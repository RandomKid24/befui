# Analytics dashboard (`block:analytics-dashboard`)

> The sales of a business on a board you arrange yourself: drag cards, pull them larger, remove them, and add more from a tray of live previews. Profit against the period before, who it comes from (press one and the whole board follows), the busiest day, customers who came back, best sellers with the days their stock lasts, and a field that answers questions from the same orders.

A whole screen, Sales. See it work: https://befui.vercel.app/dashboards/analytics-dashboard

## When to use it

- Dashboard people customise, add widget, drag and drop cards (a finished one). Others for this job: `widget-board` (the board and the tray, you bring the cards and save the layout).
- ERP or business home screen, company overview (cards people arrange themselves, from a list of orders). Others for this job: `block:team-pulse`, `block:office-desk` (start here: orders, bills, stock and customers in tabs, two side by side), `block:cash-ahead` (the bank balance ahead), `work-screen` (figures, charts, rows and decisions from your own data).
- CRM. Others for this job: `block:sales-home` (start here: one seller, one day, deals by stage), `block:goal-flood` (the month against its goal), `block:crm-desk` (totals, pipeline and people), `block:revenue-studio` (the funnel as the screen).
- Shop (start here: sales, customers, products). Others for this job: `block:checkout-page`, `block:invoice-page`, `product-card`.

## Add it

```bash
npx github:RandomKid24/befui add block:analytics-dashboard
```

```tsx
import AnalyticsDashboard from '@/blocks/analytics-dashboard';

<AnalyticsDashboard />
```

The file lands in `src/blocks/analytics-dashboard.tsx`. It comes with: [app-shell](https://befui.vercel.app/r/app-shell.md), [avatar](https://befui.vercel.app/r/avatar.md), [button](https://befui.vercel.app/r/button.md), [date-picker](https://befui.vercel.app/r/date-picker.md), [drawer](https://befui.vercel.app/r/drawer.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [search-bar](https://befui.vercel.app/r/search-bar.md), [sidebar](https://befui.vercel.app/r/sidebar.md), [theme-toggle](https://befui.vercel.app/r/theme-toggle.md), [toast](https://befui.vercel.app/r/toast.md), [widget-board](https://befui.vercel.app/r/widget-board.md), [work-screen](https://befui.vercel.app/r/work-screen.md). The data at the top of the file is made up: replace it with your own and keep the shapes.

## Props

### AnalyticsDashboard
The sales of a business on a board people arrange themselves. Pass your own `data`; every figure comes from the orders in it. The board is remembered in the browser. To keep it with the user instead, pass it as `board` and save what `onBoard` gives you.

- `data`: `AnalyticsData`
- `board`: `readonly WidgetPlace[]`
- `onBoard`: `(board: WidgetPlace[]) => void`
- `widgets`: `readonly BoardWidget[]`, default `[]`. Widgets of your own. They wait in the tray with the others
- `onNavigate`: `(page: string) => void`. Called with 'orders', 'products', 'customers' or 'due' by the menu. Without it, the menu opens a list beside the board
- `onAsk`: `(question: string) => Promise<string>`. Answers what people type. Without it, simple questions are answered from the data
- `onAct`: `(act: AnalyticsAct) => void`
- `className`: `string`, default `'h-[max(40rem,min(62rem,100dvh-2.5rem))] rounded-3xl border'`

## Types

```ts
interface AnalyticsData {
  name: string; user: string; today: string;
  customers: readonly Customer[]; products: readonly Product[]; orders: readonly Order[];
  /** Sales wanted this month, and the share of customers who should order more than once. */
  goals: { month: number; again: number };
}

interface Customer { id: string; name: string; /** What sort of customer, such as Cafes or Hotels. The board can be narrowed to one. */ kind: string; phone?: string }

interface Product { id: string; name: string; cost: number; stock: number; picture?: React.ReactNode }

interface Order { id: string; /** Local time, '2026-03-14T10:24'. */ at: string; customer: string; items: readonly (readonly [product: string, qty: number, price: number])[]; /** Day it has to be paid by. Leave it out once it is paid. */ due?: string }

interface WidgetPlace { id: string; w: number; h: number }

interface BoardWidget {
  id: string;
  title: string;
  /** One line in the tray that says what it shows. */
  about?: string;
  /** Size to start with: `w` in twelfths of the board, `h` in rows of 4.5rem. */
  w: number;
  h: number;
  minW?: number;
  minH?: number;
  /**
   * The widget itself. It gets the whole cell, so give it `h-full`, and let long lists scroll inside it. Its cell is a container
   * named `widget`, so `@md/widget:` follows its width.
   */
  body: React.ReactNode;
}

type AnalyticsAct = { kind: 'remind'; customer: string; orders: string[] } | { kind: 'reorder'; product: string; qty: number };
```

## Functions

- `orderValue(o: Order)`
- `report(data: AnalyticsData, from: string, to: string, kind?: string)`: All figures from `from` to `to`, both included, for everybody or for one kind of customer.
- `lasting(data: AnalyticsData)`: For each product, how many days the stock lasts at the pace of the last 30 days.
- `quiet(data: AnalyticsData)`: Customers with a habit who are overdue by it: twice their usual wait, and at least two weeks. The largest come first.
- `demoData(today: string): AnalyticsData`: A supplier of tableware with seven months of orders. Swap it for your own.

Source: https://befui.vercel.app/r/block-analytics-dashboard.json (`files[0].content`).
