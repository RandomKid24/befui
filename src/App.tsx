import * as React from 'react';
import { Shell } from '@/site/shell/layout';
import { Home } from '@/site/home/landing';
import { useRoute } from '@/site/shell/router';
import { blocks, categories, components, dashboards } from '@/registry';

// Every page except the home page loads when it is first visited, so the first paint only needs the shell and the hero.
const named = <K extends string>(load: () => Promise<Record<K, React.ComponentType<any>>>, key: K) => React.lazy(() => load().then((m) => ({ default: m[key] })));
const list = () => import('@/site/pages/components-index');
const one = () => import('@/site/pages/component-page');
const screens = () => import('@/site/pages/screens');
const start = () => import('@/site/pages/getting-started');
const GettingStarted = named(start, 'GettingStarted');
const ComponentsIndex = named(list, 'ComponentsIndex');
const GroupPage = named(list, 'GroupPage');
const ComponentPage = named(one, 'ComponentPage');
const BlocksIndex = named(screens, 'BlocksIndex');
const DashboardsIndex = named(screens, 'DashboardsIndex');
const ScreenPage = named(screens, 'ScreenPage');
const ScreenView = named(screens, 'ScreenView');
const NotFound = named(() => import('@/site/pages/parts'), 'NotFound');
const Thumb = named(() => import('@/site/pages/thumb'), 'Thumb');
const IconsPage = named(() => import('@/site/pages/icons-page'), 'IconsPage');
const ThemesPage = named(() => import('@/site/pages/themes-page'), 'ThemesPage');
const FontsPage = named(() => import('@/site/pages/fonts-page'), 'FontsPage');
const AiPage = named(() => import('@/site/pages/ai-page'), 'AiPage');
const ChangelogPage = named(() => import('@/site/pages/changelog-page'), 'ChangelogPage');
const HtmlPage = named(() => import('@/site/pages/html-page'), 'HtmlPage');
const RecipesIndex = named(() => import('@/site/pages/recipes-page'), 'RecipesIndex');
const RecipePage = named(() => import('@/site/pages/recipes-page'), 'RecipePage');
const FlutterPage = named(() => import('@/site/pages/flutter-page'), 'FlutterPage');
const FlutterComponentPage = named(() => import('@/site/docs/platform'), 'FlutterComponentPage');
const HtmlComponentPage = named(() => import('@/site/docs/platform'), 'HtmlComponentPage');

const chunks: Record<string, () => Promise<unknown>> = {
  icons: () => import('@/site/pages/icons-page'), themes: () => import('@/site/pages/themes-page'), fonts: () => import('@/site/pages/fonts-page'), ai: () => import('@/site/pages/ai-page'),
  changelog: () => import('@/site/pages/changelog-page'), html: () => import('@/site/pages/html-page'), recipes: () => import('@/site/pages/recipes-page'),
  flutter: () => import('@/site/pages/flutter-page'), docs: start, components: () => Promise.all([list(), one()]), groups: list, blocks: screens, dashboards: screens,
};

const fallback = <div className="h-64 animate-pulse rounded-xl bg-muted/50" aria-hidden />;

const PAGES: Record<string, string> = { docs: 'Getting started', components: 'Components', groups: 'Components', blocks: 'Blocks', dashboards: 'Dashboards', recipes: 'Step by step', html: 'HTML and htmx', flutter: 'Flutter', ai: 'Use with AI', changelog: 'Changelog', icons: 'Icons', fonts: 'Fonts', themes: 'Themes' };

