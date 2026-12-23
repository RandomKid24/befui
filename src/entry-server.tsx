import { prerender } from 'react-dom/static';
import App from './App';

export { pages } from './site/routes';

/** The finished HTML of one address, demos left out. Used by scripts/prerender.mjs. */
export async function render(path: string) {
  const { prelude } = await prerender(<App path={path} />, { progressiveChunkSize: Infinity, onError: (e) => { throw e; } });
  return new Response(prelude).text();
}
