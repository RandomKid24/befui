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
