import * as React from 'react';
import { InlineEdit } from '@/components/ui/inline-edit';

export default function InlineEditDemo() {
  const [plan, setPlan] = React.useState({ Name: 'Q4 hiring plan', Owner: 'Diya Rao', Budget: '₹18,00,000', Note: '' });
  return (
    <dl className="w-full max-w-md divide-y rounded-lg border bg-card">
      {Object.entries(plan).map(([label, value]) => (
        <div key={label} className="flex items-center gap-4 px-4 py-2">
          <dt className="w-20 shrink-0 text-[13px] text-muted-foreground">{label}</dt>
          <dd className="min-w-0 flex-1"><InlineEdit label={label} value={value} placeholder="Add a note" onSave={(v) => setPlan({ ...plan, [label]: v })} /></dd>
        </div>
      ))}
    </dl>
  );
}
