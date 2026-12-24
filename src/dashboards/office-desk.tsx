'use client';

import * as React from 'react';
import { Avatar } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { dayGap, dayPlus, formatCurrency, formatDay, plural } from '@/components/ui/format';
import { AlertIcon, BoxIcon, CheckIcon, ClockIcon, HomeIcon, ReceiptIcon, ShoppingBagIcon, TruckIcon, UsersIcon } from '@/components/ui/icons';
import { TabsShell, type TabPage, type TabsState } from '@/components/ui/tabs-shell';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Toaster, toast } from '@/components/ui/toast';
import { cn } from '@/lib/utils';

export interface DeskItem { id: string; name: string; unit: string; stock: number; /** On its way from the supplier. */ coming?: number; price: number }
export interface DeskCustomer { id: string; name: string; person: string; phone: string }
export interface DeskOrder { id: string; customer: string; day: string; /** Day it was promised for. */ due: string; lines: readonly { item: string; qty: number }[]; sent?: boolean }
export interface DeskBill { id: string; customer: string; order?: string; due: string; amount: number; paid: number }
export interface OfficeDeskData { name: string; user: string; today: string; items: readonly DeskItem[]; customers: readonly DeskCustomer[]; orders: readonly DeskOrder[]; bills: readonly DeskBill[] }
export type OfficeDeskAct = { kind: 'send'; order: string } | { kind: 'restock'; item: string; qty: number } | { kind: 'paid'; bill: string; amount: number };

/** What each open order can get from the shelf, first promised first served. `short` is what is still missing. */
export function share(items: readonly DeskItem[], orders: readonly DeskOrder[]) {
  const left = new Map(items.map((i) => [i.id, i.stock])), out = new Map<string, { item: string; qty: number; got: number; short: number }[]>();
  for (const o of orders.filter((x) => !x.sent).sort((a, b) => (a.due < b.due ? -1 : a.due > b.due ? 1 : 0))) {
    out.set(o.id, o.lines.map((l) => { const have = left.get(l.item) ?? 0, got = Math.min(have, l.qty); left.set(l.item, have - got); return { ...l, got, short: l.qty - got }; }));
  }
  return { of: out, left };
}

const money = (n: number) => formatCurrency(n, { decimals: 0 }), brief = (n: number) => formatCurrency(Math.round(n), { compact: true }), sum = (xs: readonly number[]) => xs.reduce((a, b) => a + b, 0);
const link = 'rounded font-medium text-primary underline-offset-4 outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring';
const row = 'flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-start outline-none transition-colors hover:bg-secondary focus-visible:ring-2 focus-visible:ring-ring';

/** A page inside a tab: its title, one line about it, the button that matters and the rest. */
function Page({ title, note, act, children }: { title: React.ReactNode; note?: React.ReactNode; act?: React.ReactNode; children: React.ReactNode }) {
  return <div className="mx-auto grid max-w-5xl grid-cols-1 gap-6 p-5 @2xl/page:p-8"><header className="flex flex-wrap items-start justify-between gap-3"><div className="min-w-0"><h1 className="text-2xl font-semibold tracking-tight">{title}</h1>{note && <p className="mt-1 text-[13px] text-muted-foreground">{note}</p>}</div>{act}</header>{children}</div>;
}
const Part = ({ title, more, children }: { title: string; more?: React.ReactNode; children: React.ReactNode }) => <section aria-label={title} className="min-w-0"><div className="mb-1 flex items-baseline justify-between gap-3"><h2 className="text-[15px] font-semibold tracking-tight">{title}</h2>{more && <span className="text-xs text-muted-foreground">{more}</span>}</div>{children}</section>;
const None = ({ children }: { children: React.ReactNode }) => <p className="rounded-2xl bg-secondary px-4 py-6 text-center text-[13px] text-muted-foreground">{children}</p>;

