import * as React from 'react';
import { Button } from '@/components/ui/button';
import { SearchIcon } from '@/components/ui/icons';
import { Input } from '@/components/ui/input';
import { CodeBlock, Command } from '@/site/docs/code';
import { flutterSlugs } from '@/site/docs/platform-lists';
import { Link } from '@/site/shell/router';
import { h1, h2 } from './parts';

const title = (slug: string) => slug.replace(/-/g, ' ').replace(/^./, (c) => c.toUpperCase());

const THEME = `import 'befui/theme.dart';

MaterialApp(
  theme: BefTheme.data(),
  darkTheme: BefTheme.data(brightness: Brightness.dark),
  themeMode: ThemeMode.system,
  home: const MyScreen(),
);`;

const USE = `import 'befui/button.dart';
import 'befui/badge.dart';
import 'befui/icons.dart';

BefButton(
  label: 'Export',
  leading: const BefIcon(BefIcons.download),
  variant: BefButtonVariant.soft,
  onPressed: () {},
)`;

const RULES: [string, string][] = [
  ['Files, not a package', 'The CLI copies one Dart file per widget into lib/befui. Edit them like any other file; there is nothing to upgrade.'],
  ['Same design as the web', 'The colour tokens, radii, sizes and the ten palettes come from the same source as the React components. Light and dark both follow.'],
  ['Props match the React ones', 'variant, size and shape are enums (BefButtonVariant.soft), plus loading, onPressed and so on.'],
  ['Our own icons', 'BefIcon(BefIcons.search) paints the same hand-drawn set. No icon package.'],
  ['Colours from the theme', 'context.bef.primary, context.bef.mutedForeground. Never hard-code a colour.'],
  ['Built for AI too', 'befui init --flutter writes the rules into AGENTS.md, and the whole list is in llms-flutter.txt.'],
];

/** The /flutter page: how to use the Flutter widgets. Each widget has its own Flutter page. */
export function FlutterPage() {
  const [q, setQ] = React.useState('');
  const [all, setAll] = React.useState(false);
  const shown = flutterSlugs.filter((x) => title(x).toLowerCase().includes(q.trim().toLowerCase()));
  return (
    <article>
      <h1 className={h1}>Use in Flutter</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        The befui components as Flutter widgets, for your Android and iOS apps. Copy-paste, like the React ones: one Dart file per widget, with the same design, in your project.
      </p>
      <div className="max-w-3xl">
      <h2 className={h2}>1. Add a widget</h2>
      <p className="mb-3 text-[13px] text-muted-foreground">In the folder with your pubspec.yaml. It also copies the shared theme, core and icon files the widget needs:</p>
      <Command>{'npx github:RandomKid24/befui add button badge --flutter'}</Command>
      <h2 className={h2}>2. Set the theme once</h2>
      <CodeBlock dart title="main.dart" code={THEME} />
      <p className="mt-3 text-[13px] text-muted-foreground">Pick a palette with <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">BefTheme.data(palette: BefPalette.rose)</code>. The font is Inter: add it with google_fonts or as an asset and pass <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">fontFamily</code>. Without it the platform font is used.</p>
      <h2 className={h2}>3. Use it</h2>
      <CodeBlock dart title="my_screen.dart" code={USE} />
      <h2 className={h2}>How it works</h2>
      <dl className="divide-y border-y text-sm">
        {RULES.map(([title, text]) => <div key={title} className="grid gap-x-6 gap-y-1 py-3 sm:grid-cols-[12rem_1fr]"><dt className="font-medium">{title}</dt><dd className="text-muted-foreground">{text}</dd></div>)}
      </dl>
      <p className="mt-8 text-sm text-muted-foreground">
        Every widget has its own page with the phone preview, example, source and properties. Run <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">npx github:RandomKid24/befui list --flutter</code> for the list.
      </p>
      </div>
      <section aria-label="All Flutter widgets" className="mt-14">
        <h2 className={h2}>{flutterSlugs.length} widgets</h2>
        <Input leftIcon={<SearchIcon />} placeholder="Find a widget" aria-label="Find a widget" value={q} onChange={(e) => setQ(e.target.value)} className="max-w-sm" />
        <div className="mt-5 grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-3 xl:grid-cols-4">
        {shown.slice(0, all ? undefined : 24).map((slug) => (
          <Link key={slug} to={`/flutter/${slug}`} className="group overflow-hidden rounded-xl border bg-card transition-all [contain-intrinsic-size:auto_240px] [content-visibility:auto] hover:-translate-y-0.5 hover:shadow-md">
            <div className="aspect-[4/3] overflow-hidden border-b bg-muted/40">
              <img
                src={`${import.meta.env.BASE_URL}flutter/${slug}-light.webp`}
                alt=""
                loading="lazy"
                decoding="async"
                className="w-full object-cover object-top dark:hidden"
              />
              <img
                src={`${import.meta.env.BASE_URL}flutter/${slug}-dark.webp`}
                alt=""
                loading="lazy"
                decoding="async"
                className="hidden w-full object-cover object-top dark:block"
              />
            </div>
            <div className="px-3.5 py-3">
              <span className="text-sm font-medium group-hover:text-primary">{title(slug)}</span>
            </div>
          </Link>
        ))}
        </div>
        {!shown.length && <p className="text-sm text-muted-foreground">No widget by that name.</p>}
        {!all && shown.length > 24 && <Button variant="outline" className="mt-5" onClick={() => setAll(true)}>Show all {shown.length}</Button>}
      </section>
    </article>
  );
}
