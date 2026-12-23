# Journal entry (`journal-entry`)

> Double entry for the books: every amount is debit or credit, a new line already holds what is missing, and it only saves when both sides match.

Group: Tables. See it work: https://befui.vercel.app/components/journal-entry

## When to use it

- Money and accounts. Others for this job: `amount-words`, `entry-lines` (typing any list of lines), `print-sheet`, `block:invoice-deck` (who owes what, by days late), `block:ledger-ops` (invoices and costs).

## Add it

```bash
npx github:RandomKid24/befui add journal-entry
```

```tsx
import { JournalEntry, journalState } from '@/components/ui/journal-entry';
```

The file lands in `src/components/ui/journal-entry.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [entry-lines](https://befui.vercel.app/r/entry-lines.md), [format](https://befui.vercel.app/r/format.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md).

## Props

### JournalEntry
A double entry: every amount is on one side, and both sides have to match before it can be saved. A new line already holds what is missing, so the last amount never has to be worked out.

- `accounts`: `readonly string[]`
- `defaultValue`: `Partial<Journal>`
- `onSave`: `(journal: Journal) => void`
- `className`: `string`

## Types

```ts
interface Journal { date: string; about: string; lines: JournalLine[] }

interface JournalLine { id: string; account: string; note: string; debit: number; credit: number }
```

## Functions

- `journalState(lines: readonly JournalLine[], accounts?: readonly string[])`: Both sides added up, what is missing between them, and what still stops the entry from being saved.

## Example

```tsx
import { JournalEntry } from '@/components/ui/journal-entry';
import { toast } from '@/components/ui/toast';

const accounts = ['Cash', 'Bank, HDFC', 'Rent', 'Salaries', 'Electricity', 'Office supplies', 'GST paid', 'Harbour House', 'Foam Works', 'Sales', 'Purchases', 'TDS to pay'];

export default function JournalEntryDemo() {
  return (
    <JournalEntry
      accounts={accounts}
      defaultValue={{ date: '2026-12-24', about: 'Rent for December', lines: [{ id: 'a', account: 'Rent', note: 'Three branches', debit: 385000, credit: 0 }, { id: 'b', account: 'TDS to pay', note: '10%', debit: 0, credit: 38500 }] }}
      onSave={(entry) => toast.success(`Saved with ${entry.lines.length} lines`)}
    />
  );
}
```

## Without React

- HTML and htmx: `<bef-journal-entry>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/journal-entry.json

Source: https://befui.vercel.app/r/journal-entry.json (`files[0].content`).
