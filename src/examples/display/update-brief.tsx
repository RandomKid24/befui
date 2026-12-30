import * as React from 'react';
import { Button } from '@/components/ui/button';
import { CalendarIcon, FileTextIcon, UsersIcon } from '@/components/ui/icons';
import { UpdateBrief, UpdateBriefDialog, type UpdateRelease } from '@/components/ui/update-brief';

const releases: UpdateRelease[] = [
  {
    version: 'v3.2.0', date: '18 December 2026', title: 'Leave is easier to ask for and to approve',
    sections: [
      {
        icon: <CalendarIcon />, title: 'Leave',
        note: 'Your old requests and your balance are all still here. Nothing to set up.',
        items: [
          { title: 'See your balance first.', text: 'The form shows how many days you have left before you ask.' },
          { title: 'Half days.', text: 'Choose morning or afternoon.' },
          { title: 'Know who else is away.', text: 'A small calendar shows your team while you pick the dates.' },
        ],
      },
      {
        icon: <UsersIcon />, title: 'For managers',
        items: [
          { title: 'Approve from the list.', text: 'You no longer have to open each request.' },
          { title: 'Reminders.', text: 'You get one message a day, not one for every request.' },
        ],
      },
    ],
  },
  {
    version: 'v3.1.0', date: '2 December 2026', title: 'Payslips you can find',
    sections: [
      {
        icon: <FileTextIcon />, title: 'Payslips',
        items: [
          { title: 'All in one place.', text: 'Every payslip since you joined, sorted by month.' },
          { title: 'Download a whole year.', text: 'One file, ready for your tax return.' },
        ],
      },
    ],
  },
];

export default function UpdateBriefDemo() {
  const [open, setOpen] = React.useState(false);
  return (
    <div className="grid w-full max-w-2xl justify-items-center gap-4">
      <UpdateBrief releases={releases} />
      <Button variant="outline" onClick={() => setOpen(true)}>Open it as a popup</Button>
      <UpdateBriefDialog open={open} onOpenChange={setOpen} releases={releases} />
    </div>
  );
}
