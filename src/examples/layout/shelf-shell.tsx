import * as React from 'react';
import { ShelfShell } from '@/components/ui/shelf-shell';

const pages = [
  { id: 'today', label: 'Today', figure: 9, note: 'Guests who arrive', body: <Rows rows={[['Farah Khan', '2 nights'], ['Tom Dsouza', '1 night'], ['Ira Menon', '5 nights'], ['Sam Bose', '3 nights']]} /> },
  { id: 'rooms', label: 'Rooms', figure: '78%', note: 'Taken tonight', body: <p className="text-8xl font-semibold tracking-[-0.05em]">62<span className="ms-3 text-base font-normal tracking-normal text-muted-foreground">of 80 rooms</span></p> },
  { id: 'clean', label: 'To clean', figure: 14, note: 'Before 3 pm', body: <Rows rows={[['Room 12', 'Second floor'], ['Room 7', 'First floor'], ['Room 21', 'Third floor']]} /> },
  { id: 'bills', label: 'Bills', figure: 3, note: 'Not paid yet', body: <Rows rows={[['Fresh linen', '₹18,400'], ['Garden', '₹6,200'], ['Lift service', '₹11,000']]} /> },
];

function Rows({ rows }: { rows: readonly (readonly [string, string])[] }) {
  return <ul>{rows.map(([a, b]) => <li key={a} className="flex justify-between border-t py-3.5 text-sm"><span className="font-medium">{a}</span><span className="text-muted-foreground">{b}</span></li>)}</ul>;
}

export default function ShelfShellDemo() {
  const [page, setPage] = React.useState('today');
  return <ShelfShell className="h-[32rem] w-full rounded-[2rem]" brand={<span className="text-lg font-semibold tracking-tight">Harbour Inn</span>} pages={pages} value={page} onChange={setPage} />;
}
