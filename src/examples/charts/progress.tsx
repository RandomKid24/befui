import { Progress } from '@/components/ui/progress';

const bars = [
  { label: 'Uploading photos', value: 64, note: '64%' },
  { label: 'Tasks done', value: 88, note: '22 of 25', tone: 'success' },
  { label: 'Storage', value: 82, note: '82 of 100 GB', tone: 'warning' },
  { label: 'Battery', value: 15, note: '15% left', tone: 'danger' },
] as const;

export default function ProgressDemo() {
  return (
    <div className="grid w-full max-w-md gap-5">
      {bars.map((b) => (
        <div key={b.label} className="grid gap-2">
          <p className="flex justify-between text-sm"><span className="font-medium">{b.label}</span><span className="text-muted-foreground tabular-nums">{b.note}</span></p>
          <Progress value={b.value} tone={'tone' in b ? b.tone : undefined} aria-label={b.label} />
        </div>
      ))}
    </div>
  );
}
