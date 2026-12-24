import * as React from 'react';
import { DirectionProvider } from '@radix-ui/react-direction';
import { ExternalLinkIcon, MonitorIcon, MoonIcon, PhoneIcon, SunIcon, TabletIcon } from '@/components/ui/icons';
import { Segmented } from '@/components/ui/segmented';
import { Tooltip } from '@/components/ui/tooltip';
import { cn } from '@/lib/utils';
import { useDark } from '@/site/shell/client';
import { Link } from '@/site/shell/router';
import { CodeBlock } from './code';

const widths = { full: '100%', tablet: '768px', mobile: '390px' } as const;
type Width = keyof typeof widths;

const tool = 'inline-flex h-8 items-center gap-1.5 rounded-md px-2 text-xs font-medium text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-2 focus-visible:ring-ring/40 aria-pressed:bg-primary/10 aria-pressed:text-primary [&_svg]:size-4';

/**
 * One frame for every page: the demo running, and the code that draws it straight underneath. No tabs, so nothing is hidden.
 * `bleed` drops the dotted backdrop and padding for page-size screens; `view` adds a link to the screen on its own page.
 */
export function Preview({ children, code, title, bleed, view, className }: { children: React.ReactNode; code: string; title: string; bleed?: boolean; view?: string; className?: string }) {
  const [width, setWidth] = React.useState<Width>('full');
  const [flip, setFlip] = React.useState(false);
  const [rtl, setRtl] = React.useState(false);
  const dark = useDark() !== flip;
  return (
    <div className="min-w-0 overflow-hidden rounded-xl border">
      <div className="flex items-center justify-between gap-2 border-b bg-muted/40 py-1.5 pe-1.5 ps-4">
        <span className="text-[13px] font-medium">Preview</span>
        <div className="flex items-center gap-1">
          <Segmented<Width>
            className="hidden sm:inline-flex"
            value={width}
            onValueChange={setWidth}
            options={[
              { value: 'full', label: <Tooltip content="Full width"><MonitorIcon aria-label="Full width" /></Tooltip> },
              { value: 'tablet', label: <Tooltip content="Tablet, 768px"><TabletIcon aria-label="Tablet width" /></Tooltip> },
              { value: 'mobile', label: <Tooltip content="Phone, 390px"><PhoneIcon aria-label="Phone width" /></Tooltip> },
            ]}
          />
          <Tooltip content={dark ? 'See it in light' : 'See it in dark'}><button type="button" aria-label="Preview in the other theme" aria-pressed={flip} onClick={() => setFlip(!flip)} className={tool}>{dark ? <SunIcon /> : <MoonIcon />}</button></Tooltip>
          <Tooltip content={rtl ? 'Back to left to right' : 'See it right to left'}><button type="button" aria-pressed={rtl} onClick={() => setRtl(!rtl)} className={tool}>RTL</button></Tooltip>
          {view && <Link to={view} target="_blank" className={tool}><ExternalLinkIcon /> Full page</Link>}
        </div>
      </div>
      <div className={cn('transition-colors', width !== 'full' && 'bg-muted/60')}>
        <div
          className={cn(
            'mx-auto bg-background text-foreground transition-[max-width] duration-(--dur-slow) ease-(--ease-out)',
            flip && (dark ? 'dark' : 'light'),
            width !== 'full' && 'border-x',
            bleed ? 'bg-muted/40 p-3 sm:p-5' : 'flex min-h-64 items-center justify-center bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] p-6 sm:p-10',
            className,
          )}
          style={{ maxWidth: widths[width] }}
          dir={rtl ? 'rtl' : undefined}
        >
          {/* dir on the wrapper flips CSS; Radix components (menus, tabs, toggle groups) read their arrow-key direction from this provider instead. */}
          <DirectionProvider dir={rtl ? 'rtl' : 'ltr'}>
            <div data-stage className={bleed ? 'w-full' : 'max-w-full has-[>:only-child]:grid has-[>:only-child]:w-full has-[>:only-child]:grid-cols-[minmax(0,1fr)] has-[>:only-child]:justify-items-center'}>{children}</div>
          </DirectionProvider>
        </div>
      </div>
      <CodeBlock code={code} title={title} maxHeight={bleed ? 220 : 340} className="rounded-none border-0 border-t" />
    </div>
  );
}
