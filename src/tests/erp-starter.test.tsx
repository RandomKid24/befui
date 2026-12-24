import { act, fireEvent, render, screen, within } from '@testing-library/react';
import { readFileSync } from 'node:fs';
import { afterEach, beforeAll, expect, it } from 'vitest';
import { axe } from 'vitest-axe';
import ErpStarter from '@/blocks/erp-starter';

beforeAll(() => { HTMLElement.prototype.scrollTo ??= () => {}; });
afterEach(() => { location.hash = ''; });
const open = (to: string) => act(() => { location.hash = to; window.dispatchEvent(new Event('hashchange')); });
const nav = (name: RegExp) => within(screen.getByRole('navigation')).getByRole('link', { name });
const rupees = (s: string | null) => Number(s!.replace(/[^\d.]/g, ''));

it('a payment on one bill shows everywhere', async () => {
  const { container } = render(<ErpStarter />);
  const late = Number(nav(/^Bills/).textContent!.replace(/\D/g, ''));
  open('bills');
  fireEvent.click(screen.getByRole('radio', { name: 'Late' }));
  expect(screen.getByText(`${late} rows`)).toBeTruthy();
  fireEvent.click(screen.getAllByRole('row')[1]!);
  act(() => { window.dispatchEvent(new Event('hashchange')); });
  const pay = within(screen.getByRole('region', { name: 'Payments' }));
  expect((await axe(container)).violations).toEqual([]);
  fireEvent.change(pay.getByLabelText('Amount received'), { target: { value: '100000000' } });
  fireEvent.click(pay.getByRole('button', { name: 'Record the payment' }));
  expect(pay.getByText('Still to pay')).toBeTruthy(); // more than the bill: refused
  const left = rupees(pay.getAllByText(/^₹/)[0]!.textContent);
  fireEvent.change(pay.getByLabelText('Amount received'), { target: { value: String(left) } });
  fireEvent.click(pay.getByRole('button', { name: 'Record the payment' }));
  expect(pay.getByText('Paid in full')).toBeTruthy();
  expect(nav(/^Bills/)).toHaveTextContent(String(late - 1));
});

it('an approved bill waits in the accounts, and a wrong address says so', () => {
  render(<ErpStarter />);
  fireEvent.click(screen.getByRole('button', { name: 'Approve, Foam and fabric' }));
  open('accounts');
  fireEvent.click(screen.getByRole('tab', { name: /^To pay/ }));
  expect(screen.getByRole('table')).toHaveTextContent('Foam Works');
  open('bills/INV-1');
  expect(screen.getByRole('heading', { name: 'Nothing here' })).toBeTruthy();
});

it('starts with the sign-in page when nobody is signed in', () => {
  render(<ErpStarter user={null} />);
  fireEvent.click(screen.getByRole('button', { name: 'Sign in' }));
  expect(nav(/^Overview/)).toHaveAttribute('aria-current', 'page');
});

it('one command brings the parts it is made of', () => {
  const item = JSON.parse(readFileSync('public/r/block-erp-starter.json', 'utf8')) as { requires: string[]; files: { path: string; content: string }[] };
  expect(item.files.map((f) => f.path)).toEqual(['blocks/erp-starter.tsx', 'blocks/erp-starter/accounts.tsx', 'blocks/erp-starter/overview.tsx']);
  expect(item.requires).toEqual(expect.arrayContaining(['work-screen', 'invoice-entry']));
  expect(item.files[0]!.content).not.toContain('@/dashboards/');
});
