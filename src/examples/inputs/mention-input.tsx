import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { MentionInput } from '@/components/ui/mention-input';

const people = [
  { id: '1', name: 'Aarav', role: 'Engineering' },
  { id: '2', name: 'Diya', role: 'Design' },
  { id: '3', name: 'Rohan', role: 'Sales' },
  { id: '4', name: 'Isha', role: 'People Ops' },
  { id: '5', name: 'Kabir', role: 'Finance' },
];

export default function MentionInputDemo() {
  const [text, setText] = React.useState('I can, together with @');
  return (
    <div className="w-full max-w-md pb-40">
      <div className="mb-4 flex gap-3 text-sm"><Avatar name="Meera Iyer" /><p><b className="font-medium">Meera Iyer</b> <span className="text-xs text-muted-foreground">10 minutes ago</span><br />Who can check the new offer letter before it goes out?</p></div>
      <MentionInput value={text} onChange={setText} people={people} />
      <p className="mt-2 px-1 text-xs text-muted-foreground">Type @ then a name. Arrow keys and Enter pick.</p>
    </div>
  );
}
