import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { axe } from 'vitest-axe';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { amountInWords } from '@/components/ui/amount-words';
import { BarcodeScan } from '@/components/ui/barcode-scan';
import { DataTable } from '@/components/ui/data-table';
import { checkGstin, gstTotals, InvoiceEntry, invoiceProblem, type GstLine } from '@/components/ui/invoice-entry';
import { JournalEntry, journalState } from '@/components/ui/journal-entry';
import { printElement } from '@/components/ui/print-sheet';
import { StockCount, stockChanges } from '@/components/ui/stock-count';

const line = (l: Partial<GstLine>): GstLine => ({ id: 'a', item: 'Chair', hsn: '9401', qty: 1, unit: 'Nos', rate: 100, off: 0, gst: 18, ...l });
const clean = async (ui: React.ReactElement) => { const { container } = render(ui); expect((await axe(container)).violations).toEqual([]); };

describe('amount in words', () => {
  it('writes lakh and crore, paise, and nothing at all', () => {
    expect(amountInWords(125450.2)).toBe('Rupees One Lakh Twenty Five Thousand Four Hundred Fifty and Twenty Paise Only');
    expect(amountInWords(1e7 + 1)).toBe('Rupees One Crore One Only');
    expect(amountInWords(12345678901)).toBe('Rupees One Thousand Two Hundred Thirty Four Crore Fifty Six Lakh Seventy Eight Thousand Nine Hundred One Only');
    expect(amountInWords(0)).toBe('Rupees Zero Only');
    expect(amountInWords(0.5)).toBe('Fifty Paise Only');
    expect(amountInWords(1.005 + 0.99)).toBe('Rupees Two Only'); // the paise carry over
    expect(amountInWords(-19)).toBe('Minus Rupees Nineteen Only');
  });
  it('writes million and billion in another currency', () => {
    expect(amountInWords(2_500_110.05, { system: 'western', unit: ['Dollars', 'Cents'] })).toBe('Dollars Two Million Five Hundred Thousand One Hundred Ten and Five Cents Only');
  });
});

describe('GST', () => {
  it('splits the tax inside the state and not outside it, and rounds to a rupee', () => {
    const lines = [line({ qty: 3, rate: 33.33 }), line({ id: 'b', rate: 200, off: 10, gst: 5 })];
    const home = gstTotals(lines, 'Goa', 'Goa'), away = gstTotals(lines, 'Goa', 'Kerala');
    expect(home.taxable).toBe(279.99);
    expect(home.taxes).toEqual([{ rate: 5, on: 180, cgst: 4.5, sgst: 4.5, igst: 0 }, { rate: 18, on: 99.99, cgst: 9, sgst: 9, igst: 0 }]);
    expect(home).toMatchObject({ tax: 27, total: 307, round: 0.01 });
    expect(away.taxes.map((t) => [t.cgst, t.igst])).toEqual([[0, 9], [0, 18]]);
  });
  it('checks the check digit and the state of a GSTIN', () => {
    expect(checkGstin('27AAPFU0939F1ZV')).toEqual({ ok: true, state: 'Maharashtra' });
    expect(checkGstin('27aapfu0939f1zv ').ok).toBe(true);
    for (const wrong of ['27AAPFU0939F1ZW', '28AAPFU0939F1ZV', '27AAPFU0939F1Z', '', '99AAPFU0939F1ZV']) expect(checkGstin(wrong).ok).toBe(false);
  });
  it('says what is missing, and gives the bill once nothing is', () => {
    const base = { number: 'INV-1', date: '2026-03-10', customer: { name: 'Orbit', state: 'Goa' }, lines: [line({})] };
    expect(invoiceProblem(base)).toBeUndefined();
    expect(invoiceProblem({ ...base, lines: [line({ hsn: '940' })] })).toBe('Line 1 needs an HSN code of 4, 6 or 8 digits');
    expect(invoiceProblem({ ...base, customer: { name: 'Orbit', state: 'Goa', gstin: '27AAPFU0939F1ZV' } })).toBe('This GSTIN belongs to Maharashtra');
    const onSave = vi.fn();
    render(<InvoiceEntry state="Goa" items={[{ name: 'Chair', hsn: '9401', unit: 'Nos', rate: 100, gst: 18 }]} customers={[{ name: 'Orbit', state: 'Kerala' }]} defaultValue={{ number: 'INV-1', date: '2026-03-10' }} onSave={onSave} />);
    fireEvent.click(screen.getByRole('button', { name: 'Save the bill' }));
    expect(screen.getByRole('status').textContent).toBe('Choose a customer');
    fireEvent.change(screen.getByLabelText('Customer'), { target: { value: 'Orbit' } });
    fireEvent.change(screen.getByLabelText('Item, line 1'), { target: { value: 'Chair' } });
    expect(screen.getByRole('columnheader', { name: 'IGST' })).toBeTruthy(); // the customer brought the state along
    const rate = screen.getByLabelText('Rate, line 1');
    fireEvent.keyDown(screen.getByLabelText('GST, line 1'), { key: 'Enter' }); // the last field: a new line
    expect(document.activeElement).toBe(screen.getByLabelText('Item, line 2'));
    fireEvent.change(rate, { target: { value: '1,250.50' } });
    fireEvent.blur(rate);
    expect((rate as HTMLInputElement).value).toBe('1,250.5'); // commas while nobody types
    fireEvent.click(screen.getByRole('button', { name: 'Save the bill' }));
    expect(onSave).toHaveBeenCalledTimes(1);
    expect(onSave.mock.calls[0]![0].lines).toHaveLength(1); // without the empty one
    expect(onSave.mock.calls[0]![1]).toMatchObject({ taxable: 1250.5, tax: 225.09, total: 1476 });
  });
});

