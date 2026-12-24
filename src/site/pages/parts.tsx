import * as React from 'react';
import { SearchIcon } from '@/components/ui/icons';
import { Button } from '@/components/ui/button';
import { EmptyState } from '@/components/ui/empty-state';
import { useSource, type Entry } from '@/registry';
import { CodeBlock } from '@/site/docs/code';
import { Preview } from '@/site/docs/preview';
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

/** A picture of the demo and its name. The picture is made by scripts/gen-thumbs.mjs: live demos in 340 cards made the page slow. */
export const ComponentCard = React.memo(function ComponentCard({ c }: { c: Entry }) {
  const img = 'size-full object-cover';
  return (
    <Link to={`/components/${c.slug}`} className="group block rounded-lg outline-none [contain-intrinsic-size:auto_190px] [content-visibility:auto] focus-visible:ring-2 focus-visible:ring-ring">
      <span className="block aspect-[8/5] overflow-hidden rounded-lg border bg-muted/40 transition-colors group-hover:border-primary">
        <img src={thumb(c.slug, 'light')} alt="" loading="lazy" width={896} height={560} className={cn(img, 'dark:hidden')} />
        <img src={thumb(c.slug, 'dark')} alt="" loading="lazy" width={896} height={560} className={cn(img, 'hidden dark:block')} />
      </span>
      <span className="mt-2 flex items-center gap-2 px-0.5 text-sm font-medium"><span className="truncate group-hover:text-primary">{c.name}</span>{c.isNew && <span className="text-xs text-primary">New</span>}</span>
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

export function PrevNext<T extends { slug: string; name: string }>({ list, slug, base }: { list: T[]; slug: string; base: string }) {
  const i = list.findIndex((x) => x.slug === slug);
  const prev = list[i - 1];
  const next = list[i + 1];
  const side = (x: T | undefined, dir: 'prev' | 'next') =>
    x ? (
      <Link to={`${base}/${x.slug}`} className={cn('group flex flex-col gap-0.5 rounded-xl border px-4 py-3 outline-none transition-colors hover:border-primary/50 hover:bg-secondary/50 focus-visible:ring-2 focus-visible:ring-ring/50', dir === 'next' && 'items-end text-right')}>
        <span className="text-xs text-muted-foreground">{dir === 'prev' ? '← Previous' : 'Next →'}</span>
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
