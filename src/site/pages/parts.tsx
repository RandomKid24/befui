import * as React from 'react';
import { ArrowRightIcon, SearchIcon } from '@/components/ui/icons';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { SpotlightCard } from '@/components/ui/spotlight-card';
import { useSource, type Entry } from '@/registry';
import { CodeBlock } from '@/site/docs/code';
import { Preview } from '@/site/docs/preview';
import { hasFlutter, hasHtml } from '@/site/docs/platform-lists';
import { Link } from '@/site/shell/router';
import { useMounted } from '@/site/shell/client';
import { cn } from '@/lib/utils';

// Pieces the docs pages share.

export const h1 = 'text-3xl font-semibold tracking-tight sm:text-4xl';
export const h2 = 'mt-12 mb-4 scroll-mt-20 text-xl font-semibold tracking-tight';

export const thumb = (slug: string, mode: string) => `${import.meta.env.BASE_URL}thumbs/${slug}-${mode}.webp`;

/** The photograph of a whole screen, made by scripts/gen-thumbs.mjs at 1360px wide. One picture per theme; the other one never loads. */
export function ScreenShot({ slug, className, eager }: { slug: string; className?: string; eager?: boolean }) {
  return (
    <>
      <img src={thumb(`block-${slug}`, 'light')} alt="" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} width={1020} height={645} className={cn(className, 'dark:hidden')} />
      <img src={thumb(`block-${slug}`, 'dark')} alt="" loading="lazy" width={1020} height={645} className={cn(className, 'hidden dark:block')} />
    </>
  );
}

export const ComponentCard = React.memo(function ComponentCard({ c }: { c: Entry }) {
  // A static picture of the demo, made by scripts/gen-thumbs.mjs. Live demos in 270 cards made this page slow; lazy images cost nothing off screen.
  return (
    <Link to={`/components/${c.slug}`} className="group block h-full rounded-xl outline-none [contain-intrinsic-size:auto_270px] [content-visibility:auto] focus-visible:ring-2 focus-visible:ring-ring/50">
      <SpotlightCard className="h-full p-0 hover:translate-y-0">
        <div className="aspect-[8/5] overflow-hidden border-b bg-muted/40">
          <img src={thumb(c.slug, 'light')} alt="" loading="lazy" width={896} height={560} className="size-full object-cover dark:hidden" />
          <img src={thumb(c.slug, 'dark')} alt="" loading="lazy" width={896} height={560} className="hidden size-full object-cover dark:block" />
        </div>
        <div className="p-4">
          <div className="flex items-center justify-between">
            <p className="flex items-center gap-2 text-sm font-semibold">{c.name}{c.isNew && <Badge variant="primary">New</Badge>}</p>
            <ArrowRightIcon className="size-4 text-muted-foreground/0 transition-[color,transform] group-hover:translate-x-0.5 group-hover:text-muted-foreground" />
          </div>
          <p className="mt-1 line-clamp-2 text-[13px] text-muted-foreground">{c.description}</p>
        </div>
      </SpotlightCard>
    </Link>
  );
});

/** Dense one-line version of a card, for scanning a long category quickly. */
export const ComponentRow = React.memo(function ComponentRow({ c }: { c: Entry }) {
  return (
    <Link to={`/components/${c.slug}`} className="group grid grid-cols-[minmax(0,11rem)_1fr_auto] items-center gap-4 px-3 py-2.5 outline-none transition-colors hover:bg-secondary/60 focus-visible:bg-secondary/60 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50 max-sm:grid-cols-[1fr_auto]">
      <span className="flex items-center gap-2 text-sm font-medium">{c.name}{c.isNew && <Badge variant="primary">New</Badge>}</span>
      <span className="truncate text-[13px] text-muted-foreground max-sm:hidden">{c.description}</span>
      <span className="flex w-[11.5rem] items-center justify-end gap-1 text-[11px] font-medium text-muted-foreground max-sm:w-auto">
        <span className="rounded bg-secondary px-1.5 py-0.5">React</span>
        {hasHtml(c.slug) && <span className="rounded bg-secondary px-1.5 py-0.5">HTML</span>}
        {hasFlutter(c.slug) && <span className="rounded bg-secondary px-1.5 py-0.5">Flutter</span>}
      </span>
    </Link>
  );
});

export const demoFallback = <div className="h-24 w-full animate-pulse rounded-lg bg-muted/60" aria-label="Loading example" />;

/** Preview whose demo and code text load on demand. `wait` is what shows until the demo runs. */
export function LazyPreview({ load, children, wait = demoFallback, ...rest }: Omit<React.ComponentProps<typeof Preview>, 'code'> & { load: () => Promise<string>; wait?: React.ReactNode }) {
  const live = useMounted(); // a demo may show today's date or a random number, so it is never part of the ready-made HTML
  return <Preview {...rest} code={useSource(load)}>{live ? <React.Suspense fallback={wait}>{children}</React.Suspense> : wait}</Preview>;
}
export function LazyCode({ load, title, maxHeight }: { load: () => Promise<string>; title: string; maxHeight?: number }) {
  return <CodeBlock code={useSource(load)} title={title} maxHeight={maxHeight} />;
}

export function PrevNext<T extends { slug: string; name: string }>({ list, slug, base, label }: { list: T[]; slug: string; base: string; label?: (x: T) => string }) {
  const i = list.findIndex((x) => x.slug === slug);
  const prev = list[i - 1];
  const next = list[i + 1];
  const side = (x: T | undefined, dir: 'prev' | 'next') =>
    x ? (
      <Link to={`${base}/${x.slug}`} className={cn('group flex flex-col gap-0.5 rounded-xl border px-4 py-3 outline-none transition-colors hover:border-primary/50 hover:bg-secondary/50 focus-visible:ring-2 focus-visible:ring-ring/50', dir === 'next' && 'items-end text-right')}>
        <span className="text-xs text-muted-foreground">{dir === 'prev' ? '← Previous' : 'Next →'}{label && ` · ${label(x)}`}</span>
        <span className="text-sm font-semibold">{x.name}</span>
      </Link>
    ) : <span />;
  return <div className="mt-16 grid grid-cols-2 gap-3 border-t pt-6">{side(prev, 'prev')}{side(next, 'next')}</div>;
}

export function NotFound() {
  return (
    <div className="mx-auto max-w-md py-24">
      <EmptyState icon={<SearchIcon />} title="404, that page does not exist" description="It may have moved or been removed." action={<div className="flex flex-wrap justify-center gap-2"><Button asChild variant="outline"><Link to="/dashboards">See the dashboards</Link></Button><Button asChild variant="outline"><Link to="/components">See all components</Link></Button></div>} />
    </div>
  );
}
