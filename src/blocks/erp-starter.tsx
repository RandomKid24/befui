'use client';

import * as React from 'react';
import { AmountWords } from '@/components/ui/amount-words';
import { AppContent, AppShell, Topbar } from '@/components/ui/app-shell';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { CurrencyInput } from '@/components/ui/currency-input';
import { DataTable, type Column } from '@/components/ui/data-table';
import { dayGap, dayPlus, formatCurrency, formatDay, plural } from '@/components/ui/format';
import { ArrowLeftIcon, BoxIcon, HomeIcon, PlusIcon, ReceiptIcon, WalletIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { gstTotals, InvoiceEntry, lineTotal, type GstInvoice, type GstItem, type GstParty } from '@/components/ui/invoice-entry';
import { PrintSheet } from '@/components/ui/print-sheet';
import { Segmented } from '@/components/ui/segmented';
import { Sidebar, SidebarContent, SidebarHeader, SidebarItem } from '@/components/ui/sidebar';
import { StockCount } from '@/components/ui/stock-count';
import { ThemeToggle } from '@/components/ui/theme-toggle';
import { Toaster, toast } from '@/components/ui/toast';
import { UserMenu } from '@/components/ui/user-menu';
import AccountsOverview, { type Accounts } from '@/blocks/erp-starter/accounts';
import OwnerOverview, { stockAdvice, type Approval, type Order } from '@/blocks/erp-starter/overview';

/* ---------- The data. Every screen reads this one object, so a payment on a bill shows on the overview and in the accounts too. ---------- */

export interface Bill extends GstInvoice { due: string; branch: string; total: number; tax: number }
export interface Paid { id: string; bill: string; day: string; way: string; amount: number }
export interface Item extends GstItem { id: string; code: string; place: string; branch: string; left: number; perDay: number; wait: number; cost: number; ordered?: boolean }
export interface Shop { items: Item[]; customers: GstParty[]; bills: Bill[]; payments: Paid[]; orders: Order[]; approvals: Approval[]; bank: number; toPay: Accounts['bills']; lines: Accounts['lines']; credit: Record<string, number>; filed: string[] }

const TODAY = '2026-12-24'; // yours: new Date().toLocaleDateString('en-CA')
const US = { name: 'Woodline Furniture', address: '12 MG Road, Pune 411001', gstin: '27AAPFU0939F1ZV', state: 'Maharashtra' };
const REGULAR: Accounts['regular'] = [{ id: 'SAL', what: 'Salaries', dayOfMonth: 31, amount: 980_000 }, { id: 'RENT', what: 'Rent, three branches', dayOfMonth: 5, amount: 385_000 }];
const PAGES = [{ to: '', label: 'Overview', icon: <HomeIcon /> }, { to: 'bills', label: 'Bills', icon: <ReceiptIcon /> }, { to: 'stock', label: 'Stock', icon: <BoxIcon /> }, { to: 'accounts', label: 'Accounts', icon: <WalletIcon /> }];

/** A bill with its totals worked out once. */
const billOf = (v: GstInvoice, more: { due: string; branch: string }): Bill => { const { total, tax } = gstTotals(v.lines, US.state, v.customer.state); return { ...v, ...more, total, tax }; };

/** Demo data: three months of a furniture maker. Load your own here. */
function demo(): Shop {
  const branches = ['Pune', 'Mumbai', 'Nashik'];
  const items = ([['Office chair, black', '940130', 4200, 34, 11, 5, 2900], ['Teak table, 6 seats', '940360', 28500, 12, 1, 14, 19800], ['Drawer unit', '940330', 9800, 41, 4, 6, 6400], ['Cotton cushion', '940490', 340, 260, 24, 4, 190], ['Steel shelf', '940320', 6400, 28, 5, 7, 4300], ['Cafe chair', '940169', 2600, 120, 9, 8, 1700], ['Bedside table', '940350', 5200, 36, 3, 9, 3500], ['Desk lamp', '940520', 1450, 64, 3, 6, 900]] as const)
    .map(([name, hsn, rate, left, perDay, wait, cost], i): Item => ({ id: `ITM-${40 + i}`, code: `89012345${1000 + i * 17}`, place: `Rack ${'ABC'[i % 3]}${1 + (i % 4)}`, branch: branches[i % 3]!, name, hsn, unit: 'Nos', rate, gst: hsn === '940490' ? 5 : 18, left, perDay, wait, cost }));
  const customers = (['Harbour House', 'Orbit Labs*Karnataka', 'Mint Cafe', 'Cedar Hotels*Goa', 'Lotus School', 'Pearl Salon', 'Delta Gym', 'Summit Coworking*Telangana', 'Kite Studio', 'Mango Books']).map((c): GstParty => ({ name: c.split('*')[0]!, state: c.split('*')[1] ?? US.state }));
  const bills: Bill[] = [], payments: Paid[] = [];
  for (let back = 96; back >= 0; back--) {
    const date = dayPlus(TODAY, -back);
    if (new Date(date).getUTCDay() === 0) continue;
    for (let i = 0; i < 1 + ((back * 5) % 3); i++) {
      const r = (back * 41 + i * 67) % 101, wait = [0, 15, 30][r % 3]!, number = `INV-${2600 + bills.length}`;
      const lines = Array.from({ length: 1 + (r % 3) }, (_, k) => { const it = items[(r + k * 3) % items.length]!; return { id: `${k}`, item: it.name, hsn: it.hsn, qty: it.rate > 20_000 ? 1 + (r % 3) : it.rate < 1000 ? 24 : 4 + ((r + k) % 14), unit: it.unit, rate: it.rate, off: r % 5 ? 0 : 10, gst: it.gst }; });
      const bill = billOf({ number, date, customer: customers[(r + i) % customers.length]!, lines }, { due: dayPlus(date, wait), branch: branches[r % 3]! }), on = dayPlus(date, r % 19 === 3 ? 99 : Math.max(0, wait - 6 + (r % 8)));
      bills.push(bill);
      if (on <= TODAY) payments.push({ id: `PAY-${900 + payments.length}`, bill: number, day: on, way: ['UPI', 'Bank transfer', 'Cheque'][r % 3]!, amount: r % 31 === 7 ? Math.round(bill.total / 2) : bill.total });
    }
  }
  const done = new Set(payments.map((p) => p.bill)), open = bills.filter((b) => !done.has(b.number));
  return {
    items, customers, bills, payments, bank: 1_840_000, credit: { '2026-11': 212_000, '2026-12': 168_000 }, filed: ['2026-11'],
    orders: [['Cedar Hotels', '24 bedside tables', -2, 124_800], ['Pearl Salon', '6 office chairs', -1, 25_200], ['Mint Cafe', '18 cafe chairs', 0, 46_800], ['Lotus School', '10 steel shelves', 1, 64_000]].map(([customer, what, n, amount], i) => ({ id: `SO-${3310 + i}`, customer: String(customer), items: String(what), branch: branches[i % 3]!, promised: dayPlus(TODAY, Number(n)), amount: Number(amount) })),
    approvals: [{ id: 'B-941', what: 'Foam and fabric', from: 'Foam Works', amount: 210_000 }, { id: 'B-942', what: 'Hoarding, January', from: 'City Media', amount: 90_000 }],
    toPay: ([['Timber Yard', 'Teak and ply', -2, 312_000], ['Metal Mart', 'Steel legs', 5, 172_800], ['City Power', 'Electricity', 6, 68_400]] as const).map(([supplier, what, n, amount], i) => ({ id: `B-${931 + i}`, supplier, what, due: dayPlus(TODAY, n), amount, paid: 0 })),
    lines: open.slice(-2).map((b, i) => ({ id: `BNK-${70 + i}`, day: TODAY, text: `NEFT ${b.customer.name.toUpperCase()}`, amount: b.total, fits: b.number })),
  };
}

/** The data and everything that changes it. To use a server, load the data here and send each change before you keep it. */
function useShop() {
  const [shop, setShop] = React.useState(demo);
  return React.useMemo(() => {
    const paid = new Map<string, number>();
    for (const p of shop.payments) paid.set(p.bill, (paid.get(p.bill) ?? 0) + p.amount);
    const change = (next: (s: Shop) => Partial<Shop>) => setShop((s) => ({ ...s, ...next(s) }));
    const receive = (s: Shop, bill: string, amount: number, way: string) => ({ payments: [...s.payments, { id: `PAY-${900 + s.payments.length}`, bill, day: TODAY, way, amount }] });
    return {
      ...shop,
      left: (b: Bill) => b.total - (paid.get(b.number) ?? 0),
      addBill: (v: GstInvoice) => change((s) => ({
        bills: [...s.bills, billOf(v, { due: dayPlus(v.date, 15), branch: 'Pune' })],
        customers: s.customers.some((c) => c.name === v.customer.name) ? s.customers : [...s.customers, v.customer],
        items: s.items.map((i) => ({ ...i, left: Math.max(0, i.left - v.lines.filter((l) => l.item === i.name).reduce((a, l) => a + l.qty, 0)) })),
      })),
      receive: (bill: string, amount: number, way: string) => change((s) => ({ ...receive(s, bill, amount, way), bank: s.bank + amount })),
      match: (id: string) => change((s) => { const l = s.lines.find((x) => x.id === id); return l?.fits ? { ...receive(s, l.fits, l.amount, 'Bank transfer'), lines: s.lines.filter((x) => x !== l) } : {}; }),
      pay: (id: string) => change((s) => ({ toPay: s.toPay.filter((b) => b.id !== id), bank: s.bank - (s.toPay.find((b) => b.id === id)?.amount ?? 0) })),
      decide: (id: string, yes: boolean) => change((s) => { const a = s.approvals.find((x) => x.id === id); return { approvals: s.approvals.filter((x) => x !== a), toPay: a && yes ? [...s.toPay, { id, supplier: a.from, what: a.what, due: dayPlus(TODAY, 7), amount: a.amount, paid: 0 }] : s.toPay }; }),
      send: (id: string) => change((s) => ({ orders: s.orders.filter((o) => o.id !== id) })),
      order: (id: string) => change((s) => ({ items: s.items.map((i) => (i.id === id ? { ...i, ordered: true } : i)) })),
      count: (found: { id: string; count: number }[]) => change((s) => ({ items: s.items.map((i) => ({ ...i, left: found.find((f) => f.id === i.id)?.count ?? i.left })) })),
      file: (month: string, due: number) => change((s) => ({ filed: [...s.filed, month], bank: s.bank - due })),
    };
  }, [shop]);
}
type Books = ReturnType<typeof useShop>;

/* ---------- Addresses: #bills, #bills/INV-2701, #new-bill. They need no router, and Back works. With a router, give each page below its own route. ---------- */

const read = () => { try { return decodeURIComponent(location.hash.slice(1)); } catch { return ''; } };
const listen = (on: () => void) => { window.addEventListener('hashchange', on); return () => window.removeEventListener('hashchange', on); };
const go = (to: string) => { location.hash = to; };

/* ---------- Pages ---------- */

const Title = ({ children, more }: { children: React.ReactNode; more?: React.ReactNode }) => <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-3"><h1 className="me-auto text-xl font-semibold tracking-tight">{children}</h1>{more}</div>;

function Status({ bill, left }: { bill: Bill; left: number }) {
  const late = dayGap(bill.due, TODAY);
  return left <= 0 ? <Badge variant="success" dot>Paid</Badge> : late > 0 ? <Badge variant="danger" dot>{plural(late, 'day')} late</Badge> : <Badge dot>{left < bill.total ? 'Part paid' : late ? `Due ${formatDay(bill.due)}` : 'Due today'}</Badge>;
}

function Bills({ books }: { books: Books }) {
  const [show, setShow] = React.useState<'all' | 'open' | 'late'>('all');
  const rows = books.bills.filter((b) => show === 'all' || (books.left(b) > 0 && (show === 'open' || b.due < TODAY))).reverse();
  const columns: Column<Bill>[] = [
    { key: 'number', header: 'Number', sortable: true, frozen: 110, value: (b) => b.number, render: (b) => <span className="font-medium">{b.number}</span> },
    { key: 'customer', header: 'Customer', sortable: true, value: (b) => b.customer.name },
    { key: 'date', header: 'Date', sortable: true, value: (b) => b.date, render: (b) => formatDay(b.date) },
    { key: 'total', header: 'Total', sortable: true, align: 'right', value: (b) => b.total, render: (b) => formatCurrency(b.total) },
    { key: 'left', header: 'To pay', sortable: true, align: 'right', value: books.left, render: (b) => (books.left(b) ? formatCurrency(books.left(b)) : <span className="text-muted-foreground">–</span>) },
    { key: 'status', header: 'Status', value: (b) => b.due, render: (b) => <Status bill={b} left={books.left(b)} /> },
  ];
  return (
    <>
      <Title more={<Segmented value={show} onValueChange={setShow} options={[{ value: 'all', label: 'All' }, { value: 'open', label: 'Not paid' }, { value: 'late', label: 'Late' }]} />}>Bills</Title>
      <DataTable key={show} rows={rows} columns={columns} rowKey={(b) => b.number} pageSize={12} filterPlaceholder="Number or customer" onRowClick={(b) => go(`bills/${encodeURIComponent(b.number)}`)} />
    </>
  );
}

/** The bill on paper, next to what was paid. */
function BillPage({ books, bill }: { books: Books; bill: Bill }) {
  const left = books.left(bill), sum = gstTotals(bill.lines, US.state, bill.customer.state), payments = books.payments.filter((p) => p.bill === bill.number);
  const [amount, setAmount] = React.useState<number | null>(left);
  const [way, setWay] = React.useState('UPI');
  const money = (n: number) => formatCurrency(n, { decimals: 2 }), th = 'py-1.5 font-normal';
  const taxes = sum.taxes.flatMap((t) => (sum.local ? [[`CGST ${t.rate / 2}%`, t.cgst], [`SGST ${t.rate / 2}%`, t.sgst]] : [[`IGST ${t.rate}%`, t.igst]]) as [string, number][]);
  return (
    <>
      <a href="#bills" className="mb-3 inline-flex items-center gap-1.5 rounded text-sm text-muted-foreground outline-none hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring"><ArrowLeftIcon className="size-4 rtl:rotate-180" />Bills</a>
      <Title more={<Status bill={bill} left={left} />}>{bill.number}, {bill.customer.name}</Title>
      <div className="grid items-start gap-8 @4xl/app:grid-cols-[minmax(0,1fr)_18rem]">
        <PrintSheet
          className="@max-4xl/app:order-2" title={bill.number}
          header={<div className="flex justify-between gap-6"><div><p className="text-base font-semibold">{US.name}</p><p className="text-muted-foreground">{US.address}</p><p className="text-muted-foreground">GSTIN {US.gstin}</p></div><div className="text-end"><p className="font-medium">Tax invoice</p><p className="text-muted-foreground">{bill.number}</p><p className="text-muted-foreground">{formatDay(bill.date, { day: 'numeric', month: 'short', year: 'numeric' })}</p></div></div>}
          footer={<div className="flex justify-between border-t pt-3"><span>Please pay by {formatDay(bill.due)}</span><span>For {US.name}</span></div>}
        >
          <p className="text-muted-foreground">Bill to</p>
          <p className="font-medium">{bill.customer.name}, {bill.customer.state}</p>
          {bill.customer.gstin && <p className="text-muted-foreground">GSTIN {bill.customer.gstin}</p>}
          <table className="mt-5 w-full tabular-nums">
            <thead><tr className="border-b text-xs text-muted-foreground"><th className={`${th} text-start`}>Item</th><th className={`${th} text-end`}>Quantity</th><th className={`${th} ps-3 text-end`}>Rate</th><th className={`${th} ps-3 text-end`}>Amount</th></tr></thead>
            <tbody>{bill.lines.map((l) => <tr key={l.id} className="border-b"><td className="py-2">{l.item}<span className="block text-xs text-muted-foreground">HSN {l.hsn}{l.off > 0 && `, ${l.off}% less`}</span></td><td className="text-end">{l.qty}</td><td className="ps-3 text-end">{formatCurrency(l.rate)}</td><td className="ps-3 text-end">{money(lineTotal(l))}</td></tr>)}</tbody>
          </table>
          <dl className="ms-auto mt-4 grid max-w-64 grid-cols-[1fr_auto] gap-y-1 tabular-nums">
            {([['Before tax', sum.taxable], ...taxes, ...(sum.round ? [['Rounding', sum.round]] : [])] as [string, number][]).map(([name, n]) => <React.Fragment key={name}><dt className="text-muted-foreground">{name}</dt><dd className="ps-6 text-end">{money(n)}</dd></React.Fragment>)}
            <dt className="mt-1 border-t pt-2 font-semibold">Total</dt><dd className="mt-1 border-t ps-6 pt-2 text-end font-semibold">{formatCurrency(sum.total)}</dd>
          </dl>
          <AmountWords value={sum.total} className="mt-5" />
        </PrintSheet>

        <section aria-label="Payments" className="text-sm">
          <p className="text-muted-foreground">{left > 0 ? 'Still to pay' : 'Paid in full'}</p>
          <p className="mt-1 text-3xl font-semibold tracking-tight tabular-nums">{formatCurrency(left > 0 ? left : bill.total)}</p>
          {left > 0 && (
            <form className="mt-5 grid gap-3" onSubmit={(e) => { e.preventDefault(); if (!amount || amount < 0 || amount > left) return toast.error(`Between ₹1 and ${formatCurrency(left)}`); books.receive(bill.number, amount, way); setAmount(left - amount); toast.success(`${formatCurrency(amount)} received`); }}>
              <CurrencyInput aria-label="Amount received" value={amount} onValueChange={setAmount} />
              <Segmented value={way} onValueChange={setWay} options={['UPI', 'Bank', 'Cheque', 'Cash'].map((w) => ({ value: w, label: w }))} />
              <Button type="submit">Record the payment</Button>
            </form>
          )}
          {payments.length > 0 && <ul className="mt-6 border-t">{payments.map((p) => <li key={p.id} className="flex justify-between gap-4 border-b py-2.5"><span>{formatDay(p.day)}<span className="text-muted-foreground">, {p.way}</span></span><span className="tabular-nums">{formatCurrency(p.amount)}</span></li>)}</ul>}
        </section>
      </div>
    </>
  );
}

function NewBill({ books }: { books: Books }) {
  const next = 1 + Math.max(0, ...books.bills.map((b) => Number(b.number.match(/\d+$/)?.[0] ?? 0)));
  return (
    <>
      <Title>New bill</Title>
      <InvoiceEntry
        state={US.state} items={books.items} customers={books.customers} defaultValue={{ number: `INV-${next}`, date: TODAY }}
        onSave={(bill, sum) => {
          if (books.bills.some((b) => b.number === bill.number)) return toast.error(`There already is a bill ${bill.number}`);
          books.addBill(bill);
          toast.success(`${bill.number} saved, ${formatCurrency(sum.total)}`);
          go(`bills/${encodeURIComponent(bill.number)}`);
        }}
      />
    </>
  );
}

function SignIn({ onSignIn }: { onSignIn: (email: string) => void }) {
  const [wrong, setWrong] = React.useState(false);
  return (
    <main className="grid min-h-dvh place-items-center bg-background p-6 text-foreground">
      {/* check the password on your server; this one lets everybody in */}
      <form noValidate className="grid w-full max-w-xs gap-4" onSubmit={(e) => { e.preventDefault(); const email = String(new FormData(e.currentTarget).get('email')); if (/^\S+@\S+$/.test(email)) onSignIn(email); else setWrong(true); }}>
        <div className="mb-2"><p className="text-sm text-muted-foreground">{US.name}</p><h1 className="mt-1 text-2xl font-semibold tracking-tight">Sign in</h1></div>
        <label className="grid gap-1.5 text-sm font-medium">Email<Input name="email" type="email" autoComplete="username" defaultValue="asha@woodline.example" aria-invalid={wrong || undefined} aria-describedby="starter-wrong" className="font-normal" /></label>
        <label className="grid gap-1.5 text-sm font-medium">Password<Input name="password" type="password" autoComplete="current-password" className="font-normal" /></label>
        <Button type="submit">Sign in</Button>
        <p id="starter-wrong" role="status" className="min-h-5 text-sm text-destructive">{wrong && 'Enter your email address'}</p>
      </form>
    </main>
  );
}

/**
 * A small ERP to start from: sign in, overview, bills (list, one bill, new bill), stock count and accounts, all on the same data.
 * `user` is who is signed in at the start; pass null to begin with the sign-in page.
 */
export default function ErpStarter({ user: first = 'asha@woodline.example' }: { user?: string | null }) {
  const [user, setUser] = React.useState(first);
  const books = useShop();
  const path = React.useSyncExternalStore(listen, read, () => ''), page = path.split('/')[0]!, bill = page === 'bills' ? books.bills.find((b) => b.number === path.slice(6)) : undefined;

  // what the two ready-made screens want, made from the same bills
  const owner = React.useMemo(() => ({
    invoices: books.bills.map((b) => ({ id: b.number, customer: b.customer.name, branch: b.branch, day: b.date, due: b.due, amount: b.total, paid: b.total - books.left(b) })),
    payments: books.payments.map((p) => { const b = books.bills.find((x) => x.number === p.bill)!; return { ...p, invoice: p.bill, customer: b.customer.name, branch: b.branch }; }),
    orders: books.orders, approvals: books.approvals, stock: books.items.map((i) => ({ ...i, item: i.name })),
  }), [books]);
  const accounts = React.useMemo((): Accounts => ({
    bank: books.bank, invoices: owner.invoices, bills: books.toPay, regular: REGULAR, lines: books.lines,
    gst: Object.entries(books.credit).map(([month, credit]) => ({ month, credit, charged: Math.round(books.bills.filter((b) => b.date.startsWith(month)).reduce((a, b) => a + b.tax, 0)), due: `${dayPlus(`${month}-01`, 31).slice(0, 8)}20`, filed: books.filed.includes(month) })),
  }), [books, owner]);

  if (!user) return <SignIn onSignIn={setUser} />;
  const badge: Record<string, number> = { bills: books.bills.filter((b) => b.due < TODAY && books.left(b) > 0).length, stock: owner.stock.filter((s) => stockAdvice(s).short).length };
  const ready = !page || page === 'accounts'; // these two bring their own margins
  return (
    <AppShell sidebar={
      <Sidebar>
        <SidebarHeader><span aria-hidden className="grid size-7 shrink-0 place-items-center rounded-md bg-primary text-xs font-bold text-primary-foreground">W</span><span className="truncate text-sm font-semibold [[data-collapsed=true]_&]:hidden">{US.name}</span></SidebarHeader>
        <SidebarContent>
          <div className="grid gap-0.5">{PAGES.map((p) => <SidebarItem key={p.to} href={`#${p.to}`} icon={p.icon} label={p.label} active={page === p.to || (p.to === 'bills' && page === 'new-bill')} badge={badge[p.to] || undefined} />)}</div>
        </SidebarContent>
      </Sidebar>
    }>
      <Topbar>
        <span className="me-auto" />
        <Button size="sm" onClick={() => go('new-bill')}><PlusIcon />New bill</Button>
        <ThemeToggle />
        <UserMenu name={user.split('@')[0]!} email={user} onSignOut={() => { go(''); setUser(null); }} />
      </Topbar>
      <AppContent key={path} className={ready ? '@container/app p-0 sm:p-0' : '@container/app sm:p-8'}>
        {page === '' ? <OwnerOverview books={owner} today={TODAY} target={5_000_000} onAct={(act, id) => { if (act === 'approve' || act === 'refuse') books.decide(id, act === 'approve'); if (act === 'send') books.send(id); if (act === 'order') books.order(id); }} />
          : page === 'accounts' ? <AccountsOverview accounts={accounts} today={TODAY} safe={800_000} onAct={(act, id) => { if (act === 'pay') books.pay(id); if (act === 'match') books.match(id); if (act === 'file') { const g = accounts.gst.find((x) => `GST-${x.month}` === id); if (g) books.file(g.month, Math.max(0, g.charged - g.credit)); } }} />
            : page === 'stock' ? <><Title>Stock count</Title><StockCount items={books.items.map((i) => ({ ...i, system: i.left }))} onSave={(found) => { books.count(found); toast.success(found.length ? `${plural(found.length, 'item')} changed` : 'Everything matched'); }} /></>
              : page === 'new-bill' ? <NewBill books={books} />
                : bill ? <BillPage books={books} bill={bill} />
                  : path === 'bills' ? <Bills books={books} />
                    : <><Title>Nothing here</Title><p className="mb-4 text-sm text-muted-foreground">There is no page or bill called {path}.</p><Button variant="outline" onClick={() => go('bills')}>All bills</Button></>}
      </AppContent>
      <Toaster />
    </AppShell>
  );
}
