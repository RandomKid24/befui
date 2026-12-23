import * as React from 'react';
import { Github } from 'lucide-react';
import { Alert } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Breadcrumb } from '@/components/ui/breadcrumb';
import { Button } from '@/components/ui/button';
import { CheckIcon } from '@/components/ui/icons';
import { Progress } from '@/components/ui/progress';
import { globalCss, utilsSource } from '@/registry';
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

export function GettingStarted() {
  const step = (n: number, title: string) => (
    <h2 className={h2}>
      <span className="mr-2.5 inline-grid size-6 place-items-center rounded-full bg-secondary align-middle text-xs font-semibold text-muted-foreground">{n}</span>
      {title}
    </h2>
  );
  return (
    <article className="max-w-3xl">
      <Breadcrumb className="mb-4" items={[{ label: 'Docs', href: '#/docs' }, { label: 'Getting started' }]} />
      <h1 className={h1}>Getting started</h1>
      <p className="mt-3 text-muted-foreground">
        befui is not an npm package. You copy the files you need into your own project, so there is nothing to version-lock. Setup takes five minutes the first time.
      </p>

      {step(1, 'Install Tailwind 4')}
      <p className="mb-3 text-[13px] text-muted-foreground">With Vite. Other bundlers work too, see the Tailwind docs.</p>
      <Command>npm i tailwindcss @tailwindcss/vite</Command>

      {step(2, 'Install the shared helpers')}
      <Command>npm i clsx tailwind-merge class-variance-authority lucide-react</Command>

      {step(3, 'Add the cn helper')}
      <p className="mb-3 text-[13px] text-muted-foreground">Merges class names and lets your overrides win over defaults.</p>
      <CodeBlock code={utilsSource} title="src/lib/utils.ts" />

      {step(4, 'Add the theme')}
      <p className="mb-3 text-[13px] text-muted-foreground">
        Paste this into your global CSS. Colors live in variables, so a theme is a handful of lines. Dark mode switches when the <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">dark</code> class is on <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">&lt;html&gt;</code>.
      </p>
      <CodeBlock code={globalCss} title="src/index.css" maxHeight={320} />

      {step(5, 'Set up the @ alias')}
      <p className="mb-3 text-[13px] text-muted-foreground">Components import each other and the helper through <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">@/</code>.</p>
      <CodeBlock title="vite.config.ts" code={`import path from 'path';\nimport tailwindcss from '@tailwindcss/vite';\n\nexport default defineConfig({\n  plugins: [react(), tailwindcss()],\n  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },\n});`} />

      {step(6, 'Copy a component')}
      <p className="text-[13px] text-muted-foreground">
        Open any <Link to="/components" className="font-medium text-primary hover:underline">component page</Link>, install the packages it lists, and paste the file into <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">src/components/ui</code>.
      </p>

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

      <Alert variant="info" title="Why not an npm package?" className="mt-12">
        Dashboards need small changes everywhere: a denser row, a different empty state. Owning the file beats wrapping a library with overrides.
      </Alert>
    </article>
  );
}
