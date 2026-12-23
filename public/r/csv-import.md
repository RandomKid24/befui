# CSV import (`csv-import`)

> Brings a spreadsheet in: drop or paste a file, match its columns to your fields, then fix the wrong rows in place. Nothing is uploaded, and you get clean rows.

Group: Inputs. See it work: https://befui.vercel.app/#/components/csv-import

## When to use it

- Bring data in, manage files (match columns, fix bad rows, then import). Others for this job: `file-uploader` (progress for each file), `dropzone` (simple drop area), `image-upload`, `avatar-upload`, `file-manager`.

## Add it

```bash
npx github:RandomKid24/befui add csv-import
```

```tsx
import { CsvImport, parseCsv, matchColumns } from '@/components/ui/csv-import';
```

The file lands in `src/components/ui/csv-import.tsx`. It comes with: [button](https://befui.vercel.app/r/button.md), [icons](https://befui.vercel.app/r/icons.md), [input](https://befui.vercel.app/r/input.md), [select](https://befui.vercel.app/r/select.md).

## Props

### CsvImport
Brings a spreadsheet in, in three steps on one card: choose or paste a file, match its columns to your fields, then fix the rows that are wrong without leaving the page. The file is read in the browser. `onImport` gets clean rows only.

- `fields` (required): `ImportField[]`
- `onImport` (required): `(rows: ImportRow[]) => void`
- `noun`: `string`, default `'rows'`. What a row is, such as "people"
- `maxRows`: `number`, default `5000`
- `sample`: `string`. Text of a sample file. Adds a "Try a sample" button
- `className`: `string`

## Types

```ts
interface ImportField {
  key: string;
  label: string;
  required?: boolean;
  /** Other headings that mean the same, such as "e-mail" or "mail id". */
  aliases?: string[];
  type?: 'text' | 'number' | 'email' | 'date';
  /** A further rule. Return a message when the value is not allowed. */
  validate?: (value: string) => string | undefined;
}

type ImportRow = Record<string, string>;
```

## Functions

- `parseCsv(text: string): string[][]`: CSV text to rows. Finds the separator itself (comma, semicolon or tab) and understands quotes, quoted line breaks and a leading byte-order mark.
- `matchColumns(fields: ImportField[], header: string[]): Record<string, number>`: Matches each field to a column by its name or an alias, exact first, then one inside the other. A column is used once.

## Example

```tsx
import * as React from 'react';
import { CsvImport, type ImportField } from '@/components/ui/csv-import';
import { toast } from '@/components/ui/toast';

const FIELDS: ImportField[] = [
  { key: 'name', label: 'Full name', required: true, aliases: ['employee', 'name'] },
  { key: 'email', label: 'Email', required: true, type: 'email', aliases: ['mail id', 'e-mail'] },
  { key: 'team', label: 'Team', aliases: ['department', 'dept'] },
  { key: 'start', label: 'Start date', type: 'date', required: true, aliases: ['joining', 'date of joining', 'joined'] },
];
const SAMPLE = `Employee,Mail ID,Dept,Date of joining
Asha Verma,asha@northwind.example,Design,2026-01-12
"Menon, Ravi",ravi@northwind.example,Support,2026-02-02
Lata Joshi,lata.northwind.example,Finance,2026-02-16
Joel Mathew,joel@northwind.example,Design,soon
Zoya Khan,zoya@northwind.example,,2026-03-09`;

export default function CsvImportDemo() {
  return <CsvImport fields={FIELDS} noun="people" sample={SAMPLE} onImport={(rows) => toast.success(`${rows.length} people added`)} className="max-w-2xl" />;
}
```

## Without React

- HTML and htmx: `<bef-csv-import>`. Props become kebab-case attributes. Example: `get_component` with `format: "html"`, or `htmlExample` in https://befui.vercel.app/r/csv-import.json
- Flutter: `BefImportField`, `BefCsvImport`, added with `npx github:RandomKid24/befui add csv-import --flutter`

Source: https://befui.vercel.app/r/csv-import.json (`files[0].content`).
