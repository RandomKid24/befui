'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';

export interface UpdateItem {
  /** The thing by the name people use for it. */
  title: string;
  /** One sentence: what they can do now. */
  text: string;
  href?: string;
}
export interface UpdateBriefProps {
  title?: string;
  /** Shown as you write it: "Sunday 10 January". */
  date: string;
  /** A picture of the biggest change. */
  media?: React.ReactNode;
  /** The one thing people have to do themselves, if there is one. */
  todo?: React.ReactNode;
  /** Three to five. The rest belongs in a changelog. */
  items: UpdateItem[];
  /** Shows the button. Close the dialog here, and remember that they saw it. */
  onDone?: () => void;
  doneLabel?: string;
  className?: string;
}

/** What is new, in one small card: a date, a picture and a few short lines. Put it on a page or inside a Dialog. For the full history use Changelog. */
export function UpdateBrief({ title = "What's new", date, media, todo, items, onDone, doneLabel = 'Got it', className }: UpdateBriefProps) {
  return (
    <section aria-label={title} className={cn('w-full max-w-md rounded-xl border bg-card p-6', className)}>
      <h2 className="text-2xl font-semibold leading-tight tracking-tight">{title}</h2>
      <p className="mt-1 text-sm text-muted-foreground">{date}</p>
      {media && <div className="mt-5">{media}</div>}
      <ul className="mt-5 grid gap-4">
        {items.map((x) => (
          <li key={x.title}>
            <h3 className="text-base font-semibold">{x.href ? <a href={x.href} className="rounded-sm underline decoration-border underline-offset-4 outline-none hover:text-primary focus-visible:ring-2 focus-visible:ring-ring/50">{x.title}</a> : x.title}</h3>
            <p className="mt-0.5 text-[15px] leading-relaxed text-muted-foreground">{x.text}</p>
          </li>
        ))}
      </ul>
      {todo && <p className="mt-5 rounded-lg bg-warning/10 px-4 py-3 text-[15px] leading-relaxed">{todo}</p>}
      {onDone && <Button className="mt-6 w-full" onClick={onDone}>{doneLabel}</Button>}
    </section>
  );
}