describe('journal entry', () => {
  it('names what is wrong', () => {
    const l = (account: string, debit: number, credit: number) => ({ id: account, account, note: '', debit, credit });
    expect(journalState([l('Rent', 0.1 + 0.2, 0), l('Cash', 0, 0.3)]).problem).toBeUndefined();
    expect(journalState([l('Rent', 500, 0), l('Cash', 0, 300)]).problem).toContain('200.00 more on debit');
    expect(journalState([l('Rent', 500, 0), l('Cahs', 0, 500)], ['Rent', 'Cash']).problem).toBe('There is no account called Cahs');
    expect(journalState([l('Rent', 0, 0), l('Cash', 0, 0)]).problem).toBe('Rent has no amount');
  });
  it('fills a new line with what is missing and saves only a matching entry', () => {
    const onSave = vi.fn();
    render(<JournalEntry defaultValue={{ date: '2026-03-10', about: 'Rent', lines: [{ id: 'a', account: 'Rent', note: '', debit: 500, credit: 0 }, { id: 'b', account: 'TDS', note: '', debit: 0, credit: 50 }] }} onSave={onSave} />);
    fireEvent.click(screen.getByRole('button', { name: 'Save the entry' }));
    expect(onSave).not.toHaveBeenCalled();
    fireEvent.click(screen.getByRole('button', { name: 'Add a line' }));
    expect(screen.getByLabelText<HTMLInputElement>('Credit, line 3').value).toBe('450');
    fireEvent.change(screen.getByLabelText('Account, line 3'), { target: { value: 'Bank' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save the entry' }));
    expect(onSave.mock.calls[0]![0].lines).toHaveLength(3);
    fireEvent.change(screen.getByLabelText('Debit, line 3'), { target: { value: '5' } });
    expect(screen.getByLabelText<HTMLInputElement>('Credit, line 3').value).toBe(''); // one side at a time
  });
});

describe('barcode scan', () => {
  const type = (text: string, step: number) => {
    let at = 1000;
    for (const key of [...text, 'Enter']) { const e = new KeyboardEvent('keydown', { key, bubbles: true, cancelable: true }); Object.defineProperty(e, 'timeStamp', { value: (at += step) }); act(() => void document.body.dispatchEvent(e)); }
  };
  it('hears a scanner without a focused field, but not a person typing', () => {
    const onScan = vi.fn();
    render(<BarcodeScan find={(c) => (c === '89012345' ? { name: 'Chair' } : undefined)} onScan={onScan} />);
    type('89012345', 120);
    expect(onScan).not.toHaveBeenCalled();
    type('89012345', 8);
    type('89012345', 8);
    expect(onScan.mock.calls).toEqual([['89012345'], ['89012345']]);
    expect(screen.getByRole('status').textContent).toBe('Chair× 2');
    type('11111111', 8);
    expect(onScan).toHaveBeenCalledTimes(2);
    expect(screen.getByRole('status').textContent).toBe('Nothing has the code 11111111');
  });
});

describe('stock count', () => {
  const items = [{ id: 'A', name: 'Chair', code: '111', system: 10, cost: 100 }, { id: 'B', name: 'Table', code: '222', system: 4, cost: 900 }];
  it('leaves uncounted items alone, and a count of nothing is a count', () => {
    expect(stockChanges(items, {})).toMatchObject({ changes: [], done: 0 });
    expect(stockChanges(items, { B: { count: 0, reason: 'Lost' } })).toMatchObject({ changes: [{ id: 'B', by: -4, value: -3600, reason: 'Lost' }], done: 1, open: undefined });
  });
  it('asks why before it saves', () => {
    const onSave = vi.fn();
    render(<StockCount items={items} onSave={onSave} />);
    fireEvent.change(screen.getByLabelText('Chair, counted'), { target: { value: '8' } });
    fireEvent.change(screen.getByLabelText('Table, counted'), { target: { value: '4' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save the count' }));
    expect(screen.getByText('Say why Chair differs')).toBeTruthy();
    fireEvent.change(screen.getByLabelText('Why Chair differs'), { target: { value: 'Damaged' } });
    fireEvent.click(screen.getByRole('button', { name: 'Save the count' }));
    expect(onSave).toHaveBeenCalledWith([{ id: 'A', count: 8, by: -2, value: -200, reason: 'Damaged' }]);
  });
});

describe('print', () => {
  afterEach(() => document.querySelectorAll('iframe').forEach((f) => f.remove()));
  it('prints only the part, on the right paper, with a safe title', () => {
    render(<div><p>Menu</p><p data-testid="part">Bill</p></div>);
    printElement(screen.getByTestId('part'), { paper: 'receipt', margin: 4, title: 'Bill </title><b>' });
    const html = document.querySelector('iframe')!.srcdoc;
    expect(html).toContain('size:80mm 297mm;margin:4mm');
    expect(html).toContain('>Bill</p>');
    expect(html).not.toContain('Menu');
    expect(html).toContain('<title>Bill &lt;/title>&lt;b></title>');
  });
});

describe('frozen columns', () => {
  it('lines them up after the tick boxes', () => {
    render(<DataTable rows={[{ id: '1' }]} rowKey={(r) => r.id} selectable columns={[{ key: 'a', header: 'A', value: () => 'one', frozen: 100 }, { key: 'b', header: 'B', value: () => 'two', frozen: 80 }, { key: 'c', header: 'C', value: () => 'three' }]} />);
    const [, a, b, c] = within(screen.getAllByRole('row')[1]!).getAllByRole('cell');
    expect([a!.style.insetInlineStart, b!.style.insetInlineStart, c!.style.insetInlineStart]).toEqual(['40px', '140px', '']);
    expect(c!.className).not.toContain('sticky');
  });
});

it('has names for everything a screen reader meets', async () => {
  await clean(<><InvoiceEntry state="Goa" /><JournalEntry /><StockCount items={[{ id: 'A', name: 'Chair', system: 1, cost: 1 }]} /></>);
});
