import { BudgetBars } from '@/components/ui/budget-bars';

/** Under budget is blue, close is amber, past it is red with a hatched overflow and a tick where the budget was. */
export default function BudgetBarsDemo() {
  return (
    <BudgetBars
      className="w-[36rem] max-w-full"
      items={[
        { label: 'Space booking', spent: 70000, budget: 3650000 },
        { label: 'Stall design', spent: 10000, budget: 111000 },
        { label: 'Local travel', spent: 100000, budget: 111000 },
        { label: 'Banner design', spent: 112000, budget: 111000 },
        { label: 'Gifting', spent: 170000, budget: 111000 },
        { label: 'Machine transportation', spent: 111111, budget: 10000 },
        { label: 'Travel', spent: 10000000, budget: 111000 },
      ]}
    />
  );
}
