import * as React from 'react';
import { Button } from '@/components/ui/button';
import { ArrowUpIcon } from '@/components/ui/icons';
import { ModelPicker, type Model } from '@/components/ui/model-picker';

const models: Model[] = [
  { id: 'fast', name: 'Swift', description: 'Quick answers for everyday questions.', context: '128K', tags: ['Fast', 'Low cost'] },
  { id: 'balanced', name: 'Balanced', description: 'The default: good at writing, analysis and code.', context: '200K', tags: ['Vision', 'Tools'] },
  { id: 'deep', name: 'Deep', description: 'Slower, for hard problems and long documents.', context: '1M', tags: ['Reasoning', 'Vision', 'Tools'] },
];

export default function ModelPickerDemo() {
  const [id, setId] = React.useState('balanced');
  return (
    <div className="w-full max-w-md rounded-xl border border-input bg-card p-3 shadow-sm">
      <textarea aria-label="Message" rows={2} placeholder="Ask about leave, pay or a policy" className="w-full resize-none bg-transparent px-1 text-sm outline-none placeholder:text-muted-foreground" />
      <div className="flex items-center justify-between"><ModelPicker models={models} value={id} onValueChange={setId} /><Button size="icon-sm" aria-label="Send"><ArrowUpIcon /></Button></div>
    </div>
  );
}
