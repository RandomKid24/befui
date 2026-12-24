import { StockCount } from '@/components/ui/stock-count';
import { toast } from '@/components/ui/toast';

const items = [
  { id: 'ITM-40', name: 'Office chair, black', code: '8901234567894', place: 'Rack A1', system: 34, cost: 2900 },
  { id: 'ITM-41', name: 'Foam block, 4 in', code: '8901234500024', place: 'Rack A3', system: 28, cost: 640 },
  { id: 'ITM-42', name: 'Drawer slides', code: '8901234500017', place: 'Rack B1', system: 410, cost: 95 },
  { id: 'ITM-43', name: 'Teak plank, 6 ft', code: '8901234500031', place: 'Yard', system: 90, cost: 1850 },
  { id: 'ITM-44', name: 'Wood glue, 5 kg', code: '8901234500048', place: 'Rack C2', system: 22, cost: 780 },
];

export default function StockCountDemo() {
  return <StockCount items={items} defaultCounted={{ 'ITM-40': { count: 34 }, 'ITM-41': { count: 25, reason: 'Damaged' } }} onSave={(changes) => toast.success(`${changes.length} items changed`)} />;
}
