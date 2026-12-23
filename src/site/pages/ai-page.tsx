import * as React from 'react';
import { CopyButton } from '@/components/ui/copy-button';
import sizes from '@/registry/ai-files.json';
import { CodeBlock, Command } from '@/site/docs/code';
import agentsSnippet from '../../../scripts/agents-snippet.md?raw';
import { h1, h2 } from './parts';

const SITE = 'https://befui.vercel.app';
const note = 'mb-3 text-[13px] text-muted-foreground';
const Code = ({ children }: { children: React.ReactNode }) => <code className="rounded bg-secondary px-1 py-0.5 font-mono text-xs">{children}</code>;

const PROMPTS = [
  ['A page', 'Build a leave approvals page with befui. Start from a finished screen if one is close.'],
  ['A dashboard', 'Build a stock dashboard with befui. Read the design rules first, and tell me why you picked that layout.'],
  ['An existing app', 'Replace the hand-written buttons, inputs and tables in this project with the matching befui components.'],
  ['Your colours', 'Change the befui theme to #7c3aed. Edit the CSS variables only.'],
];

const FILES: [keyof typeof sizes, string][] = [
  ['llms.txt', 'The index: which component fits which job, then a link to every one. Start here.'],
  ['r/design.md', 'How to compose a page or a dashboard.'],
  ['llms-html.txt', 'The same components as HTML tags, for pages without React.'],
  ['llms-flutter.txt', 'The Flutter widgets, for Android and iOS.'],
  ['llms-full.txt', 'Every page in one file. Too long to read for one component.'],
];

const TOOLS = [
  ['list_components', 'Finds components and screens from a few words, best match first.'],
  ['get_component', 'The page of one component. The source file comes with it when asked for.'],
  ['add_components', 'Copies components, and what they need, into the project.'],
  ['get_design_rules', 'How to compose a screen. Rules for HTML and Flutter have their own tools.'],
];

/** A name, what it is, and what you can do with it. On a phone the text goes under the name. */
function Rows({ rows }: { rows: { name: React.ReactNode; text: string; end?: React.ReactNode }[] }) {
  return (
    <ul className="divide-y border-y text-[13px]">
      {rows.map((r) => (
        <li key={r.text} className="grid grid-cols-[minmax(0,1fr)_auto] items-start gap-x-4 gap-y-1 py-2.5 sm:grid-cols-[9.5rem_minmax(0,1fr)_auto]">
          <span className="pt-1 font-medium">{r.name}</span>
          <span className="text-muted-foreground max-sm:col-span-2 max-sm:row-start-2 sm:pt-1">{r.text}</span>
          {r.end && <span className="flex items-center gap-3 tabular-nums text-muted-foreground">{r.end}</span>}
        </li>
      ))}
    </ul>
  );
}
const mono = (t: string) => <span className="font-mono text-[12.5px]">{t}</span>;

/** The page an agent gets for one component, fetched from the same address the agent uses. */
function ExamplePage() {
  const [text, setText] = React.useState('');
  React.useEffect(() => {
    let live = true;
    fetch(`${import.meta.env.BASE_URL}r/button.md`).then((r) => (r.ok ? r.text() : '')).then((t) => live && setText(t)).catch(() => {});
    return () => { live = false; };
  }, []);
  return text ? <CodeBlock code={text} title="r/button.md" maxHeight={420} /> : null;
}

export function AiPage() {
  return (
    <article className="max-w-3xl">
      <h1 className={h1}>Use befui with AI</h1>
      <p className="mt-3 max-w-2xl text-muted-foreground">
        Connect your coding agent once. After that it finds the right component, reads one short page about it and adds it with the CLI, instead of writing a button from memory.
      </p>

      <h2 className={h2}>Connect it</h2>
      <p className={note}>In a new project. This adds the theme, writes the rules into <Code>AGENTS.md</Code> and registers the MCP server in <Code>.mcp.json</Code>. Restart your AI tool afterwards.</p>
      <Command>npx github:RandomKid24/befui init</Command>
      <p className={`${note} mt-5`}>Only the MCP server, in Claude Code. Other tools take the same command in their MCP settings.</p>
      <Command>claude mcp add befui -- npx -y github:RandomKid24/befui mcp</Command>
      <p className="mt-3 text-[13px] text-muted-foreground">Claude Code reads <Code>CLAUDE.md</Code>, so put the line <Code>@AGENTS.md</Code> in it. Cursor and Copilot read <Code>AGENTS.md</Code> themselves.</p>

      <h2 className={h2}>Ask for something</h2>
      <Rows rows={PROMPTS.map(([t, p]) => ({ name: t, text: p!, end: <CopyButton value={p!} className="size-7" /> }))} />

      <h2 className={h2}>What the agent reads</h2>
      <p className={note}>
        First the index, {sizes['llms.txt']} KB. Then one page per component it picked, usually 2 to 4 KB. This is the page for Button: props with their allowed values, the import and a working example, all taken from the source on every build.
      </p>
      <ExamplePage />

      <h2 className={h2}>The files</h2>
      <p className={note}>Plain text. Point any tool at them, or paste a link into a chat. A component's page is at <Code>/r/name.md</Code>, a screen's at <Code>/r/block-name.md</Code>.</p>
      <Rows
        rows={FILES.map(([file, what]) => ({
          name: <a href={`${import.meta.env.BASE_URL}${file}`} target="_blank" rel="noreferrer" className="underline underline-offset-4 outline-offset-2 focus-visible:outline-2 focus-visible:outline-ring">{mono(file)}</a>,
          text: what,
          end: <>{sizes[file]} KB <CopyButton value={`${SITE}/${file}`} className="size-7" /></>,
        }))}
      />

      <h2 className={h2}>The MCP tools</h2>
      <Rows rows={TOOLS.map(([name, what]) => ({ name: mono(name!), text: what! }))} />

      <h2 className={h2}>The rules</h2>
      <p className={note}>What <Code>init</Code> writes into <Code>AGENTS.md</Code>. Running it again refreshes this part and leaves the rest of the file alone. The same text is an agent skill in <Code>skills/befui</Code>.</p>
      <CodeBlock code={agentsSnippet} title="AGENTS.md" maxHeight={300} />
    </article>
  );
}
