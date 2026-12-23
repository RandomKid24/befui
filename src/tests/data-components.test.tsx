import * as React from 'react';
import { cleanup, fireEvent, render, screen, within } from '@testing-library/react';
import { afterEach, describe, expect, it, vi } from 'vitest';
import { spread } from '@/components/ui/annotated-figure';
import { CsvImport, matchColumns, parseCsv, type ImportField } from '@/components/ui/csv-import';
import { EditableGrid, parseTsv, type GridColumn, type GridRow } from '@/components/ui/editable-grid';
import { HistogramRange } from '@/components/ui/histogram-range';
import { qrMatrix } from '@/components/ui/qr-code';
import { SeatMap, findSeats, seatRow } from '@/components/ui/seat-map';
import { ShiftRoster, rosterProblems, type Roster } from '@/components/ui/shift-roster';

afterEach(cleanup);

describe('annotated figure', () => {
  it('keeps labels apart, in order and inside the figure', () => {
    const out = spread([10, 12, 300, 11], 50, 300);
    const sorted = [...out].sort((a, b) => a - b);
    sorted.slice(1).forEach((y, i) => expect(y - sorted[i]!).toBeGreaterThanOrEqual(50));
    expect(sorted[0]).toBeGreaterThanOrEqual(25);
    expect(sorted.at(-1)).toBeLessThanOrEqual(275);
    expect(out[0]!).toBeLessThan(out[3]!);
    expect(out[3]!).toBeLessThan(out[1]!);
  });
});

describe('qr code', () => {
  // full symbols were also read back with a real scanner, see docs/briefs/befui.md; this pins the shape
  it('grows with the text, and says so when it cannot', () => {
    expect(qrMatrix('hello', 'M')).toHaveLength(21);
    expect(qrMatrix('x'.repeat(200), 'M')).toHaveLength(57);
    expect(qrMatrix('x'.repeat(5000), 'L')).toBeNull();
    const m = qrMatrix('hello', 'M')!;
    expect(m[0]!.slice(0, 8).map(Number)).toEqual([1, 1, 1, 1, 1, 1, 1, 0]);
    expect(m[13]![8]).toBe(true); // the one module that is always dark
  });
});

describe('seat map', () => {
  const zones = [{ id: 'z', name: 'Stalls', price: 10 }];
  it('finds seats side by side near the middle, and never across an aisle', () => {
    const rows = [seatRow('A', 'oo.oo', 'z'), seatRow('B', 'xoooo', 'z')];
    expect(findSeats(rows, 3)).toEqual(['B2', 'B3', 'B4']);
    expect(findSeats(rows, 5)).toEqual([]);
    expect(findSeats([seatRow('A', 'wwoo', 'z')], 2)).toEqual(['A3', 'A4']);
  });
  it('explains a seat that cannot be chosen, and the limit', () => {
    const Demo = () => { const [v, set] = React.useState<string[]>([]); return <SeatMap rows={[seatRow('A', 'oxhoo', 'z')]} zones={zones} value={v} onValueChange={set} max={2} />; };
    render(<Demo />);
    const seat = (n: number) => screen.getByRole('gridcell', { name: new RegExp(`seat ${n},`) });
    fireEvent.click(seat(2));
    expect(screen.getByRole('status')).toHaveTextContent('Seat A2 is taken.');
    fireEvent.click(seat(1)); fireEvent.click(seat(4)); fireEvent.click(seat(5));
    expect(screen.getByRole('status')).toHaveTextContent('up to 2 seats');
    expect(seat(5)).toHaveAttribute('aria-selected', 'false');
    fireEvent.keyDown(seat(1), { key: ' ' });
    expect(seat(1)).toHaveAttribute('aria-selected', 'false');
  });
});

describe('histogram range', () => {
  it('counts what is inside, and a typed number stays in bounds', () => {
    const change = vi.fn();
    render(<HistogramRange label="Price" noun="stays" data={[1, 2, 3, 4, 50]} value={[2, 4]} onValueChange={change} />);
    expect(screen.getByText('3 of 5 stays')).toBeInTheDocument();
    const box = screen.getByLabelText('Price, to');
    fireEvent.change(box, { target: { value: '999' } });
    expect(change).not.toHaveBeenCalled();
    fireEvent.keyDown(box, { key: 'Enter' });
    expect(change).toHaveBeenCalledWith([2, 50]);
  });
});

