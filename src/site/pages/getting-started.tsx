import * as React from 'react';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { ArrowRightIcon, CheckIcon } from '@/components/ui/icons';
import { Progress } from '@/components/ui/progress';
import { Segmented } from '@/components/ui/segmented';
import { globalCss } from '@/registry';
import { cn } from '@/lib/utils';
import { Command, CodeBlock } from '@/site/docs/code';
import { Preview } from '@/site/docs/preview';
import { Link } from '@/site/shell/router';
import { h1, h2 } from './parts';

const ACCENTS = [
  { name: 'Blue', value: '#2563eb', ring: '#3b82f6', tint: '#eff6ff', fg: '#1d4ed8' },
  { name: 'Petrol', value: '#0a6f8c', ring: '#1593b6', tint: '#e4f4f8', fg: '#0a5a72' },
  { name: 'Violet', value: '#7c3aed', ring: '#8b5cf6', tint: '#f5f3ff', fg: '#6d28d9' },
  { name: 'Emerald', value: '#059669', ring: '#10b981', tint: '#ecfdf5', fg: '#047857' },
  { name: 'Rose', value: '#e11d48', ring: '#f43f5e', tint: '#fff1f2', fg: '#be123c' },
  { name: 'Slate', value: '#0f172a', ring: '#475569', tint: '#f1f5f9', fg: '#0f172a' },
];

function AccentPicker() {
  const [active, setActive] = React.useState('Blue');
  const apply = (a: (typeof ACCENTS)[number]) => {
    setActive(a.name);
    const s = document.documentElement.style;
    if (a.name === 'Blue') ['--primary', '--ring', '--accent', '--accent-foreground'].forEach((k) => s.removeProperty(k));
    else {
      s.setProperty('--primary', a.value);
      s.setProperty('--ring', a.ring);
      s.setProperty('--accent', a.tint);
      s.setProperty('--accent-foreground', a.fg);
    }
  };
  return (
    <div className="flex flex-wrap items-center gap-2">
      {ACCENTS.map((a) => (
        <button
          key={a.name}
          onClick={() => apply(a)}
          aria-label={a.name}
          aria-pressed={active === a.name}
          className={cn('grid size-8 place-items-center rounded-full border-2 border-transparent outline-none transition-transform hover:scale-110 focus-visible:ring-2 focus-visible:ring-ring/50 aria-pressed:border-foreground/70')}
          style={{ background: a.value }}
        >
          {active === a.name && <CheckIcon className="size-3.5 text-white" strokeWidth={3} />}
        </button>
      ))}
      <span className="ml-1 text-xs text-muted-foreground">Accent applies to this tab only.</span>
    </div>
  );
}

const CLI = 'npx github:RandomKid24/befui';
const VITE = `import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
});`;
const USE = `import { Button } from '@/components/ui/button';

export default function Page() {
  return <Button>Save changes</Button>;
}`;

type App = 'vite' | 'next' | 'mine';
const code = 'rounded bg-secondary px-1 py-0.5 font-mono text-xs';

function Step({ n, title, children }: { n: number; title: string; children: React.ReactNode }) {
  return (
    <section>
      <h2 className={h2}><span className="me-2.5 inline-grid size-6 place-items-center rounded-full bg-secondary align-middle text-xs font-semibold text-muted-foreground">{n}</span>{title}</h2>
      <div className="grid gap-3 text-sm text-muted-foreground">{children}</div>
    </section>
  );
}

