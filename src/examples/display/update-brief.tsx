import * as React from 'react';
import { Button } from '@/components/ui/button';
import { UpdateBrief } from '@/components/ui/update-brief';

/** The new thing itself, small: tax that is already there. */
const Invoice = () => (
  <dl className="grid grid-cols-[1fr_auto] gap-y-2 rounded-lg bg-primary/10 p-5 text-[15px] tabular-nums">
    <dt>Teak planks, 40</dt><dd className="text-end">₹74,000</dd>
    <dt className="font-medium text-primary">Tax, filled in for you</dt><dd className="text-end font-medium text-primary">₹13,320</dd>
    <dt className="border-t border-primary/30 pt-2 font-semibold">Total</dt><dd className="border-t border-primary/30 pt-2 text-end font-semibold">₹87,320</dd>
  </dl>
);

export default function UpdateBriefDemo() {
  const [open, setOpen] = React.useState(true);
  if (!open) return <Button variant="outline" onClick={() => setOpen(true)}>What's new</Button>;
  return (
    <UpdateBrief
      date="Sunday 10 January"
      media={<Invoice />}
      items={[
        { title: 'Invoices', text: 'Tax fills in by itself. You can still change it.' },
        { title: 'Stock transfers', text: 'See what is on the way to your store.' },
        { title: 'Payslips', text: 'Download yours from your profile.' },
      ]}
      todo={<span><strong className="font-semibold">Before Sunday:</strong> finish your open stock counts.</span>}
      onDone={() => setOpen(false)}
    />
  );
}
