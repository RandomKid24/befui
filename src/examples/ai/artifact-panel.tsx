import { ArtifactPanel } from '@/components/ui/artifact-panel';

const slip = [['Basic pay', '₹62,000'], ['House rent', '₹24,800'], ['Travel', '₹3,200'], ['Tax', '−₹8,450']];
const code = `export function Payslip({ name, month, rows, total }) {
  return (
    <section>
      <p>{month}</p>
      <h1>{name}</h1>
      <dl>
        {rows.map(([label, amount]) => (
          <div key={label}><dt>{label}</dt><dd>{amount}</dd></div>
        ))}
      </dl>
      <strong>{total}</strong>
    </section>
  );
}
`;

export default function ArtifactPanelDemo() {
  return (
    <ArtifactPanel className="h-[26rem] w-full max-w-xl" title="Payslip" language="tsx" filename="payslip.tsx" code={code}>
      <section className="mx-auto max-w-sm text-sm">
        <p className="text-muted-foreground">December 2026</p>
        <h1 className="text-2xl font-semibold tracking-tight">Aarav Mehta</h1>
        <dl className="mt-4 divide-y border-y">{slip.map(([label, amount]) => <div key={label} className="flex justify-between py-2.5"><dt className="text-muted-foreground">{label}</dt><dd className="tabular-nums">{amount}</dd></div>)}</dl>
        <p className="mt-3 flex items-baseline justify-between font-medium">You get <span className="text-2xl font-semibold tabular-nums">₹81,550</span></p>
      </section>
    </ArtifactPanel>
  );
}
