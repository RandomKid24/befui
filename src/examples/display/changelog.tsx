import { Changelog } from '@/components/ui/changelog';
import { Switch } from '@/components/ui/switch';

const reminders = [
  ['3 days before', 'A friendly note with the invoice attached', true],
  ['On the due date', 'The amount and a link to pay', true],
  ['7 days late', 'A firmer note, with a copy to you', false],
] as const;

/** The new thing itself, working, instead of a picture of it. */
const Reminders = () => (
  <ul className="divide-y rounded-lg border bg-card">
    {reminders.map(([when, what, on]) => (
      <li key={when} className="flex items-center gap-4 px-4 py-3">
        <div className="min-w-0 flex-1">
          <p className="text-sm font-medium">{when}</p>
          <p className="text-[13px] text-muted-foreground">{what}</p>
        </div>
        <Switch defaultChecked={on} aria-label={`Remind ${when.toLowerCase()}`} />
      </li>
    ))}
  </ul>
);

export default function ChangelogDemo() {
  return (
    <Changelog
      className="mx-auto max-w-3xl"
      seen="2.3.1"
      releases={[
        {
          version: '2.4.0', date: '18 Dec 2026', title: 'Reminders that send themselves',
          summary: 'Pick when a customer hears from you. Reminders stop the moment the invoice is paid.',
          media: <Reminders />,
          changes: [
            { type: 'new', text: 'Payment reminders: before, on and after the due date, for all customers or one.' },
            { type: 'improved', text: 'The invoice list shows when the last reminder went out.' },
            { type: 'fixed', text: 'A part payment no longer marks the whole invoice as paid.' },
          ],
        },
        {
          version: '2.3.1', date: '2 Dec 2026', title: 'Exports your accountant can open',
          changes: [
            { type: 'fixed', text: 'Dates in a `.csv` export follow your region.' },
            { type: 'fixed', text: 'Credit notes are included in the monthly total.' },
          ],
        },
        {
          version: '2.3.0', date: '20 Nov 2026', title: 'One customer, many addresses',
          changes: [
            { type: 'new', text: 'Delivery addresses: save as many as you need and choose one on each invoice.' },
            { type: 'removed', text: 'The old address field. What you had there is now the billing address.' },
          ],
        },
      ]}
    />
  );
}
