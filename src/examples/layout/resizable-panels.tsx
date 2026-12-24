import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { ResizablePanels } from '@/components/ui/resizable-panels';

const mails = [
  { from: 'Aarav Mehta', about: 'Quarterly planning', at: '09:40', text: ['Hi Meera,', 'The plan for January is ready. Two teams still need a number for hiring, and I would like to settle that before the holidays.', 'Could we take half an hour on Monday?'], label: 'Planning', file: 'plan-q1.pdf, 420 KB' },
  { from: 'Harbour House', about: 'Signed contract', at: '09:12', text: ['Hello,', 'The signed contract is attached. The first delivery can go out on 4 January, to the back entrance.', 'Thank you for the quick answer.'], label: 'Customers', file: 'contract.pdf, 1.2 MB' },
  { from: 'Isha Nair', about: 'Payroll is ready', at: 'Mon', text: ['Hi Meera,', 'December is ready to check: 142 people, ₹86.4 lakh. Nothing unusual, three people changed their bank.'], label: 'Payroll', file: 'december.xlsx, 88 KB' },
];

/** Drag the lines between the panels, or press the arrows at the top to fold a side away. */
export default function ResizablePanelsDemo() {
  const [at, setAt] = React.useState(0), mail = mails[at]!;
  return (
    <ResizablePanels
      className="w-full"
      left={<ul className="grid gap-0.5 text-[13px]">{mails.map((m, i) => <li key={m.from}><button type="button" aria-current={i === at || undefined} onClick={() => setAt(i)} className="w-full rounded-md px-2.5 py-2 text-start outline-none hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring aria-[current]:bg-accent"><span className="flex justify-between gap-2"><b className="truncate font-medium">{m.from}</b><span className="text-xs text-muted-foreground">{m.at}</span></span><span className="block truncate text-muted-foreground">{m.about}</span></button></li>)}</ul>}
      center={<article className="px-2 text-sm leading-relaxed"><h3 className="text-base font-semibold">{mail.about}</h3>{mail.text.map((p) => <p key={p} className="mt-3">{p}</p>)}</article>}
      right={<dl className="grid gap-4 text-[13px]"><div><dt className="text-muted-foreground">From</dt><dd className="mt-1 flex items-center gap-2 font-medium"><Avatar name={mail.from} size="sm" />{mail.from}</dd></div><div><dt className="text-muted-foreground">Label</dt><dd className="font-medium">{mail.label}</dd></div><div><dt className="text-muted-foreground">Attached</dt><dd className="font-medium">{mail.file}</dd></div></dl>}
    />
  );
}
