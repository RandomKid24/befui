import { toast } from '@/components/ui/toast';
import { UpdateBrief } from '@/components/ui/update-brief';

export default function UpdateBriefDemo() {
  return (
    <UpdateBrief
      className="mx-auto max-w-4xl"
      title="January update"
      live="2027-01-10"
      today="2027-01-05"
      notice="From 22:00 to 23:30 you can look things up but not save. Questions: help desk, extension 204."
      onRead={() => toast.success('Saved. Thank you.')}
      tasks={[
        { id: 'drafts', area: 'Accounts', text: 'Post or delete draft journal entries', why: 'Drafts from before the update cannot be posted after it.', owner: 'Meera Nair', due: '2027-01-08' },
        { id: 'count', area: 'Stock', text: 'Finish open stock counts', why: 'An open count is cancelled and has to be started again.', owner: 'Imran Shaikh', due: '2027-01-04' },
        { id: 'bank', area: 'Payroll', text: 'Check the bank details of new staff', owner: 'Asha Rao', due: '2027-01-07', done: true },
      ]}
      changes={[
        { id: 'inv', area: 'Accounts', screen: 'Purchase invoice', was: 'You type the tax for every line.', now: 'Tax fills in from the supplier and the item. You can still change it.' },
        { id: 'pay', area: 'Accounts', screen: 'Payment run', was: 'One person can create and release a payment.', now: 'Payments above ₹50,000 need a second person to release them.', rollout: 'setup' },
        { id: 'trf', area: 'Stock', screen: 'Stock transfer', was: 'Stock leaves one store and arrives in the other at once.', now: 'It shows as "On the way" until the other store accepts it.' },
        { id: 'slip', area: 'Payroll', screen: 'Payslips', now: 'Everyone can download their own payslip from their profile.' },
      ]}
    />
  );
}
