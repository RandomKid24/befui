'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { PrinterIcon } from '@/components/ui/icons';
import { cn } from '@/lib/utils';

/** Width and height in millimetres. `receipt` is the 80 mm roll of a counter printer. */
const PAPER = { A4: [210, 297], A5: [148, 210], Letter: [216, 279], receipt: [80, 297] } as const;
export type Paper = keyof typeof PAPER;

/**
 * Prints one part of the page and nothing else: no menu, no buttons, always the light colours. It opens the print window, where a PDF can be saved too.
 * Anything with the class `print:hidden` is left out. It prints a copy, so what somebody typed into a field and what is drawn on a canvas do not come along.
 */
export function printElement(el: HTMLElement, { paper = 'A4', margin = 14, title = document.title }: { paper?: Paper; /** In millimetres. */ margin?: number; /** The name of the PDF. */ title?: string } = {}) {
  const frame = document.createElement('iframe');
  frame.setAttribute('aria-hidden', 'true');
  frame.style.cssText = `position:fixed;inset-inline-start:-9999px;border:0;width:${PAPER[paper][0]}mm;height:${PAPER[paper][1]}mm`;
  const root = document.documentElement, safe = (s: string) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
  const styles = [...document.querySelectorAll<HTMLElement>('style, link[rel="stylesheet"]')].map((s) => s.outerHTML).join('');
  frame.srcdoc = `<!doctype html><html lang="${safe(root.lang)}" dir="${safe(root.dir)}" class="light" style="${safe(root.style.cssText)}"><head><base href="${safe(location.href)}"><title>${safe(title)}</title>${styles}<style>@page{size:${PAPER[paper].map((n) => `${n}mm`).join(' ')};margin:${margin}mm}body{background:none!important;print-color-adjust:exact;-webkit-print-color-adjust:exact}</style></head><body>${el.outerHTML}</body></html>`;
  frame.onload = () => {
    const page = frame.contentWindow!;
    page.onafterprint = () => frame.remove();
    void Promise.resolve(page.document.fonts?.ready).then(() => { page.focus(); page.print(); });
  };
  document.body.append(frame);
}

/**
 * A sheet of paper on the screen, at the size it prints. The header and the footer come back on every page, and rows are not cut in half.
 * The button prints only the sheet. Use `printElement` to print something else, such as a report.
 */
export function PrintSheet({ paper = 'A4', margin = 14, title, header, footer, actions, children, className }: {
  paper?: Paper; /** In millimetres. */ margin?: number;
  /** The name of the PDF, and of the sheet for screen readers. */
  title: string;
  header?: React.ReactNode; footer?: React.ReactNode;
  /** Beside the print button. */
  actions?: React.ReactNode;
  children: React.ReactNode; className?: string;
}) {
  const sheet = React.useRef<HTMLTableElement>(null), [w, h] = PAPER[paper];
  return (
    <div className={cn('@container w-full overflow-x-auto rounded-xl bg-muted p-4 sm:p-6', className)}>
      <div className="mx-auto mb-4 flex items-center justify-end gap-2" style={{ maxWidth: `${w}mm` }}>{actions}<Button variant="outline" size="sm" onClick={() => sheet.current && printElement(sheet.current, { paper, margin, title })}><PrinterIcon />Print</Button></div>
      <div role="document" aria-label={title} className="light mx-auto bg-background text-foreground shadow-lg shadow-black/10" style={{ width: '100%', maxWidth: `${w}mm`, minHeight: paper === 'receipt' ? undefined : `min(${h}mm, ${(h / w) * 100}cqw)`, padding: `min(${margin}mm, 7cqw)` }}>
        {/* a table, because browsers repeat its head and foot on every printed page */}
        <table ref={sheet} role="presentation" className={cn('w-full border-collapse text-foreground [&_tr]:break-inside-avoid', paper === 'receipt' ? 'text-[12px]' : 'text-[13px]')}>
          {header && <thead><tr><td className="p-0 pb-6 align-top">{header}</td></tr></thead>}
          <tbody><tr className="break-inside-auto!"><td className="p-0 align-top">{children}</td></tr></tbody>
          {footer && <tfoot><tr><td className="p-0 pt-6 align-bottom text-xs text-muted-foreground">{footer}</td></tr></tfoot>}
        </table>
      </div>
    </div>
  );
}
