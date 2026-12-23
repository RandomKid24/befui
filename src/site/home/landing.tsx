import * as React from 'react';
import { useBench } from '@/site/pages/bench';
import '@/site/shell/site.css';
import { Hero } from './hero';
import { Shelf } from './shelf';
import { Wall } from './wall';

const Below = React.lazy(() => import('./below'));

/** Screens first, then the parts they are made of, then how a part gets into a project, and last where and how it runs. */
export function Home() {
  const bench = useBench(); // the hero's swatches and the theme section drive the same page
  return (
    <>
      <div className="ink-band overflow-clip"><Hero bench={bench} /><Wall /></div>
      <Shelf />
      <React.Suspense fallback={null}><Below bench={bench} /></React.Suspense>
    </>
  );
}
