import path from 'path';
import { defineConfig } from 'vite';
// @ts-expect-error plain .mjs script, no types
import { buildManifest } from './scripts/html-manifest.mjs';
import { uiPath } from './scripts/source.mjs';

// Used by scripts/gen-html-demos.tsx (run with vite-node): every `@/components/ui/<name>` import becomes a module whose components are <bef-*> tag emitters.
const manifest = buildManifest() as Record<string, [string, string]>;
const shim = {
  name: 'tag-shim',
  enforce: 'pre' as const,
  resolveId(id: string, importer?: string) {
    if (id.startsWith('\0shim:')) return id;
    const slug = /\/components\/ui\/([\w-]+)$/.exec(id)?.[1];
    if (!slug) return null;
    return importer?.includes('/components/ui/') ? uiPath(slug) : `\0shim:${slug}`; // components keep using each other for real; only examples get tags
  },
  load(id: string) {
    if (!id.startsWith('\0shim:')) return null;
    const slug = id.slice(6);
    const real = uiPath(slug);
    const mine = Object.entries(manifest).filter(([, [f]]) => f === slug);
    return `export * from ${JSON.stringify(real)};
import { makeTag } from ${JSON.stringify(path.resolve('scripts/gen/tag.tsx'))};
${mine.map(([tag, [, name]]) => `export const ${name} = makeTag(${JSON.stringify(tag)});`).join('\n')}`;
  },
};

export default defineConfig({
  plugins: [shim],
  esbuild: { jsx: 'transform', jsxFactory: '__h', jsxFragment: '__Fragment' }, // JSX inside function props compiles to __h(...) calls, which the generated scripts provide
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
});