describe('editable grid', () => {
  const columns: GridColumn[] = [{ key: 'item', label: 'Item' }, { key: 'qty', label: 'Qty', type: 'number' }];
  const start: GridRow[] = [{ id: '1', item: 'Wire', qty: 5 }, { id: '2', item: 'Box', qty: 7 }];
  const Demo = () => { const [rows, set] = React.useState(start); const n = React.useRef(2); return <EditableGrid label="Stock" columns={columns} rows={rows} onRowsChange={set} newRow={() => ({ id: String(++n.current), item: '', qty: '' })} />; };
  const cell = (r: number, c: number) => document.querySelector<HTMLElement>(`[data-cell="${r}:${c}"]`)!;
  const paste = (el: HTMLElement, text: string) => fireEvent.paste(el, { clipboardData: { getData: () => text } });

  it('reads quoted cells the way Excel writes them', () => {
    expect(parseTsv('a\t"b\n""c"""\r\n1\t2\r\n')).toEqual([['a', 'b\n"c"'], ['1', '2']]);
    expect(parseTsv('')).toEqual([]);
  });
  it('pastes past the last row, keeps a bad value and marks it, and undoes in one step', () => {
    render(<Demo />);
    fireEvent.pointerDown(cell(1, 0));
    paste(cell(1, 0), 'Tape\t1,200\nGlue\tlots');
    expect(cell(1, 1)).toHaveTextContent('1,200');
    expect(cell(2, 0)).toHaveTextContent('Glue');
    expect(cell(2, 1)).toHaveTextContent('lots');
    expect(cell(2, 1)).toHaveAttribute('aria-invalid', 'true');
    fireEvent.keyDown(cell(1, 0), { key: 'z', ctrlKey: true });
    expect(cell(1, 0)).toHaveTextContent('Box');
    expect(cell(2, 0)).toBeNull();
    fireEvent.keyDown(cell(1, 0), { key: 'z', ctrlKey: true, shiftKey: true });
    expect(cell(2, 0)).toHaveTextContent('Glue');
  });
  it('types over a cell, moves down on Enter and leaves it alone on Escape', () => {
    render(<Demo />);
    fireEvent.keyDown(cell(0, 0), { key: 'ArrowRight' });
    fireEvent.keyDown(cell(0, 1), { key: '9' });
    fireEvent.keyDown(screen.getByLabelText('Qty, row 1'), { key: 'Enter' });
    expect(cell(0, 1)).toHaveTextContent('9');
    expect(document.activeElement).toBe(cell(1, 1));
    fireEvent.keyDown(cell(1, 1), { key: '3' });
    fireEvent.keyDown(screen.getByLabelText('Qty, row 2'), { key: 'Escape' });
    expect(cell(1, 1)).toHaveTextContent('7');
    fireEvent.keyDown(cell(1, 1), { key: 'ArrowUp', shiftKey: true });
    expect(screen.getByText('16')).toBeInTheDocument(); // the sum
  });
});

describe('csv import', () => {
  const fields: ImportField[] = [{ key: 'name', label: 'Full name', required: true, aliases: ['employee'] }, { key: 'email', label: 'Email', required: true, type: 'email', aliases: ['mail id'] }, { key: 'team', label: 'Team' }];
  it('reads commas, semicolons, quotes and a byte-order mark', () => {
    expect(parseCsv('\uFEFFa,b\r\n"x, y","say ""hi"""\r\n\r\n')).toEqual([['a', 'b'], ['x, y', 'say "hi"']]);
    expect(parseCsv('a;b\n1,5;2')).toEqual([['a', 'b'], ['1,5', '2']]);
  });
  it('matches columns by name or alias and uses each once', () => {
    expect(matchColumns(fields, ['Mail ID', 'Employee', 'Notes'])).toEqual({ name: 1, email: 0 });
  });
  it('lets a wrong row be fixed in place, and imports only rows that pass', () => {
    const done = vi.fn();
    render(<CsvImport fields={fields} noun="people" onImport={done} sample={'Employee,Mail ID\nAsha,asha@a.example\nLata,lata\n,x@a.example'} />);
    fireEvent.click(screen.getByRole('button', { name: 'Try a sample' }));
    fireEvent.click(screen.getByRole('button', { name: 'Check the people' }));
    expect(screen.getByRole('heading')).toHaveTextContent('1 ready, 2 to fix');
    fireEvent.change(screen.getByLabelText('Email, row 3'), { target: { value: 'lata@a.example' } });
    expect(screen.getByText('Fixed')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Import 2 people' }));
    expect(done).toHaveBeenCalledWith([{ name: 'Asha', email: 'asha@a.example', team: '' }, { name: 'Lata', email: 'lata@a.example', team: '' }]);
    expect(screen.getByText('1 was left out.')).toBeInTheDocument();
  });
});

describe('shift roster', () => {
  const days = ['Mon', 'Tue', 'Wed'];
  const shifts = [{ id: 'day', name: 'Day', start: 7, end: 15, need: 1 }, { id: 'night', name: 'Night', start: 22, end: 31, need: 1 }];
  const asha = { id: 'a', name: 'Asha', maxHours: 16, off: ['Wed'] };
  it('finds short rest after a night shift and work on leave', () => {
    expect(rosterProblems(asha, days, shifts, { 'a:Mon': 'night', 'a:Tue': 'day' })).toEqual({ Tue: 'Only 0 hours of rest after night' });
    expect(rosterProblems(asha, days, shifts, { 'a:Mon': 'day', 'a:Tue': 'day' })).toEqual({});
    expect(rosterProblems(asha, days, shifts, { 'a:Wed': 'day' })).toEqual({ Wed: 'On leave this day' });
  });
  it('places a shift by key, counts hours over contract and clears the shortage', () => {
    const Demo = () => { const [v, set] = React.useState<Roster>({ 'a:Mon': 'day' }); return <ShiftRoster people={[asha]} days={days} shifts={shifts} value={v} onValueChange={set} />; };
    render(<Demo />);
    const row = screen.getByRole('row', { name: /^Night, needs/ });
    expect(within(row).getAllByText('1 short')).toHaveLength(3);
    fireEvent.keyDown(screen.getByRole('gridcell', { name: 'Asha, Tue: free' }), { key: '2' });
    expect(within(row).getAllByText('1 short')).toHaveLength(2);
    expect(screen.getByText('1 over')).toBeInTheDocument();
  });
});
