import { GROUPS, blocks, categories, components, dashboards } from '@/registry';
import { recipes } from '@/recipes';
import { flutterSlugs, htmlSlugs } from '@/site/docs/platform-lists';

export interface Page { path: string; title: string; description: string; /** A picture for link previews, under public/. */ image?: string; /** The same content has its own page there: kept out of the sitemap and search results. */ sameAs?: string }

const NAME = 'befui · React components and work screens';
const one: [path: string, title: string, description: string][] = [
  ['/docs', 'Getting started', 'Add React components and finished work screens to a new or existing Vite or Next.js app with one command.'],
  ['/components', 'Components', `${components.length} React components on Radix and Tailwind, in ${categories.length} groups. Each is one file you copy into your project.`],
  ['/blocks', 'Blocks', 'Pages every app needs: sign in, settings, checkout, invoices. Copy one into your React app.'],
  ['/dashboards', 'Dashboards', `${dashboards.length} work screens for ERP, CRM, people and money, built in React. Try them here and copy one with a command.`],
  ['/recipes', 'Step by step', 'Whole features built up one step at a time, with the code for every step.'],
  ['/html', 'HTML and htmx', `${htmlSlugs.length} components as plain HTML tags. One stylesheet and one script, for htmx, Django, Rails, PHP or a static page.`],
  ['/flutter', 'Flutter', `${flutterSlugs.length} Flutter widgets for Android and iOS with the same design as the React components.`],
  ['/ai', 'Use with AI', 'Let Claude Code, Cursor or Copilot search befui, read a component and add it for you.'],
  ['/changelog', 'What changed', 'What was added, changed and fixed in each version of befui.'],
  ['/icons', 'Icons', 'Hand-drawn icons on one 24px grid. Click one to copy it. No icon package.'],
  ['/fonts', 'Fonts', 'Font pairings to try on befui components, with the lines to copy.'],
  ['/themes', 'Themes', 'Ready colour palettes for befui. Pick one and see every component change.'],
];

/** Every address of the site. App names the tab from it and scripts/prerender.mjs writes one HTML file for each. */
export const pages: Page[] = [
  { path: '/', title: NAME, description: 'Dashboards for ERP, CRM, people and money, and the React components they are built from. One command copies any of them into your project. Also as HTML tags and Flutter widgets.' },
  ...one.map(([path, title, description]) => ({ path, title: `${title} · befui`, description })),
  ...categories.map((c) => ({ path: `/groups/${c.toLowerCase()}`, title: `${c} components · befui`, description: GROUPS[c].about })),
  ...components.map((c) => ({ path: `/components/${c.slug}`, title: `${c.name} · befui`, description: c.description, image: `thumbs/${c.slug}-light.webp` })),
  ...components.filter((c) => htmlSlugs.includes(c.slug)).map((c) => ({ path: `/html/${c.slug}`, title: `${c.name} in HTML · befui`, description: `${c.description} As a plain HTML tag, <bef-${c.slug}>.`, image: `thumbs/${c.slug}-light.webp` })),
  ...components.filter((c) => flutterSlugs.includes(c.slug)).map((c) => ({ path: `/flutter/${c.slug}`, title: `${c.name} in Flutter · befui`, description: `${c.description} As a Flutter widget.`, image: `flutter/${c.slug}-light.webp` })),
  ...([['blocks', blocks], ['dashboards', dashboards]] as const).flatMap(([base, list]) => list.flatMap((s) => [
    { path: `/${base}/${s.slug}`, title: `${s.name} · befui`, description: s.description, image: `thumbs/block-${s.slug}-light.webp` },
    { path: `/view/${s.slug}`, title: `${s.name} · befui`, description: s.description, image: `thumbs/block-${s.slug}-light.webp`, sameAs: `/${base}/${s.slug}` },
  ])),
  ...recipes.map((r) => ({ path: `/recipes/${r.slug}`, title: `${r.title}, step by step · befui`, description: r.summary })),
];

const byPath = new Map(pages.map((p) => [p.path, p]));
export const titleOf = (path: string) => byPath.get(path === '/home' ? '/' : path)?.title ?? 'Page not found · befui';
