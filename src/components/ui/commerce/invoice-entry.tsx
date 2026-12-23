'use client';

import * as React from 'react';
import { AmountWords } from '@/components/ui/amount-words';
import { Button } from '@/components/ui/button';
import { EntryLines, EntryNumber, EntryText } from '@/components/ui/entry-lines';
import { formatCurrency } from '@/components/ui/format';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { cn } from '@/lib/utils';

export interface GstParty { name: string; gstin?: string; state: string }
/** Something you sell. `gst` is the rate in percent. */
export interface GstItem { name: string; hsn: string; unit: string; rate: number; gst: number }
/** `off` is a discount in percent. */
export interface GstLine { id: string; item: string; hsn: string; qty: number; unit: string; rate: number; off: number; gst: number }
export interface GstInvoice { number: string; date: string; customer: GstParty; lines: GstLine[] }

/** The first two digits of a GSTIN. */
export const GST_STATES: Record<string, string> = { '01': 'Jammu and Kashmir', '02': 'Himachal Pradesh', '03': 'Punjab', '04': 'Chandigarh', '05': 'Uttarakhand', '06': 'Haryana', '07': 'Delhi', '08': 'Rajasthan', '09': 'Uttar Pradesh', 10: 'Bihar', 11: 'Sikkim', 12: 'Arunachal Pradesh', 13: 'Nagaland', 14: 'Manipur', 15: 'Mizoram', 16: 'Tripura', 17: 'Meghalaya', 18: 'Assam', 19: 'West Bengal', 20: 'Jharkhand', 21: 'Odisha', 22: 'Chhattisgarh', 23: 'Madhya Pradesh', 24: 'Gujarat', 26: 'Dadra and Nagar Haveli and Daman and Diu', 27: 'Maharashtra', 29: 'Karnataka', 30: 'Goa', 31: 'Lakshadweep', 32: 'Kerala', 33: 'Tamil Nadu', 34: 'Puducherry', 35: 'Andaman and Nicobar Islands', 36: 'Telangana', 37: 'Andhra Pradesh', 38: 'Ladakh' };
const STATES = Object.values(GST_STATES).sort();
const RATES = [0, 5, 12, 18, 28, 40];
const paise = (n: number) => Math.round((n + Number.EPSILON) * 100) / 100;

/** Whether a GSTIN is well formed and its last character, the check digit, is right; and the state it belongs to. It does not ask the GST portal. */
export function checkGstin(gstin: string) {
  const chars = '0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ', id = gstin.trim().toUpperCase();
  const sum = [...id.slice(0, 14)].reduce((a, c, i) => { const n = chars.indexOf(c) * (i % 2 ? 2 : 1); return a + Math.floor(n / 36) + (n % 36); }, 0);
  return { ok: /^\d{2}[A-Z]{5}\d{4}[A-Z][1-9A-Z]Z[0-9A-Z]$/.test(id) && !!GST_STATES[id.slice(0, 2)] && id[14] === chars[(36 - (sum % 36)) % 36], state: GST_STATES[id.slice(0, 2)] };
}

export const lineTotal = (l: Pick<GstLine, 'qty' | 'rate' | 'off'>) => paise(l.qty * l.rate * (1 - l.off / 100));

/** Tax for each rate: half CGST and half SGST inside your own state, IGST to any other. The total is rounded to a full rupee, and `round` is what that added. */
export function gstTotals(lines: readonly GstLine[], from: string, to: string) {
  const local = from === to, taxable = paise(lines.reduce((a, l) => a + lineTotal(l), 0));
  const taxes = [...new Set(lines.filter((l) => lineTotal(l) > 0 && l.gst > 0).map((l) => l.gst))].sort((a, b) => a - b).map((rate) => {
    const on = paise(lines.filter((l) => l.gst === rate).reduce((a, l) => a + lineTotal(l), 0)), half = local ? paise((on * rate) / 200) : 0;
    return { rate, on, cgst: half, sgst: half, igst: local ? 0 : paise((on * rate) / 100) };
  });
  const tax = paise(taxes.reduce((a, t) => a + t.cgst + t.sgst + t.igst, 0)), exact = paise(taxable + tax), total = Math.round(exact);
  return { local, taxable, taxes, tax, round: paise(total - exact), total };
}