export default function App() {
  const path = useRoute();
  // fetch the docs pages while the browser is idle on the home page
  React.useEffect(() => {
    const idle = window.requestIdleCallback ?? ((f: () => void) => setTimeout(f, 1500));
    idle(() => { void list(); void one(); });
    // and fetch a section's code as soon as the pointer or focus reaches a link to it
    const warm = (e: Event) => {
      const to = (e.target as Element).closest?.('a[href^="#/"]')?.getAttribute('href')?.split('/')[1];
      if (to) void chunks[to]?.();
    };
    document.addEventListener('pointerover', warm, { passive: true });
    document.addEventListener('focusin', warm);
    return () => { document.removeEventListener('pointerover', warm); document.removeEventListener('focusin', warm); };
  }, []);
  const [, section, slug] = path.split('/');
  const home = path === '/' || section === 'home'; // /home is the landing page's own address; / still opens it

  // each address names itself in the tab and in shared links
  React.useEffect(() => {
    const all = section === 'components' || section === 'html' || section === 'flutter' ? components : section === 'blocks' || section === 'dashboards' ? [...blocks, ...dashboards] : [];
    const name = home ? '' : (all.find((x) => x.slug === slug)?.name ?? (section === 'groups' ? categories.find((c) => c.toLowerCase() === slug) : undefined) ?? PAGES[section!] ?? 'Page not found');
    document.title = name ? `${name} · befui` : 'befui · React components and work screens';
  }, [home, section, slug]);

  // bare demo for scripts/gen-thumbs.mjs to photograph, no site chrome
  if (section === 'thumb') return <React.Suspense fallback={null}><Thumb slug={slug} /></React.Suspense>;

  // one screen on its own, edge to edge: the "Full page" link on every block and dashboard
  if (section === 'view') return <React.Suspense fallback={null}><ScreenView slug={slug ?? ''} /></React.Suspense>;

  // pages you read get the sidebar; whole screens, icons, themes and the home page get the full width
  const sidebar = !home && !['icons', 'themes', 'dashboards', 'blocks'].includes(section!) && !(section === 'recipes' && slug);
  const index = !slug && ['components', 'recipes'].includes(section!);
  let page;
  if (home) page = <Home />;
  else if (section === 'docs') page = <GettingStarted />;
  else if (section === 'components') page = slug ? <ComponentPage slug={slug} /> : <ComponentsIndex />;
  else if (section === 'groups') page = <GroupPage slug={slug ?? ''} />;
  else if (section === 'ai') page = <AiPage />;
  else if (section === 'recipes') page = slug ? <div className="mx-auto max-w-[88rem] px-4 py-10 pb-24 sm:px-6"><RecipePage slug={slug} /></div> : <RecipesIndex />;
  else if (section === 'html') page = slug ? <HtmlComponentPage slug={slug} /> : <HtmlPage />;
  else if (section === 'flutter') page = slug ? <FlutterComponentPage slug={slug} /> : <FlutterPage />;
  else if (section === 'changelog') page = <ChangelogPage />;
  else if (section === 'icons') page = <IconsPage />;
  else if (section === 'fonts') page = <FontsPage />;
  else if (section === 'themes') page = <ThemesPage />;
  else if (section === 'dashboards') page = slug ? <ScreenPage kind="dashboards" slug={slug} /> : <DashboardsIndex />;
  else if (section === 'blocks') page = slug ? <ScreenPage kind="blocks" slug={slug} /> : <BlocksIndex />;
  else page = <NotFound />;

  return (
    <Shell path={path} sidebar={sidebar} toc={!index && section !== 'groups'}>
      <style>{`
        @keyframes rise { from { opacity: 0; transform: translateY(10px) scale(0.995) } to { opacity: 1; transform: none } }
        /* a page's sections rise in one after the other, and a demo fades up when it has loaded */
        [data-page] article > * { animation: rise 0.5s cubic-bezier(0.22, 1, 0.36, 1) both }
        [data-page] article > :nth-child(2) { animation-delay: 40ms } [data-page] article > :nth-child(3) { animation-delay: 80ms }
        [data-page] article > :nth-child(4) { animation-delay: 120ms } [data-page] article > :nth-child(5) { animation-delay: 160ms }
        [data-page] article > :nth-child(n+6) { animation-delay: 200ms }
        [data-stage] > * { animation: rise 0.45s cubic-bezier(0.22, 1, 0.36, 1) both }
        @keyframes page-in { from { opacity: 0 } to { opacity: 1 } }
        [data-page] { animation: page-in 0.28s ease-out both }
        /* a slow page shows a thin bar under the header after a short wait, and nothing at all when it is quick */
        @keyframes routing { 0% { transform: scaleX(0); opacity: 1 } 60% { transform: scaleX(0.7) } 100% { transform: scaleX(0.92); opacity: 1 } }
        html[data-routing]::before { content: ''; position: fixed; inset: 0 0 auto 0; z-index: 60; height: 2px; background: var(--primary); transform-origin: left; opacity: 0; animation: routing 2.4s 0.18s cubic-bezier(0.22, 1, 0.36, 1) forwards }
        @media (prefers-reduced-motion: reduce) { [data-page], [data-page] article > *, [data-stage] > * { animation: none !important } }
      `}</style>
      <React.Suspense fallback={fallback}><div data-page key={path}>{page}</div></React.Suspense>
    </Shell>
  );
}