/**
 * The desk of a small trading company. Every order, bill, item and customer opens in a tab, and two of them can stand side by side: see an order wait for an item,
 * open the item next to it, order more, and watch the order get its goods. One set of records, so both sides always agree.
 */
export default function OfficeDesk({ data: given, tabs, onTabs, onAct, className = 'h-[max(38rem,min(60rem,100dvh-2.5rem))] rounded-[1.75rem]' }: {
  data?: OfficeDeskData;
  /** The open pages. Save them, and people find their desk as they left it. */
  tabs?: TabsState;
  onTabs?: (next: TabsState) => void;
  onAct?: (act: OfficeDeskAct) => void;
  className?: string;
}) {
  const [demo] = React.useState(() => given ?? demoData(new Date().toISOString().slice(0, 10))), data = given ?? demo, today = data.today;
  const [own, setOwn] = React.useState<TabsState>(() => { const of = share(data.items, data.orders).of, o = [...of.keys()].find((id) => of.get(id)!.some((l) => l.short)) ?? [...of.keys()][0]; return o ? { open: ['today', `order:${o}`, 'orders', 'bills'], active: 'today', beside: `order:${o}` } : { open: ['today', 'orders', 'bills'], active: 'today' }; }), state = tabs ?? own;
  const [sent, setSent] = React.useState<ReadonlySet<string>>(new Set()), [came, setCame] = React.useState<Readonly<Record<string, number>>>({}), [paid, setPaid] = React.useState<Readonly<Record<string, number>>>({});

  const gone = (id: string) => sum(data.orders.filter((o) => sent.has(o.id) && !o.sent).flatMap((o) => o.lines.filter((l) => l.item === id).map((l) => l.qty)));
  const items = data.items.map((i) => ({ ...i, stock: i.stock + (came[i.id] ?? 0) - gone(i.id) })), orders = data.orders.map((o) => ({ ...o, sent: o.sent || sent.has(o.id) })), bills = data.bills.map((b) => ({ ...b, paid: b.paid + (paid[b.id] ?? 0) }));
  const item = (id: string) => items.find((i) => i.id === id), customer = (id: string) => data.customers.find((c) => c.id === id), who = (id: string) => customer(id)?.name ?? id, thing = (id: string) => item(id)?.name ?? id;
  const shelf = share(items, orders), worth = (o: DeskOrder) => sum(o.lines.map((l) => l.qty * (item(l.item)?.price ?? 0)));
  const waits = (o: DeskOrder) => (shelf.of.get(o.id) ?? []).filter((l) => l.short), open = orders.filter((o) => !o.sent).sort((a, b) => (a.due < b.due ? -1 : 1)), stuck = open.filter((o) => waits(o).length), ready = open.filter((o) => !waits(o).length);
  const owed = bills.filter((b) => b.paid < b.amount).sort((a, b) => (a.due < b.due ? -1 : 1)), late = owed.filter((b) => b.due < today), rest = (b: DeskBill) => b.amount - b.paid;
  const when = (day: string) => { const n = dayGap(today, day); return n < 0 ? `${plural(-n, 'day')} late` : n === 0 ? 'today' : n === 1 ? 'tomorrow' : formatDay(day); };

  const send = (o: DeskOrder) => { setSent(new Set([...sent, o.id])); onAct?.({ kind: 'send', order: o.id }); toast.success(`${o.id} is on its way to ${who(o.customer)}`); };
  const restock = (id: string, qty: number) => { setCame({ ...came, [id]: (came[id] ?? 0) + qty }); onAct?.({ kind: 'restock', item: id, qty }); toast.success(`${plural(qty, item(id)?.unit ?? 'piece')} of ${thing(id)} put on the shelf`); };
  const settle = (b: DeskBill) => { const amount = rest(b); setPaid({ ...paid, [b.id]: (paid[b.id] ?? 0) + amount }); onAct?.({ kind: 'paid', bill: b.id, amount }); toast.success(`${money(amount)} received for ${b.id}`); };

  const state1 = (o: (typeof orders)[number]) => (o.sent ? <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground"><TruckIcon className="size-3.5" />Sent</span> : waits(o).length ? <span className="inline-flex items-center gap-1.5 text-xs font-medium text-warning"><AlertIcon className="size-3.5" />Waits for goods</span> : <span className="inline-flex items-center gap-1.5 text-xs font-medium text-success"><CheckIcon className="size-3.5" />Ready to send</span>);
  const orderRows = (list: typeof orders, go: (id: string) => void, named = true) => <ul className="-mx-3">{list.map((o) => <li key={o.id}><button type="button" onClick={() => go(`order:${o.id}`)} className={row}><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{named ? who(o.customer) : o.id}</span><span className="block truncate text-xs text-muted-foreground">{named && `${o.id}, `}{o.lines.map((l) => thing(l.item)).join(', ')}</span></span><span className="hidden w-32 shrink-0 @lg/page:block">{state1(o)}</span><span className="w-24 shrink-0 text-end"><span className="block text-sm font-semibold tabular-nums">{brief(worth(o))}</span><span className={cn('block text-xs', !o.sent && o.due < today ? 'font-medium text-destructive' : 'text-muted-foreground')}>{o.sent ? formatDay(o.day) : when(o.due)}</span></span></button></li>)}</ul>;
  const billRows = (list: typeof bills, go: (id: string) => void) => <ul className="-mx-3">{list.map((b) => <li key={b.id}><button type="button" onClick={() => go(`bill:${b.id}`)} className={row}><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{who(b.customer)}</span><span className="block text-xs text-muted-foreground">{b.id}</span></span><span className="text-end"><span className="block text-sm font-semibold tabular-nums">{money(rest(b) || b.amount)}</span><span className={cn('block text-xs', !rest(b) ? 'text-success' : b.due < today ? 'font-medium text-destructive' : 'text-muted-foreground')}>{rest(b) ? when(b.due) : 'Paid'}</span></span></button></li>)}</ul>;

  const days = Array.from({ length: 14 }, (_, i) => dayPlus(today, i)).map((day) => ({ day, orders: open.filter((o) => (day === today ? o.due <= day : o.due === day)), bills: owed.filter((b) => (day === today ? b.due <= day : b.due === day)) })), high = Math.max(1, ...days.map((d) => sum(d.bills.map(rest))));

  const pages: Readonly<Record<string, TabPage>> = {
    today: { label: 'Today', icon: <HomeIcon />, body: (go, beside) => (
      <Page title={stuck.length ? `${plural(stuck.length, 'order waits', 'orders wait')} for goods` : ready.length ? 'Everything can go out' : 'Nothing left to send'} note={`${formatDay(today, { weekday: 'long', day: 'numeric', month: 'long' })}. ${owed.length ? `${money(sum(owed.map(rest)))} still to come in${late.length ? `, ${brief(sum(late.map(rest)))} of it late` : ''}.` : 'Every bill is paid.'}`}>
        <section aria-label="The next two weeks" className="-mx-1 overflow-x-auto px-1 pb-1 [scrollbar-width:thin]">
          {/* money above the line, vans below it */}
          <ol className="grid min-w-[40rem] grid-cols-14 gap-1">{days.map((d) => { const due = sum(d.bills.map(rest)), first = d.day === today; return (
            <li key={d.day} className="flex min-w-0 flex-col items-stretch">
              <span className="flex h-24 flex-col justify-end">{due > 0 && <><span className="mb-1 truncate text-center text-[11px] font-medium tabular-nums">{brief(due)}</span><button type="button" title={d.bills.map((b) => who(b.customer)).join(', ')} aria-label={`${money(due)} due ${first ? 'by today' : formatDay(d.day)}`} onClick={() => go(d.bills.length === 1 ? `bill:${d.bills[0]!.id}` : 'bills')} className={cn('min-h-2 rounded-lg outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', first ? 'bg-primary hover:bg-primary/85' : 'bg-primary/25 hover:bg-primary/45')} style={{ height: `${(due / high) * 72}%` }} /></>}</span>
              <span className={cn('my-1.5 rounded-lg py-1 text-center text-[11px] leading-4', first ? 'bg-foreground font-medium text-background' : 'text-muted-foreground')}>{first ? 'Today' : formatDay(d.day, { weekday: 'short' })}<br />{formatDay(d.day, { day: 'numeric' })}</span>
              <span className="grid content-start gap-1">{d.orders.map((o) => <button key={o.id} type="button" title={who(o.customer)} aria-label={`${o.id} for ${who(o.customer)}, ${waits(o).length ? 'waits for goods' : 'ready'}`} onClick={() => go(`order:${o.id}`)} className={cn('grid h-7 place-items-center rounded-lg outline-none transition-colors focus-visible:ring-2 focus-visible:ring-ring', waits(o).length ? 'bg-warning/15 text-warning hover:bg-warning/25' : 'bg-success/12 text-success hover:bg-success/20')}>{waits(o).length ? <ClockIcon className="size-3.5" /> : <TruckIcon className="size-3.5" />}</button>)}</span>
            </li>
          ); })}</ol>
          <p className="mt-3 text-xs text-muted-foreground">Above the days: money due. Below: orders to send, <span className="text-success">a van</span> when the goods are here and <span className="text-warning">a clock</span> when they are not.</p>
        </section>
        <div className="grid grid-cols-1 gap-x-10 gap-y-6 @3xl/page:grid-cols-2">
          <Part title="Waiting for goods" more={stuck.length || undefined}>{stuck.length ? <ul>{stuck.flatMap((o) => waits(o).map((l) => (
            <li key={o.id + l.item} className="border-t py-3 first:border-0"><div className="flex items-baseline justify-between gap-3 text-sm"><button type="button" className={cn(link, 'min-w-0 truncate text-foreground')} onClick={() => go(`order:${o.id}`)}>{who(o.customer)}</button><button type="button" className={cn(link, 'shrink-0 text-[13px]')} onClick={() => beside(`item:${l.item}`)}>{thing(l.item)}</button></div>
              <div aria-hidden className="mt-2 h-1.5 overflow-hidden rounded-full bg-foreground/10"><span className="block h-full rounded-full bg-warning transition-[width] duration-(--dur-medium)" style={{ width: `${(l.got / l.qty) * 100}%` }} /></div><p className="mt-1.5 text-xs text-muted-foreground">{l.got} of {l.qty} here, promised {when(o.due)}</p></li>
          )))}</ul> : <None>No order waits.</None>}</Part>
          <Part title="Ready to send" more={ready.length || undefined}>{ready.length ? <ul>{ready.map((o) => <li key={o.id} className="flex items-center gap-3 border-t py-2.5 first:border-0"><button type="button" onClick={() => go(`order:${o.id}`)} className="min-w-0 flex-1 rounded text-start outline-none focus-visible:ring-2 focus-visible:ring-ring"><span className="block truncate text-sm font-medium">{who(o.customer)}</span><span className="block text-xs text-muted-foreground">{o.id}, {when(o.due)}</span></button><Button size="sm" variant="outline" aria-label={`Send ${o.id}`} onClick={() => send(o)}>Send</Button></li>)}</ul> : <None>Nothing is ready yet.</None>}</Part>
        </div>
      </Page>
    ) },
    orders: { label: 'Orders', icon: <ShoppingBagIcon />, hint: open.length || undefined, body: (go) => <Page title="Orders" note={`${plural(open.length, 'open order')} worth ${money(sum(open.map(worth)))}`}><Part title="Open">{open.length ? orderRows(open, go) : <None>No open orders.</None>}</Part>{orders.some((o) => o.sent) && <Part title="Sent">{orderRows(orders.filter((o) => o.sent), go)}</Part>}</Page> },
    bills: { label: 'Bills', icon: <ReceiptIcon />, hint: owed.length || undefined, body: (go) => <Page title="Bills" note={`${money(sum(owed.map(rest)))} to come in`}>{late.length > 0 && <Part title="Late" more={money(sum(late.map(rest)))}>{billRows(late, go)}</Part>}<Part title="Due">{owed.length > late.length ? billRows(owed.filter((b) => b.due >= today), go) : <None>Nothing else is due.</None>}</Part>{bills.some((b) => !rest(b)) && <Part title="Paid">{billRows(bills.filter((b) => !rest(b)), go)}</Part>}</Page> },
    items: { label: 'Stock', icon: <BoxIcon />, body: (go) => <Page title="Stock" note="What is on the shelf, and how much of it is already promised."><ul className="-mx-3">{items.map((i) => { const want = sum(open.flatMap((o) => o.lines.filter((l) => l.item === i.id).map((l) => l.qty))), most = Math.max(1, i.stock, want); return <li key={i.id}><button type="button" onClick={() => go(`item:${i.id}`)} className={row}><span className="min-w-0 flex-1 truncate text-sm font-medium">{i.name}</span><span aria-hidden className="relative hidden h-2 w-40 overflow-hidden rounded-full bg-foreground/8 @lg/page:block"><span className="absolute inset-y-0 start-0 rounded-full bg-primary/25" style={{ width: `${(i.stock / most) * 100}%` }} /><span className={cn('absolute inset-y-0 start-0 rounded-full', want > i.stock ? 'bg-warning' : 'bg-primary')} style={{ width: `${(Math.min(want, i.stock) / most) * 100}%` }} /></span><span className="w-32 shrink-0 text-end text-xs text-muted-foreground"><span className="block text-sm font-semibold tabular-nums text-foreground">{i.stock}</span>{want > i.stock ? <span className="font-medium text-warning">{want - i.stock} too few</span> : `${want} promised`}</span></button></li>; })}</ul></Page> },
    customers: { label: 'Customers', icon: <UsersIcon />, body: (go) => <Page title="Customers"><ul className="-mx-3 grid @2xl/page:grid-cols-2">{data.customers.map((c) => <li key={c.id}><button type="button" onClick={() => go(`customer:${c.id}`)} className={row}><Avatar name={c.name} size="md" shape="square" /><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{c.name}</span><span className="block truncate text-xs text-muted-foreground">{c.person}</span></span><span className="text-xs tabular-nums text-muted-foreground">{brief(sum(owed.filter((b) => b.customer === c.id).map(rest)))} owed</span></button></li>)}</ul></Page> },
  };
  const record = (id: string): TabPage | undefined => {
    const [kind, key] = [id.slice(0, id.indexOf(':')), id.slice(id.indexOf(':') + 1)];
    if (kind === 'order') {
      const o = orders.find((x) => x.id === key); if (!o) return;
      const lines = shelf.of.get(o.id) ?? o.lines.map((l) => ({ ...l, got: l.qty, short: 0 })), miss = waits(o), its = bills.filter((b) => b.order === o.id);
      return { label: `${o.id} ${who(o.customer)}`, icon: <ShoppingBagIcon />, body: (go, beside) => (
        <Page title={who(o.customer)} note={<>{o.id}, ordered {formatDay(o.day)}. <button type="button" className={link} onClick={() => beside(`customer:${o.customer}`)}>See customer</button></>} act={o.sent ? state1(o) : <Button disabled={!!miss.length} onClick={() => send(o)}><TruckIcon />{miss.length ? 'Waits for goods' : 'Send order'}</Button>}>
          {!o.sent && <p className={cn('rounded-2xl px-4 py-3 text-[13px]', miss.length ? 'bg-warning/12' : 'bg-success/10')}>{miss.length ? `Promised ${when(o.due)}. Still missing: ${miss.map((l) => `${l.short} × ${thing(l.item)}`).join(', ')}.` : `Promised ${when(o.due)}. All goods are on the shelf.`}</p>}
          <Part title="Goods"><ul>{lines.map((l) => <li key={l.item} className="border-t py-3 first:border-0"><div className="flex flex-wrap items-baseline gap-x-3 text-sm @sm/page:flex-nowrap"><button type="button" className={cn(link, 'min-w-0 basis-full truncate text-start @sm/page:flex-1')} onClick={() => beside(`item:${l.item}`)}>{thing(l.item)}</button><span className="flex-1 tabular-nums text-muted-foreground @sm/page:flex-none">{l.qty} × {money(item(l.item)?.price ?? 0)}</span><span className="w-24 text-end font-semibold tabular-nums">{money(l.qty * (item(l.item)?.price ?? 0))}</span></div>{!o.sent && <div className="mt-2 flex items-center gap-3"><span aria-hidden className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/10"><span className={cn('block h-full rounded-full transition-[width] duration-(--dur-medium)', l.short ? 'bg-warning' : 'bg-success')} style={{ width: `${(l.got / l.qty) * 100}%` }} /></span><span className="text-xs tabular-nums text-muted-foreground">{l.got} of {l.qty} here</span></div>}</li>)}</ul><p className="flex justify-between border-t-2 border-foreground pt-3 text-sm font-semibold"><span>Total</span><span className="tabular-nums">{money(worth(o))}</span></p></Part>
          {its.length > 0 && <Part title="Bill">{billRows(its, go)}</Part>}
          <label className="grid gap-1.5 text-[13px] font-medium">Note for the driver<textarea rows={2} placeholder="Gate code, who to call" className="rounded-xl border bg-transparent px-3 py-2 text-sm font-normal outline-none placeholder:text-muted-foreground focus-visible:ring-2 focus-visible:ring-ring" /></label>
        </Page>
      ) };
    }
    if (kind === 'item') {
      const i = item(key); if (!i) return;
      const wants = open.flatMap((o) => (shelf.of.get(o.id) ?? []).filter((l) => l.item === i.id).map((l) => ({ ...l, o }))), all = Math.max(1, i.stock, sum(wants.map((w) => w.qty))), short = sum(wants.map((w) => w.short)), add = Math.max(short, i.coming ?? 0) || 10;
      return { label: i.name, icon: <BoxIcon />, body: (_go, beside) => (
        <Page title={i.name} note={`${money(i.price)} per ${i.unit}`} act={<Button variant={short ? 'primary' : 'outline'} onClick={() => restock(i.id, add)}><BoxIcon />Receive {add}</Button>}>
          <div><p className="text-5xl font-semibold tracking-tight tabular-nums">{i.stock}</p><p className="mt-1 text-[13px] text-muted-foreground">on the shelf{short ? `, ${short} too few for the open orders` : `, ${shelf.left.get(i.id) ?? 0} not promised to anyone`}</p></div>
          <Part title="Who gets it" more="First promised, first served">{wants.length ? <><div aria-hidden className="mb-2 mt-2 flex h-12 gap-0.5 overflow-hidden rounded-xl bg-foreground/6">{wants.map((w) => <span key={w.o.id} className="flex gap-0.5 transition-[width] duration-(--dur-medium)" style={{ width: `${(w.qty / all) * 100}%` }}><span className="bg-primary transition-[flex-grow] duration-(--dur-medium)" style={{ flexGrow: w.got }} /><span className="bg-warning/30 transition-[flex-grow] duration-(--dur-medium)" style={{ flexGrow: w.short }} /></span>)}</div><ul className="-mx-3">{wants.map((w) => <li key={w.o.id}><button type="button" onClick={() => beside(`order:${w.o.id}`)} className={row}><span className="min-w-0 flex-1"><span className="block truncate text-sm font-medium">{who(w.o.customer)}</span><span className="block text-xs text-muted-foreground">{w.o.id}, {when(w.o.due)}</span></span><span className="text-end text-sm font-semibold tabular-nums">{w.got} of {w.qty}<span className={cn('block text-xs font-medium', w.short ? 'text-warning' : 'text-success')}>{w.short ? `${w.short} missing` : 'Complete'}</span></span></button></li>)}</ul></> : <None>No open order needs this.</None>}</Part>
        </Page>
      ) };
    }
    if (kind === 'bill') {
      const b = bills.find((x) => x.id === key); if (!b) return;
      return { label: `${b.id} ${who(b.customer)}`, icon: <ReceiptIcon />, body: (_go, beside) => (
        <Page title={money(b.amount)} note={<>{b.id} for <button type="button" className={link} onClick={() => beside(`customer:${b.customer}`)}>{who(b.customer)}</button></>} act={rest(b) ? <Button onClick={() => settle(b)}><CheckIcon />Money received</Button> : <span className="inline-flex items-center gap-1.5 text-sm font-medium text-success"><CheckIcon className="size-4" />Paid</span>}>
          <dl className="grid gap-px overflow-hidden rounded-2xl bg-border text-sm [&>div]:flex [&>div]:justify-between [&>div]:gap-4 [&>div]:bg-secondary [&>div]:px-4 [&>div]:py-3"><div><dt className="text-muted-foreground">Due</dt><dd className={cn('font-medium', rest(b) > 0 && b.due < today && 'text-destructive')}>{formatDay(b.due, { day: 'numeric', month: 'long' })}{rest(b) > 0 && b.due < today && `, ${when(b.due)}`}</dd></div><div><dt className="text-muted-foreground">Received</dt><dd className="font-medium tabular-nums">{money(b.paid)}</dd></div><div><dt className="text-muted-foreground">Still open</dt><dd className="font-semibold tabular-nums">{money(rest(b))}</dd></div></dl>
          {b.order && orders.some((o) => o.id === b.order) && <Part title="For this order">{orderRows(orders.filter((o) => o.id === b.order), beside)}</Part>}
        </Page>
      ) };
    }
    if (kind === 'customer') {
      const c = customer(key); if (!c) return;
      const theirs = orders.filter((o) => o.customer === c.id), due = owed.filter((b) => b.customer === c.id);
      return { label: c.name, icon: <UsersIcon />, body: (_go, beside) => (
        <Page title={c.name} note={`${c.person}, ${c.phone}`} act={<Button variant="outline" asChild><a href={`tel:${c.phone.replace(/\s/g, '')}`}>Call</a></Button>}>
          <div><p className="text-5xl font-semibold tracking-tight tabular-nums">{money(sum(due.map(rest)))}</p><p className="mt-1 text-[13px] text-muted-foreground">{due.length ? `still to pay, on ${plural(due.length, 'bill')}` : 'nothing to pay'}</p></div>
          {due.length > 0 && <Part title="Open bills">{billRows(due, beside)}</Part>}<Part title="Orders">{theirs.length ? orderRows(theirs, beside, false) : <None>No orders yet.</None>}</Part>
        </Page>
      ) };
    }
  };
  const page = (id: string) => pages[id] ?? record(id), ids = [...Object.keys(pages), ...orders.map((o) => `order:${o.id}`), ...items.map((i) => `item:${i.id}`), ...data.customers.map((c) => `customer:${c.id}`), ...bills.map((b) => `bill:${b.id}`)];

  return (
    <>
      <TabsShell className={className} page={page} value={state} onChange={(next) => { setOwn(next); onTabs?.(next); }}
        brand={<span className="flex items-center gap-2.5 font-semibold tracking-tight"><span aria-hidden className="grid size-7 grid-cols-2 gap-0.5 overflow-hidden rounded-lg"><span className="rounded-es-md bg-primary" /><span className="bg-primary/45" /><span className="bg-primary/45" /><span className="rounded-ss-md bg-primary" /></span>{data.name}</span>}
        menu={[{ label: 'Desk', ids: Object.keys(pages) }, { label: 'Needs you', ids: [...stuck.map((o) => `order:${o.id}`), ...late.map((b) => `bill:${b.id}`)].slice(0, 6) }].filter((g) => g.ids.length)}
        find={(words) => ids.filter((id) => page(id)!.label.toLowerCase().includes(words.toLowerCase())).slice(0, 12)}
        actions={<><ThemeToggle className="size-9 rounded-lg" /><Avatar name={data.user} size="sm" className="ms-1" /></>} />
      <Toaster />
    </>
  );
}

export function demoData(today: string): OfficeDeskData {
  const on = (n: number) => dayPlus(today, n);
  return {
    name: 'Copperleaf', user: 'Nadia Verma', today,
    items: [
      { id: 'oak-table', name: 'Oak table', unit: 'piece', stock: 14, coming: 10, price: 18500 }, { id: 'cane-chair', name: 'Cane chair', unit: 'piece', stock: 60, price: 4200 }, { id: 'pendant', name: 'Pendant lamp', unit: 'piece', stock: 22, coming: 20, price: 2650 },
      { id: 'bookcase', name: 'Bookcase', unit: 'piece', stock: 9, price: 12800 }, { id: 'wool-rug', name: 'Wool rug', unit: 'piece', stock: 6, price: 9400 }, { id: 'bench', name: 'Hall bench', unit: 'piece', stock: 11, price: 7600 },
    ],
    customers: [{ id: 'c1', name: 'Juniper Hotel', person: 'Farah Khan', phone: '+91 90000 00101' }, { id: 'c2', name: 'Old Mill Cafe', person: 'Tom Dsouza', phone: '+91 90000 00102' }, { id: 'c3', name: 'Lumen Studio', person: 'Ira Menon', phone: '+91 90000 00103' }, { id: 'c4', name: 'Hillview School', person: 'Sam Bose', phone: '+91 90000 00104' }, { id: 'c5', name: 'Rivet Offices', person: 'Kiran Pillai', phone: '+91 90000 00105' }],
    orders: [
      { id: 'SO-1042', customer: 'c1', day: on(-6), due: on(1), lines: [{ item: 'oak-table', qty: 10 }, { item: 'cane-chair', qty: 40 }] }, { id: 'SO-1045', customer: 'c2', day: on(-4), due: on(3), lines: [{ item: 'oak-table', qty: 8 }, { item: 'pendant', qty: 12 }] },
      { id: 'SO-1046', customer: 'c3', day: on(-3), due: on(0), lines: [{ item: 'wool-rug', qty: 2 }, { item: 'bench', qty: 3 }] }, { id: 'SO-1048', customer: 'c4', day: on(-2), due: on(6), lines: [{ item: 'bookcase', qty: 8 }] },
      { id: 'SO-1051', customer: 'c5', day: on(-1), due: on(8), lines: [{ item: 'pendant', qty: 18 }, { item: 'cane-chair', qty: 16 }] }, { id: 'SO-1038', customer: 'c5', day: on(-14), due: on(-5), lines: [{ item: 'bench', qty: 6 }], sent: true },
    ],
    bills: [
      { id: 'B-771', customer: 'c5', order: 'SO-1038', due: on(-3), amount: 45600, paid: 0 }, { id: 'B-774', customer: 'c1', due: on(2), amount: 212000, paid: 80000 }, { id: 'B-776', customer: 'c2', due: on(5), amount: 98400, paid: 0 },
      { id: 'B-779', customer: 'c3', due: on(9), amount: 61500, paid: 0 }, { id: 'B-780', customer: 'c4', due: on(12), amount: 154000, paid: 0 }, { id: 'B-768', customer: 'c1', due: on(-9), amount: 87000, paid: 87000 },
    ],
  };
}