/** What still stops the bill from being saved, or nothing. */
export function invoiceProblem(v: GstInvoice) {
  if (!v.customer.name.trim()) return 'Choose a customer';
  if (v.customer.gstin && !checkGstin(v.customer.gstin).ok) return 'The GSTIN has a mistake in it';
  if (v.customer.gstin && checkGstin(v.customer.gstin).state !== v.customer.state) return `This GSTIN belongs to ${checkGstin(v.customer.gstin).state}`;
  if (!v.number.trim()) return 'Give the bill a number';
  const used = v.lines.filter((l) => l.item.trim() || l.rate);
  if (!used.length) return 'Add what you sold';
  for (const l of used) { const n = v.lines.indexOf(l) + 1; if (!l.item.trim()) return `Name the item on line ${n}`; if (!/^\d{4}(\d{2}){0,2}$/.test(l.hsn)) return `Line ${n} needs an HSN code of 4, 6 or 8 digits`; if (!l.qty) return `How many on line ${n}?`; if (!l.rate) return `Line ${n} has no rate`; }
}

const blankLine = (): GstLine => ({ id: Math.random().toString(36).slice(2), item: '', hsn: '', qty: 1, unit: 'Nos', rate: 0, off: 0, gst: 18 });
const Row = ({ label, value, className }: { label: React.ReactNode; value: number; className?: string }) => <div className={cn('flex justify-between gap-6', className)}><dt className="text-muted-foreground">{label}</dt><dd className="tabular-nums">{formatCurrency(value, { decimals: 2 })}</dd></div>;

/**
 * Type a GST bill: pick a customer and the state follows from the GSTIN, pick an item and the HSN code, unit, rate and tax fill in.
 * It works out CGST and SGST or IGST, rounds the total and writes it in words. `onSave` gets the bill without its empty lines.
 */