export function GettingStarted() {
  const [app, setApp] = React.useState<App>('vite');
  return (
    <article className="max-w-3xl">
      <Breadcrumb className="mb-4" items={[{ label: 'Docs', href: '#/docs' }, { label: 'Getting started' }]} />
      <h1 className={h1}>Getting started</h1>
      <p className="mt-3 text-muted-foreground">One command copies a component into your project as a normal file. There is no package to install or keep up to date.</p>
      <Segmented<App> className="mt-6" value={app} onValueChange={setApp} options={[{ value: 'vite', label: 'New Vite app' }, { value: 'next', label: 'New Next.js app' }, { value: 'mine', label: 'My app' }]} />

      {app === 'vite' && (
        <>
          <Step n={1} title="Create the app">
            <Command>npm create vite@latest my-app -- --template react-ts</Command>
            <Command>cd my-app && npm i tailwindcss @tailwindcss/vite @types/node</Command>
          </Step>
          <Step n={2} title="Turn on Tailwind and the @ shortcut">
            <CodeBlock title="vite.config.ts" code={VITE} />
            <p>And one line in <code className={code}>tsconfig.app.json</code>, inside <code className={code}>compilerOptions</code>:</p>
            <CodeBlock title="tsconfig.app.json" code={`"paths": { "@/*": ["./src/*"] }`} />
          </Step>
          <Step n={3} title="Set up befui">
            <Command>{`${CLI} init --force`}</Command>
            <p>Writes the theme into <code className={code}>src/index.css</code>, adds a small helper and the rules for AI tools. <code className={code}>--force</code> replaces the example styles Vite made.</p>
          </Step>
        </>
      )}
      {app === 'next' && (
        <>
          <Step n={1} title="Create the app">
            <Command>npx create-next-app@latest my-app --ts --tailwind --app --src-dir --import-alias "@/*"</Command>
            <Command>cd my-app</Command>
          </Step>
          <Step n={2} title="Set up befui">
            <Command>{`${CLI} init --force`}</Command>
            <p>Writes the theme into <code className={code}>globals.css</code>, adds a small helper and the rules for AI tools. <code className={code}>--force</code> replaces the example styles Next.js made.</p>
          </Step>
        </>
      )}
      {app === 'mine' && (
        <>
          <Step n={1} title="Check two things">
            <p>Your app uses Tailwind 4, and <code className={code}>@/</code> points to <code className={code}>src</code>. If not, the Vite steps show both.</p>
          </Step>
          <Step n={2} title="Set up befui">
            <Command>{`${CLI} init`}</Command>
            <p>It never touches a CSS file you already have. In that case, paste this theme into it:</p>
            <CodeBlock code={globalCss} title="Your main CSS file" maxHeight={220} />
          </Step>
        </>
      )}

      <Step n={app === 'vite' ? 4 : 3} title="Add something">
        <Command>{`${CLI} add button`}</Command>
        <CodeBlock title="page.tsx" code={USE} />
        <p>Or start from a finished screen:</p>
        <Command>{`${CLI} add block:owner-overview`}</Command>
        <p>Components go to <code className={code}>src/components/ui</code>, screens to <code className={code}>src/blocks</code>, with everything they need.</p>
      </Step>

      <div className="mt-10 grid border-y sm:grid-cols-3 sm:divide-x max-sm:divide-y">
        {([['/dashboards', 'Dashboards', 'Whole work screens'], ['/components', 'Components', 'Every part, by group'], ['/ai', 'Use with AI', 'Let your AI tool add them']] as const).map(([to, name, text]) => (
          <Link key={to} to={to} className="group flex items-center justify-between gap-3 px-4 py-4 text-sm outline-none hover:bg-muted/60 focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring/50">
            <span><span className="block font-medium">{name}</span><span className="text-[13px] text-muted-foreground">{text}</span></span>
            <ArrowRightIcon className="size-4 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
          </Link>
        ))}
      </div>

      <h2 className={h2}>Theming</h2>
      <p className="mb-4 text-[13px] text-muted-foreground">
        Every color is a variable. To rebrand, change <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">--primary</code>, <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">--ring</code> and the two accent values. Try it:
      </p>
      <Preview title="Theme preview" code={`:root {\n  --primary: #7c3aed;\n  --ring: #8b5cf6;\n  --accent: #f5f3ff;\n  --accent-foreground: #6d28d9;\n}`}>
        <div className="grid w-full max-w-md gap-5">
          <AccentPicker />
          <div className="flex flex-wrap gap-2">
            <Button>Primary</Button><Button variant="outline">Outline</Button><Badge variant="primary">Badge</Badge>
          </div>
          <Progress value={66} aria-label="Example progress" />
        </div>
      </Preview>

    </article>
  );
}
