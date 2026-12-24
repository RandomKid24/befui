// Where the source lives. Components and examples sit in one folder per group (src/components/ui/<group>/<slug>.tsx), but everyone imports `@/components/ui/<slug>`,
// because that is where the file lands in an app that installs it. This file is the only place that knows both.
import fs from 'node:fs';
import path from 'node:path';

const UI = 'src/components/ui';

const scan = (dir) => new Map(fs.readdirSync(dir, { recursive: true }).map(String).filter((f) => f.endsWith('.tsx')).map((f) => [path.basename(f, '.tsx'), `${dir}/${f.split(path.sep).join('/')}`]).sort(([a], [b]) => (`${a}.tsx` < `${b}.tsx` ? -1 : 1)));

/** slug -> path from the project root. */
export const uiFiles = () => scan(UI);
export const exampleFiles = () => scan('src/examples');

/** The text as it is published: components in an app sit side by side, so they import each other as `./slug`. */
export const published = (text) => text.replace(/from '@\/components\/ui\/([\w-]+)'/g, "from './$1'");

/** slug -> published text. */
export const uiSources = () => Object.fromEntries([...uiFiles()].map(([slug, file]) => [slug, published(fs.readFileSync(file, 'utf8'))]));

/** Whole screens, installed as `block:<slug>`: page blocks and dashboards. slug -> path. */
export const screenFiles = () => new Map([...scan('src/blocks'), ...scan('src/dashboards')].filter(([, file]) => file.split('/').length === 3));
/** Parts that belong to one screen only: src/blocks/<slug>/<part>.tsx. They travel with it and are not listed. */
export const screenParts = (slug) => [...scan('src/blocks')].map(([, file]) => file).filter((file) => file.startsWith(`src/blocks/${slug}/`));

/** All registry entries as one text, for the scripts that read names and descriptions out of it. */
export const registryText = () => ['src/registry/components', 'src/registry'].flatMap((d) => fs.readdirSync(d).filter((f) => f.endsWith('.ts')).map((f) => fs.readFileSync(`${d}/${f}`, 'utf8'))).join('\n');

let files = uiFiles();
export const uiPath = (slug) => {
  if (!files.has(slug) || !fs.existsSync(files.get(slug))) files = uiFiles(); // a file was added or moved while the dev server runs
  const file = files.get(slug);
  return file && path.resolve(file);
};

/** Vite plugin: `@/components/ui/<slug>` finds the file in its group folder. (By the time it runs, `@` is already the src folder.) */
export const uiGroups = () => ({
  name: 'ui-groups',
  enforce: 'pre',
  resolveId(id) {
    const slug = /\/components\/ui\/([\w-]+)$/.exec(id)?.[1];
    return slug ? (uiPath(slug) ?? null) : null;
  },
});