export function InvoiceEntry({ state, items = [], customers = [], defaultValue, onSave, saveLabel = 'Save the bill', className }: {
  /** Your own state. */
  state: string; items?: readonly GstItem[]; customers?: readonly GstParty[];
  defaultValue?: Partial<GstInvoice>;
  onSave?: (invoice: GstInvoice, totals: ReturnType<typeof gstTotals>) => void; saveLabel?: string; className?: string;
}) {
  const [v, setV] = React.useState<GstInvoice>(() => ({ number: '', date: '', customer: { name: '', state }, lines: [blankLine()], ...defaultValue }));
  React.useEffect(() => setV((x) => (x.date ? x : { ...x, date: new Date().toLocaleDateString('en-CA') })), []); // here, because a server may be in another time zone
  const [tried, setTried] = React.useState(false);
  const id = React.useId();
  const set = (patch: Partial<GstInvoice>) => setV((x) => ({ ...x, ...patch })), who = (patch: Partial<GstParty>) => set({ customer: { ...v.customer, ...patch } });
  const sum = gstTotals(v.lines, state, v.customer.state), problem = invoiceProblem(v), gstin = v.customer.gstin ? checkGstin(v.customer.gstin) : undefined;
  const field = 'grid min-w-0 gap-1.5 text-xs font-medium text-muted-foreground [&_input]:text-foreground [&_input]:font-normal';
  return (
    <form
      className={cn('@container/bill w-full text-foreground', className)} noValidate
      onSubmit={(e) => { e.preventDefault(); setTried(true); if (!problem) onSave?.({ ...v, lines: v.lines.filter((l) => l.item.trim()) }, sum); }}
    >
      <div className="grid gap-4 @lg/bill:grid-cols-6 @lg/bill:*:col-span-2 @lg/bill:[&>:nth-child(-n+2)]:col-span-3">
        <div className={field}><label htmlFor={`${id}-name`}>Customer</label>
          <Input id={`${id}-name`} list={`${id}-who`} autoComplete="off" value={v.customer.name} aria-invalid={(tried && !v.customer.name.trim()) || undefined} onChange={(e) => { const known = customers.find((c) => c.name === e.target.value); if (known) set({ customer: { ...known } }); else who({ name: e.target.value }); }} />
          <datalist id={`${id}-who`}>{customers.map((c) => <option key={c.name} value={c.name}>{c.state}</option>)}</datalist>
        </div>
        <label className={field}>GSTIN
          <Input value={v.customer.gstin ?? ''} maxLength={15} autoComplete="off" spellCheck={false} className="uppercase" aria-invalid={(v.customer.gstin?.length === 15 || tried) && gstin && !gstin.ok ? true : undefined}
            onChange={(e) => { const next = e.target.value.toUpperCase().trim(), found = checkGstin(next); who({ gstin: next || undefined, ...(found.ok && { state: found.state! }) }); }} />
        </label>
        <div className={field}><span id={`${id}-state`}>Goes to</span>
          <Select value={v.customer.state} onValueChange={(s) => who({ state: s })}><SelectTrigger aria-labelledby={`${id}-state`} className="font-normal text-foreground"><SelectValue /></SelectTrigger><SelectContent>{STATES.map((s) => <SelectItem key={s} value={s}>{s}</SelectItem>)}</SelectContent></Select>
        </div>
        <label className={field}>Bill number<Input value={v.number} autoComplete="off" onChange={(e) => set({ number: e.target.value })} /></label>
        <label className={field}>Date<Input type="date" value={v.date} onChange={(e) => set({ date: e.target.value })} /></label>
      </div>

      <EntryLines
        className="mt-8" label="What you sold" lines={v.lines} onLinesChange={(lines) => set({ lines })} blank={blankLine}
        columns={[
          { key: 'item', label: 'Item', width: 'minmax(8.5rem, 1fr)', cell: (l, put, f) => <EntryText {...f} value={l.item} options={items.map((i) => i.name)} onChange={(e) => { const known = items.find((i) => i.name === e.target.value); put(known ? { item: known.name, hsn: known.hsn, unit: known.unit, rate: known.rate, gst: known.gst } : { item: e.target.value }); }} /> },
          { key: 'hsn', label: 'HSN', width: 'minmax(4.25rem, 5.25rem)', cell: (l, put, f) => <EntryText {...f} value={l.hsn} inputMode="numeric" maxLength={8} aria-invalid={(tried && !!l.item && !/^\d{4}(\d{2}){0,2}$/.test(l.hsn)) || undefined} onChange={(e) => put({ hsn: e.target.value.replace(/\D/g, '') })} /> },
          { key: 'qty', label: 'Quantity', width: 'minmax(5rem, 6rem)', end: true, cell: (l, put, f) => <span className="flex items-center"><EntryNumber {...f} value={l.qty} onValueChange={(qty) => put({ qty })} /><span className="w-8 shrink-0 text-start text-xs text-muted-foreground">{l.unit}</span></span> },
          { key: 'rate', label: 'Rate', width: 'minmax(4.5rem, 6rem)', end: true, cell: (l, put, f) => <EntryNumber {...f} value={l.rate} onValueChange={(rate) => put({ rate })} /> },
          { key: 'off', label: 'Less %', width: '3.5rem', end: true, cell: (l, put, f) => <EntryNumber {...f} max={100} value={l.off} onValueChange={(off) => put({ off })} /> },
          { key: 'gst', label: 'GST', width: '4rem', end: true, cell: (l, put, f) => <select {...f} value={l.gst} onChange={(e) => put({ gst: Number(e.target.value) })} className="h-9 w-full rounded-md border border-transparent bg-transparent px-1 text-end text-sm tabular-nums outline-none hover:border-input focus:border-ring focus:ring-3 focus:ring-ring/15 @max-2xl/lines:border-input">{[...new Set([...RATES, l.gst])].sort((a, b) => a - b).map((r) => <option key={r} value={r} className="bg-background">{r}%</option>)}</select> },
          { key: 'amount', label: 'Amount', width: 'minmax(6.25rem, 8rem)', end: true, cell: (l) => <span className="block px-2 py-2 text-sm font-medium tabular-nums">{formatCurrency(lineTotal(l), { decimals: 2 })}</span> },
        ]}
      />

      <div className="mt-8 grid items-start gap-8 @2xl/bill:grid-cols-[minmax(0,1fr)_20rem]">
        <AmountWords value={sum.total} className="@max-2xl/bill:order-2" />
        <div>
          <dl className="grid gap-2 text-sm">
            <Row label="Before tax" value={sum.taxable} />
            {sum.taxes.map((t) => (sum.local ? <React.Fragment key={t.rate}><Row label={`CGST ${t.rate / 2}%`} value={t.cgst} /><Row label={`SGST ${t.rate / 2}%`} value={t.sgst} /></React.Fragment> : <Row key={t.rate} label={`IGST ${t.rate}%`} value={t.igst} />))}
            {sum.round !== 0 && <Row label="Rounding" value={sum.round} />}
            <div className="mt-1 flex items-baseline justify-between gap-6 border-t pt-3"><dt className="font-medium">Total</dt><dd className="text-2xl font-semibold tracking-tight tabular-nums">{formatCurrency(sum.total)}</dd></div>
          </dl>
          <Button type="submit" className="mt-5 w-full">{saveLabel}</Button>
          <p role="status" className="mt-2 min-h-5 text-center text-xs text-destructive">{tried ? problem : ''}</p>
        </div>
      </div>
    </form>
  );
}
