import { toast } from '@/components/ui/toast';
import { Fab } from '@/components/ui/fab';
import { EditIcon, FileIcon, PlusIcon, UsersIcon } from '@/components/ui/icons';

const notes = [['Hiring plan', 'Two designers, one for Pune'], ['Office move', 'Boxes arrive on 4 January'], ['Laptop list', '9 to replace this year'], ['Offsite', 'Ask Diya about the dates']];

/** Press the round button for more choices. The wide one does one thing. */
export default function FabDemo() {
  return (
    <div className="relative h-[21rem] w-full max-w-sm overflow-hidden rounded-xl border bg-card">
      <ul className="divide-y text-[13px]">{notes.map(([title, note]) => <li key={title} className="px-4 py-3"><b className="block font-medium">{title}</b><span className="text-muted-foreground">{note}</span></li>)}</ul>
      <Fab
        className="absolute bottom-4 end-4"
        actions={[
          { label: 'New employee', icon: <UsersIcon />, onClick: () => toast.info('New employee') },
          { label: 'New document', icon: <FileIcon />, onClick: () => toast.info('New document') },
          { label: 'Quick note', icon: <EditIcon />, onClick: () => toast.info('Quick note') },
        ]}
      />
      <Fab className="absolute bottom-4 start-4" icon={<PlusIcon />} label="Compose" onClick={() => toast.success('Compose')} />
    </div>
  );
}
