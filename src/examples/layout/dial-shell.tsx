import * as React from 'react';
import { besideDial, DialShell } from '@/components/ui/dial-shell';

const days = [
  { id: 'mon', label: 'Monday', jobs: ['Fix the lift', 'Paint room 12', 'Order linen'] }, { id: 'tue', label: 'Tuesday', jobs: ['Check the boiler', 'Meet the baker'] },
  { id: 'wed', label: 'Wednesday', jobs: ['Garden day', 'New menu', 'Staff photo', 'Pay bills'] }, { id: 'thu', label: 'Thursday', jobs: ['Clean the pool'] },
  { id: 'fri', label: 'Friday', jobs: ['Wedding set-up', 'Flowers', 'Extra beds', 'Sound check', 'Late dinner'] }, { id: 'sat', label: 'Saturday', jobs: ['Wedding', 'Breakfast for 60'] },
];

export default function DialShellDemo() {
  const [day, setDay] = React.useState('wed'), jobs = days.find((d) => d.id === day)!.jobs;
  return (
    <DialShell className="h-[36rem] w-full rounded-[2rem]" label="Days" brand={<span className="text-lg font-semibold tracking-tight">Harbour Inn</span>}
      items={days.map((d) => ({ id: d.id, label: d.label, count: d.jobs.length }))} value={day} onChange={setDay}>
      <ul key={day} className="flex min-h-full flex-col justify-center px-4 @3xl/dial:pe-8 @3xl/dial:ps-0">
        {jobs.map((j, i) => <li key={j} className="flex h-16 items-center @3xl/dial:ms-(--in)" style={{ '--in': `${besideDial((i - (jobs.length - 1) / 2) * 4) + 1.25}rem` } as React.CSSProperties}><span className="flex h-13 w-full items-center rounded-full bg-secondary px-6 text-sm font-medium">{j}</span></li>)}
      </ul>
    </DialShell>
  );
}
