# Order pipeline table (`order-pipeline-table`)

> Orders in a pipeline, one row each: customer with avatar, value with a note, a segmented stage bar with the current stage named and a stalled-days warning, owner, due date and hover actions.

Group: Tables. See it work: https://befui.vercel.app/components/order-pipeline-table

## When to use it

- Show rows of data (orders and their stage). Others for this job: `comparison-table` (plans by features), `virtual-list` (thousands of rows), `sortable-list` (reorder by dragging), `data-table` (sort, search, pages, row selection, column menu), `table` (plain parts for a static table).
- Stock, orders, delivery. Others for this job: `block:office-desk` (start here: which order waits for which item), `block:order-wheel` (orders by stage, send them on), `stock-count`, `barcode-scan`, `stock-report`.

## Add it

```bash
npx github:RandomKid24/befui add order-pipeline-table
```

```tsx
import { OrderPipelineTable } from '@/components/ui/order-pipeline-table';
```

The file lands in `src/components/ui/order-pipeline-table.tsx`. It comes with: [avatar](https://befui.vercel.app/r/avatar.md), [badge](https://befui.vercel.app/r/badge.md), [icons](https://befui.vercel.app/r/icons.md).

## Props

### OrderPipelineTable
Orders in a pipeline, one row each. The stage is a segmented bar with the current stage named in a pill, and a stalled order shows how many days it has sat there. Customer, owner and due date carry the context, and the view, edit and delete buttons appear when a row is hovered or focused. `stage` is the index into `stages`; set it past the last stage for a finished order (the whole bar goes green).

- `orders` (required): `PipelineOrder[]`
- `stages` (required): `string[]`
- `onView`: `(o: PipelineOrder) => void`
- `onEdit`: `(o: PipelineOrder) => void`
- `onDelete`: `(o: PipelineOrder) => void`
- `className`: `string`

## Types

```ts
interface PipelineOrder {
  id: string;
  /** Order reference, e.g. "#130". */
  ref: string;
  customer: string;
  /** Under the customer name: company, city or the lead it came from. */
  customerNote?: string;
  /** Already formatted, e.g. "₹75,91,000". */
  value: string;
  /** Under the value: items, payment terms. */
  valueNote?: string;
  /** Index into `stages` of the stage the order is in. Past the last index means finished. */
  stage: number;
  /** Days spent in the current stage. 5 or more turns amber, 10 or more red. */
  daysInStage?: number;
  owner: string;
  /** When it is due, as text. */
  due?: string;
  /** Colours `due`. */
  dueTone?: 'ok' | 'soon' | 'late';
}
```

## Example

```tsx
import { OrderPipelineTable } from '@/components/ui/order-pipeline-table';

const stages = ['Quote', 'Negotiation', 'Terms approval', 'Contract', 'Delivery'];

export default function OrderPipelineTableDemo() {
  return (
    <OrderPipelineTable
      className="w-[60rem] max-w-full"
      stages={stages}
      onView={() => {}}
      onEdit={() => {}}
      onDelete={() => {}}
      orders={[
        { id: '1', ref: '#130', customer: 'Rahul Verma', customerNote: 'Verma Textiles', value: '₹75,91,000', valueNote: '12 items · Net 30', stage: 3, daysInStage: 2, owner: 'Vivek Joshi', due: 'In 6 days', dueTone: 'ok' },
        { id: '2', ref: '#125', customer: 'Ravi Negi', customerNote: 'Negi Agro', value: '₹82,18,000', valueNote: '4 items · Advance', stage: 5, owner: 'Priyanka Shah', due: 'Delivered', dueTone: 'ok' },
        { id: '3', ref: '#126', customer: 'Meera Chatterjee', customerNote: 'Chatterjee Pharma', value: '₹2,19,29,000', valueNote: '30 items · Net 45', stage: 2, daysInStage: 7, owner: 'Amit Verma', due: 'In 2 days', dueTone: 'soon' },
        { id: '4', ref: '#135', customer: 'Priya Iyer', customerNote: 'Iyer Foods', value: '₹1,65,73,000', valueNote: '8 items · Net 30', stage: 1, daysInStage: 1, owner: 'Neha Gupta', due: 'In 12 days', dueTone: 'ok' },
        { id: '5', ref: '#116', customer: 'Sneha Kapoor', customerNote: 'Kapoor Steel', value: '₹8,60,00,000', valueNote: '64 items · Net 60', stage: 2, daysInStage: 14, owner: 'Aditya Rao', due: '3 days late', dueTone: 'late' },
      ]}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-order-pipeline-table>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/order-pipeline-table.json

Source: https://befui.vercel.app/r/order-pipeline-table.json (`files[0].content`).
