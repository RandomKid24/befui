import * as React from 'react';
import { DirectionProvider } from '@radix-ui/react-direction';
import { Button } from '@/components/ui/button';
import { DropdownMenu, DropdownMenuCheckboxItem, DropdownMenuContent, DropdownMenuSeparator, DropdownMenuTrigger } from '@/components/ui/dropdown-menu';
import { ChevronDownIcon, ExternalLinkIcon } from '@/components/ui/icons';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { cn } from '@/lib/utils';
import { useDark } from '@/site/shell/client';
import { Link } from '@/site/shell/router';
import { CodeBlock } from './code';

const widths = { full: ['Full width', '100%'], tablet: ['Tablet', '768px'], mobile: ['Phone', '390px'] } as const;
type Width = keyof typeof widths;

/**
 * One frame for every page: the demo running, with its code one tab away. How to look at it (width, theme, direction) is one menu.
 * `bleed` drops the dotted backdrop and padding for page-size screens; `view` adds a link to the screen on its own page.
 */
export function Preview({ children, code, title, bleed, view, className }: { children: React.ReactNode; code: string; title: string; bleed?: boolean; view?: string; className?: string }) {
  const [width, setWidth] = React.useState<Width>('full');
  const [flip, setFlip] = React.useState(false);
  const [rtl, setRtl] = React.useState(false);
  const dark = useDark() !== flip;
  return (
    <Tabs defaultValue="preview" className="min-w-0 overflow-hidden rounded-xl border">
      <div className="flex items-center justify-between gap-2 border-b bg-muted/40 p-1.5">
        <TabsList variant="pill"><TabsTrigger value="preview">Preview</TabsTrigger><TabsTrigger value="code">Code</TabsTrigger></TabsList>
        <div className="flex items-center gap-1">
          <DropdownMenu>
            <DropdownMenuTrigger asChild><Button variant="ghost" size="sm">{[width !== 'full' && widths[width][0], flip && (dark ? 'Dark' : 'Light'), rtl && 'Right to left'].filter(Boolean).join(', ') || 'View'}<ChevronDownIcon /></Button></DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <div className="max-sm:hidden">
                {(Object.keys(widths) as Width[]).map((w) => <DropdownMenuCheckboxItem key={w} checked={w === width} onCheckedChange={() => setWidth(w)}>{widths[w][0]}{w !== 'full' && <span className="ms-auto text-xs text-muted-foreground">{widths[w][1]}</span>}</DropdownMenuCheckboxItem>)}
                <DropdownMenuSeparator />
              </div>
              <DropdownMenuCheckboxItem checked={flip} onCheckedChange={setFlip}>{dark === flip ? 'Dark' : 'Light'}</DropdownMenuCheckboxItem>
              <DropdownMenuCheckboxItem checked={rtl} onCheckedChange={setRtl}>Right to left</DropdownMenuCheckboxItem>
            </DropdownMenuContent>
          </DropdownMenu>
          {view && <Button asChild variant="ghost" size="sm"><Link to={view} target="_blank"><ExternalLinkIcon /> Full page</Link></Button>}
        </div>
      </div>
      <TabsContent value="preview" forceMount className={cn('mt-0 transition-colors data-[state=inactive]:hidden', width !== 'full' && 'bg-muted/60')}>
        <div
          className={cn(
            'mx-auto bg-background text-foreground transition-[max-width] duration-(--dur-slow) ease-(--ease-out)',
            flip && (dark ? 'dark' : 'light'),
            width !== 'full' && 'border-x',
            bleed ? 'bg-muted/40 p-3 sm:p-5' : 'flex min-h-64 items-center justify-center bg-[radial-gradient(var(--border)_1px,transparent_1px)] [background-size:16px_16px] p-6 sm:p-10',
            className,
          )}
          style={{ maxWidth: widths[width][1] }}
          dir={rtl ? 'rtl' : undefined}
        >
          {/* dir on the wrapper flips CSS; Radix components (menus, tabs, toggle groups) read their arrow-key direction from this provider instead. */}
          <DirectionProvider dir={rtl ? 'rtl' : 'ltr'}>
            <div data-stage className={bleed ? 'w-full' : 'max-w-full has-[>:only-child]:grid has-[>:only-child]:w-full has-[>:only-child]:grid-cols-[minmax(0,1fr)] has-[>:only-child]:justify-items-center'}>{children}</div>
          </DirectionProvider>
        </div>
      </TabsContent>
      <TabsContent value="code" className="mt-0"><CodeBlock code={code} title={title} maxHeight={560} className="rounded-none border-0" /></TabsContent>
    </Tabs>
  );
}
