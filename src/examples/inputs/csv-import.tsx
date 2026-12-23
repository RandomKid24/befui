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
