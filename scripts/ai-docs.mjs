// What AI tools read: llms.txt (the index), one page per component and screen (r/<name>.md), llms-full.txt and the skill.
// Everything is made from the registry and the source files; only TASKS and RECIPES below are written by hand.
// Called by build-registry.mjs.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { componentProps, helperSignatures } from './component-props.mjs';

export const SITE = 'https://befui.vercel.app';
export const RAW = 'https://raw.githubusercontent.com/RandomKid24/befui/main/public';
const ADD = 'npx github:RandomKid24/befui add';

/** Job to component. `name (why this one)`, separated by `; `. A name that does not exist stops the build. */
export const TASKS = {
  'Show rows of data': 'data-table (sort, search, pages, row selection, column menu); table (plain parts for a static table); editable-grid (type into cells like a spreadsheet); tree-table (rows with child rows); resizable-table (drag the column widths); sparkline-table (a trend line in each row); pivot-table (cross-tab with totals); cohort-table (retention by signup month); permission-matrix (roles by permissions); order-pipeline-table (orders and their stage); comparison-table (plans by features); virtual-list (thousands of rows); sortable-list (reorder by dragging)',
  'Search, filter, keep a view': 'filter-bar (chips you add and remove); filter-builder (field, operator and value rows); histogram-range (a range filter that shows what it hides); search-bar (live results and recent searches); search-input; saved-views; date-preset-select (Last 7 days); command (the Ctrl K palette)',
  'Bring data in, manage files': 'csv-import (match columns, fix bad rows, then import); file-uploader (progress for each file); dropzone (simple drop area); image-upload; avatar-upload; file-manager; kv-editor (environment variables, headers)',
  'Parents and children': 'hierarchy (departments, places, accounts: totals add up, drag to move, tick boxes); tree-select (pick from a tree in a form); cascader (country, state, city); org-chart (who reports to whom); tree-view (plain nested list); file-tree (folders and files); json-tree',
  'Plan people and work': 'shift-roster (a week of shifts, people by days); gantt; swimlane-timeline (bookings per person or machine); roadmap-timeline; kanban (cards in columns); orderlane-kanban (columns in groups); approval-flow; paint-grid (a weekly on and off plan); challenge-tracker (a day-by-day goal)',
  'Dates and time': 'date-picker; datetime-picker; time-picker; calendar; event-calendar (month and week); day-agenda (one day as a time grid); week-strip (pick a day); timezone-picker; cron-builder (a schedule in words); duration-input (1h 30m); relative-time; countdown; timer; stopwatch; world-clock; analog-clock',
  'Things with a place': 'floating-stage (a scene that fills the screen, with panels over it); seat-map (rows, aisles and price zones); annotated-figure (name the parts of a drawing or photo); india-map; world-map; network-graph (services or people joined by lines)',
  'Chart over time': 'line-chart; area-chart (stacked or overlapping); live-chart (streaming); forecast-chart (past and expected); candlestick-chart; pace-chart (month to date against target); bump-chart (rank over time); slope-chart (two moments); stream-chart; bar-race; charts (Sparkline for a trend in a card)',
  'Chart that compares': 'charts (BarChart); bar-list (ranked, with values); stacked-bar-chart; combo-chart (bars and a line); budget-bars (spent against budget); bullet-chart (value against target); dumbbell-chart (change per item); lollipop-chart; butterfly-chart (two sets back to back); radar-chart (scores on axes); pareto-chart; rose-chart; word-cloud',
  'Chart of parts and flow': 'charts (DonutChart); pie-chart; half-donut-chart; waffle-chart (each square is one percent); treemap; sunburst-chart; circle-pack-chart; marimekko-chart; waterfall-chart (start to end, step by step); funnel-chart (stages); sankey-chart (flow between stages); chord-chart; venn-chart; outcome-bar (won against lost)',
  'Chart of spread and pattern': 'histogram-chart; box-plot-chart; ridgeline-chart; scatter-chart; parallel-coordinates; matrix-heatmap (rows by columns); heatmap; year-heatmap; heat-calendar (one month); punch-card-chart (weekday by hour); radial-line-chart',
  'One number and its status': 'stat-card; kpi-strip (several numbers in one row); gauge; range-gauge (poor, fair, good); progress; progress-ring; ring-chart (several goals); radial-bar-chart; badge; status-dot; number-ticker; format (money, compact, percent, bytes, duration)',
  'Is it up, is it healthy': 'uptime-bar; status-page; log-viewer; webhook-log; usage-meter (plan limits); health-vitals; token-usage-chart',
  'History and audit': 'timeline; activity-feed; audit-log (one row per event); audit-log-pro (for daily use); audit-log-detail (list and detail); audit-log-terminal; audit-timeline; audit-record-history (one record); diff-viewer (before and after text); compare (before and after pictures); changelog; version-log',
  'Pick a value': 'select; combobox (searchable, one or many); autocomplete (suggests as you type); radio-group; segmented (2 to 5 views); chip; checkbox; switch; toggle; toggle-group; button-group; slider; range-slider; transfer-list (two lists); color-picker; gradient-picker; rating; model-picker',
  'Type something': 'input; autosize-textarea; input-group (https:// or .com attached); currency-input; number-stepper; phone-input; password-input; otp-input; tag-input; mention-input; inline-edit; rich-text-editor; coupon-input; shortcut-recorder; signature-field; signature-pad; label (Field: label, hint and error)',
  'Whole forms': 'schema-form (from a description); form-wizard (in steps); login-pass (sign-in screen); nps-survey; stepper',
  'Buttons': 'button; split-button (one action and its relatives); fab (round, on mobile); copy-button; theme-toggle',
  'Ask, explain, show on top': 'dialog (also Sheet, a side panel); alert-dialog (before something destructive); popconfirm (small are-you-sure); drawer (follows the finger); bottom-sheet (mobile); popover; hover-card; tooltip (also InfoTip and TruncatedText); dropdown-menu; context-menu (right click); image-viewer; shortcuts-dialog (opens on ?)',
  'Tell the user': 'toast (passes by); alert (inline); banner (whole page); notification-center (bell and list); notification-preferences; cookie-consent; update-progress',
  'Loading, empty, failed': 'skeleton; chart-skeleton; loader; spinner; empty-state; error-state; pull-to-refresh',
  'Frame and navigation': 'app-shell; sidebar; sidebar-workspace; sidebar-split; sidebar-rail; sidebar-settings; sidebar-docs; floating-shell (menu floating over a backdrop); settings-layout; navbar; navigation-menu; menubar; bottom-nav; dock; stretch-nav; tabs; breadcrumb; pagination; table-of-contents; scroll-progress; user-menu; org-switcher; split-pane; resizable-panels',
  'Group content': 'card; accordion; collapsible; description-list (label and value pairs); separator; carousel; image-gallery; media-player; code-block; terminal; markdown; kbd; brand-icons; qr-code (drawn in the page, no service)',
  'Guide a new user': 'tour (spotlight steps); coachmark (one hint); onboarding-checklist; onboarding-carousel (mobile)',
  'People and conversation': 'avatar; profile-card; chat; comment-thread; review-inbox; team-invite; swipe-actions',
  'AI features': 'ai-chat; ai-message; prompt-input; prompt-suggestions; streaming-text; thinking; tool-call; agent-trace; sources; citation-popover; attachment; artifact-panel; message-feedback; token-meter; eval-table; voice-wave',
  'Shop and payment': 'product-card; order-summary; order-tracker; credit-card; pricing-card; pricing-comparison; rating-breakdown; testimonial-card; tag-manager',
  'Reports to read or print': 'report-view (from data to a full report); invoice; income-statement; balance-sheet; sales-report; expense-report; stock-report; attendance-report; timesheet-report; payroll-summary; performance-review; project-status-report; sprint-report; incident-report; audit-report; inspection-report; test-report; lab-report; feedback-report; report-card; leaderboard',
  'Developer settings': 'api-key-manager; feature-flag-table; webhook-log; kv-editor',
  'Homes and property': 'smart-home-tiles; return-calculator; desk-kit (small pieces for dashboards)',
  'Marketing and polish': 'landing-sections (hero, features, stats, FAQ, footer); marquee; reveal; typewriter; shimmer-text; border-beam; spotlight-card; tilt-card; confetti; motion-hooks',
};

/** Page to build, and the finished screens to start from. Same format; screens carry `block:`. */
export const RECIPES = {
  'Dashboard people customise, add widget, drag and drop cards': 'widget-board (the board and the tray, you bring the cards and save the layout); block:analytics-dashboard (a finished one)',
  'App frame: sidebar, top bar and page': 'cutout-shell (dark sidebar, the page is cut out of the frame); block:sales-home (a finished screen on it); tabs-shell (records as tabs, two side by side, for ERP); block:office-desk (a finished screen on it); horizon-shell (no sidebar, a chart behind the top bar); block:cash-ahead (a finished screen on it); block:admin-shell (plain); block:top-nav-layout (plain, no sidebar); app-shell',
  'A whole small ERP or business app': 'block:erp-starter (start here: sign in, overview, bills with a GST form and print, stock count, accounts, all on the same data, added with one command)',
  'ERP or business home screen, company overview': 'block:owner-overview (start here: figures, chart, table and a list of decisions, from your own rows); block:office-desk (orders, bills, stock and customers in tabs); work-screen (the same frame for any other job); block:analytics-dashboard (cards people arrange themselves, from a list of orders); block:sales-dashboard; block:finance-dashboard; block:team-pulse',
  'CRM': 'block:sales-overview (start here: deals by stage, calls, quotes); block:sales-home (one seller, one day); block:deal-radar (deals by closing date); block:revenue-studio (the funnel as the screen); block:lead-pipeline (inbox and stages); block:crm-desk; block:campaign-performance',
  'Stock, orders, delivery': 'block:orders-overview (start here: what runs out, what goes today); stock-count; barcode-scan; block:warehouse-floor (racks as a floor); block:order-trail (one order and its papers); block:control-tower (shipments on a map); block:train-loader (what may stand where)',
  'Shop': 'block:store-day (start here for shops with a counter: the day, shifts, shelves, cash); block:ecommerce-dashboard (online shop); block:checkout-page; block:invoice-page',
  'Money and accounts': 'block:accounts-overview (start here: the bank balance ahead, bills, GST); block:cash-ahead (which payment can wait); invoice-entry (GST bill); journal-entry; amount-words; entry-lines (typing any list of lines); print-sheet; block:invoice-deck (who owes what, by days late); block:ledger-ops (invoices and costs); block:wealth-review; block:property-desk; block:trading-desk',
  'People and HR': 'block:hr-overview (start here: who is away, leave, papers); block:people-wall (the whole team as tiles); block:hrms-overview; block:employee-directory; block:leave-approvals; block:leave-request-form; block:new-hire-form; block:reorg-planner (try a new structure)',
  'Projects and tasks': 'block:project-overview; block:task-desk; block:studio-planner (people by weeks); block:kanban-board-page; block:calendar-app',
  'Live operations': 'block:incident-room (an outage played back); block:kitchen-pass; block:ward-board (beds on a plan); block:bus-depot; block:tower-section; block:turbine-check',
  'Bookings and seats': 'block:box-office; seat-map; event-calendar',
  'Home and health': 'block:energy-day; block:home-desk; block:wellbeing-desk; block:vitals-hub',
  'Users, roles, keys, billing': 'block:user-management; block:api-keys-page; block:billing-page; block:settings-page; block:profile-page; block:notifications-page; permission-matrix',
  'Sign in and first run': 'block:sign-in; block:sign-up; block:otp-verify; block:reset-password; block:onboarding-wizard',
  'Messages': 'block:inbox; block:chat-app; comment-thread',
  'Marketing site': 'block:landing-page; block:pricing-page; block:team-page; block:contact-page',
  'Reports list': 'block:reports-table; report-view',
  'Errors': 'block:not-found-page; block:server-error-page; error-state',
};

const items = (line) => line.split('; ').map((x) => { const [, name, why] = /^([\w:-]+)(?: \((.+)\))?$/.exec(x) ?? []; return { name, why }; });

/** The jobs a finished screen is listed under, as search words for the MCP server. */
export const jobsOf = (name) => Object.entries(RECIPES).filter(([, line]) => items(line).some((x) => x.name === name)).map(([job]) => job.toLowerCase());

/** One line for the index: the first sentence, cut at a comma or a word when it is long. */
export function oneLine(text, max = 72) {
  const first = text.split(/(?<=[^.]\.) (?=[A-Z])/)[0].replace(/\.$/, '');
  if (first.length <= max) return first;
  const cut = first.slice(0, max);
  const at = Math.max(cut.lastIndexOf(', '), cut.lastIndexOf('; '), cut.lastIndexOf(': '));
  const short = at > max * 0.35 ? cut.slice(0, at) : cut.slice(0, cut.lastIndexOf(' '));
  return (short.lastIndexOf('(') > short.lastIndexOf(')') ? short.slice(0, short.lastIndexOf('(')) : short).replace(/(?:[ ,:;]+(?:a|an|the|and|or|with|of|for|to|in|on|at|by|you|small)?)+$/, '');
}

const kb = (text) => Math.round(Buffer.byteLength(text) / 1024);
const file = (name) => name.replace(':', '-');
const url = (name) => `${SITE}/r/${file(name)}.md`;
const byName = (a, b) => a.name.localeCompare(b.name);
const propLine = (p) => `- \`${p.name}\`${p.optional ? '' : ' (required)'}: \`${p.type.replace(/`/g, "'")}\`${p.default ? `, default \`${p.default.replace(/`/g, "'")}\`` : ''}${p.doc ? `. ${p.doc.replace(/\.$/, '')}` : ''}`;

/** The props of a file as text: a list per component, then the shapes they mention, then its other functions. */
function propsText(props, helpers) {
  const parts = props.filter((c) => c.props.length || c.extends).map((c) => {
    const also = c.extends ? `${c.props.length ? 'Also takes' : 'Takes'} ${c.extends.join(', ')}.` : '';
    return `### ${c.name}\n${c.doc ? `${c.doc}\n` : ''}${c.props.length ? `\n${c.props.map(propLine).join('\n')}\n` : ''}${also ? `\n${also}\n` : ''}`;
  });
  const types = [...props, ...helpers].flatMap((c) => c.types ?? []).filter((t, i, all) => all.findIndex((x) => x.name === t.name) === i);
  const seen = new Set();
  const fns = helpers.map((h) => { const note = h.doc && !seen.has(h.name) ? `: ${h.doc}` : ''; seen.add(h.name); return `- \`${h.signature}\`${note}`; });
  return [
    parts.length && `## Props\n\n${parts.join('\n')}`,
    types.length && `## Types\n\n\`\`\`ts\n${types.map((t) => t.text).join('\n\n')}\n\`\`\`\n`,
    fns.length && `## Functions\n\n${fns.join('\n')}\n`,
  ].filter(Boolean).join('\n');
}

/** Which jobs name this component, why, and what else does that job. */
function whenText(name, guide) {
  if (guide) return `- Shows: ${guide.what}\n- Read it: ${guide.read}\n- Use it for: ${guide.use}\n- Skip it when: ${guide.avoid}\n`;
  return Object.entries({ ...TASKS, ...RECIPES }).flatMap(([job, line]) => {
    const list = items(line);
    const me = list.find((x) => x.name === name);
    if (!me) return [];
    const at = list.indexOf(me);
    const others = [...list.slice(at + 1), ...list.slice(0, at)].slice(0, 5).map((x) => `\`${x.name}\`${x.why ? ` (${x.why})` : ''}`);
    return [`- ${job}${me.why ? ` (${me.why})` : ''}.${others.length ? ` Others for this job: ${others.join(', ')}.` : ''}`];
  }).join('\n').concat('\n').replace(/^\n$/, '');
}

function page(d, { guides, flutter }) {
  const screen = d.kind === 'blocks';
  const slug = d.name.replace('block:', '');
  const live = slug === 'icons' ? `${SITE}/icons` : `${SITE}/${screen ? (d.dashboard ? 'dashboards' : 'blocks') : 'components'}/${slug}`;
  const when = whenText(d.name, guides[d.name]);
  const main = screen ? (/export default function (\w+)/.exec(d.files[0].content)?.[1] ?? 'Screen') : '';
  const names = d.exports.filter((e) => !/Variants$/.test(e)).sort((a, b) => /^[a-z]/.test(a) - /^[a-z]/.test(b)); // components before functions
  const importing = screen ? `import ${main} from '@/blocks/${slug}';\n\n<${main} />` : `import { ${slug === 'icons' ? 'SearchIcon' : names.join(', ')} } from '@/components/ui/${slug}';`;
  const api = propsText(d.props, d.helpers);
  const fl = flutter.get(slug);
  const needs = [...d.requires.map((r) => `[${r}](${url(r)})`)];
  return `# ${d.title} (\`${d.name}\`)

> ${d.description}

${screen ? `A whole screen, ${d.group}.` : `Group: ${d.group}.`} See it work: ${live}

${when ? `## When to use it\n\n${when}\n` : ''}## Add it

\`\`\`bash
${ADD} ${d.name}
\`\`\`

\`\`\`tsx
${importing}
\`\`\`

The file lands in \`src/${d.files[0].path}\`.${needs.length ? ` It comes with: ${needs.join(', ')}.` : ''}${d.deps.length ? ` npm packages: ${d.deps.map((x) => `\`${x}\``).join(', ')}.` : ''}${screen ? ' The data at the top of the file is made up: replace it with your own and keep the shapes.' : ''}

${api}${api ? '\n' : ''}${d.example ? `## Example\n\n\`\`\`tsx\n${d.example.trim()}\n\`\`\`\n\n` : ''}${d.tags?.length || fl ? `## Without React\n\n${d.tags?.length ? `- HTML and htmx: ${d.tags.map((t) => `\`<${t}>\``).join(', ')}. Props become kebab-case attributes. Example: \`get_component\` with \`format: "html"\`, or \`htmlExample\` in ${SITE}/r/${slug}.json\n` : ''}${fl ? `- Flutter: ${fl.classes.map((c) => `\`${c}\``).join(', ')}, added with \`${ADD} ${slug} --flutter\`\n` : ''}\n` : ''}Source: ${SITE}/r/${file(d.name)}.json (\`files[0].content\`).
`;
}

/** Reads the props of every item, so they can go into r/<name>.json and src/registry/props.json too. */
export function readApi(content, slug) {
  return { props: componentProps(content, slug), helpers: helperSignatures(content, slug) };
}

/** Writes the index, the pages, the full catalog and the skill. Returns their sizes. */
export function writeAiDocs({ docs, flutterItems, dashboards, design, guides, order, out }) {
  const known = new Set(docs.map((d) => d.name));
  for (const [job, line] of Object.entries({ ...TASKS, ...RECIPES })) for (const { name } of items(line)) if (!known.has(name)) throw new Error(`scripts/ai-docs.mjs: "${job}" names "${name}", which does not exist`);
  const mapped = new Set(Object.values({ ...TASKS, ...RECIPES }).flatMap((l) => items(l).map((x) => x.name)));
  const missing = docs.filter((d) => d.name !== 'icons' && !mapped.has(d.name)).map((d) => d.name);
  if (missing.length) console.warn(`ai-docs.mjs: no job in TASKS or RECIPES names ${missing.join(', ')}`);

  const flutter = new Map(flutterItems.map((x) => [x.slug, x]));
  const all = docs.map((d) => ({ ...d, dashboard: dashboards.has(d.name.replace('block:', '')) }));
  const pages = new Map(all.map((d) => [d.name, page(d, { guides, flutter })]));
  for (const [name, text] of pages) writeFileSync(`${out}/${file(name)}.md`, text);

  const ui = all.filter((d) => d.kind === 'ui');
  const dash = all.filter((d) => d.dashboard);
  const blocks = all.filter((d) => d.kind === 'blocks' && !d.dashboard);
  const line = (d) => `- [${d.name}](${url(d.name)}): ${oneLine(d.description)}`;
  const groups = (list, first = []) => [...first.filter((g) => list.some((d) => d.group === g)), ...[...new Set(list.map((d) => d.group))].filter((g) => !first.includes(g))]
    .map((g) => `### ${g}\n${list.filter((d) => d.group === g).sort(byName).map(line).join('\n')}`).join('\n\n');
  const jobs = (map) => Object.entries(map).map(([job, l]) => `- ${job}: ${l.replaceAll(';', ',')}`).join('\n');
  const snippet = readFileSync('scripts/agents-snippet.md', 'utf8').trim();

  const setup = `## Set up a project once

\`npx github:RandomKid24/befui init\` adds the theme (\`index.css\`), the \`cn\` helper, rules in \`AGENTS.md\` and the MCP server in \`.mcp.json\`. Tailwind 4 and the \`@\` alias to \`src\` are needed. There is no \`befui\` package on npm: always use the \`github:\` form.

- Render \`<Toaster />\` once and wrap the app in \`<TooltipProvider>\`. Put \`SidebarProvider\` above a \`sidebar\` or \`app-shell\`.
- Inputs are controlled: pass \`value\` with \`onChange\`, or \`checked\` with \`onCheckedChange\`.
- Dark mode is the \`dark\` class on \`<html>\`. Colours are CSS variables: use \`bg-primary\`, \`text-muted-foreground\`, \`border\`, never a fixed colour.
- After adding an animated component run \`npx github:RandomKid24/befui update\`, which adds the keyframes your \`index.css\` does not have yet.
`;
  const extra = (full) => `## More files

- [Design rules](${SITE}/r/design.md): read before composing a page or a dashboard. Hierarchy, surfaces, empty states, floating layouts, fonts
- [Icons](${SITE}/r/icons.md): every icon name. All come from \`@/components/ui/icons\`
- [HTML and htmx](${SITE}/llms-html.txt): the same components as \`<bef-*>\` tags, for pages without React
- [Flutter](${SITE}/llms-flutter.txt): widgets for Android and iOS

## Optional

- [Everything in one file](${SITE}/llms-full.txt): all pages together, about ${full} KB. Too long to read for one component
- [Names as JSON](${SITE}/r/index.json): name, group, description and keywords, for your own search
- [Changelog](https://raw.githubusercontent.com/RandomKid24/befui/main/CHANGELOG.md)
`;
  const intro = `# befui

> ${ui.length} React components and ${dash.length + blocks.length} whole screens on Radix, Tailwind 4 and CSS variables. The CLI copies the source files into the project, where they are edited like any other file. ${ui.filter((d) => d.tags?.length).length} components are also HTML tags, and ${flutterItems.length} are also Flutter widgets.
`;
  const body = [...ui, ...dash, ...blocks].map((d) => pages.get(d.name).replace(/^(#+) /gm, '#$1 ')).join('\n---\n\n');
  const full = `${intro}
${setup}
# Pages

${body}`;
  const fullKb = Math.round(kb(full) / 10) * 10;
  const index = `${intro}
## How to work with it

1. Find the component below, by job or by group.
2. Open its page, \`${SITE}/r/<name>.md\` (screens: \`block-<name>.md\`): props, types, import and a working example.
3. Add it: \`${ADD} <name> [name...]\`, screens as \`block:<name>\`. npm packages and other befui files come along.

Over MCP (\`npx github:RandomKid24/befui mcp\`) these are \`list_components\`, \`get_component\` and \`add_components\`. If befui.vercel.app is blocked, the same paths are under ${RAW}/. Do not guess props and do not retype a component from memory.

${setup}
${extra(fullKb)}
## Which component for which job

${jobs(TASKS)}

## Start from a finished screen

${jobs(RECIPES)}

## Components (${ui.length})

${groups(ui, order)}

## Dashboards (${dash.length})

Whole work screens, each built around one job.

${groups(dash)}

## Blocks (${blocks.length})

Pages for an app: sign in, settings, checkout.

${groups(blocks)}
`;
  writeFileSync('public/llms.txt', index);
  writeFileSync('public/llms-full.txt', full);
  writeFileSync(`${out}/agents.md`, `${snippet}\n`);
  writeFileSync(`${out}/design.md`, `# befui design rules\n\n${design}\n`);

  mkdirSync('skills/befui', { recursive: true });
  writeFileSync('skills/befui/SKILL.md', `---
name: befui
description: Build UI with befui, ${ui.length} React components and ${dash.length + blocks.length} whole screens on Radix and Tailwind 4 that are copied into the project. Use when adding or changing UI in a project that has befui files in src/components/ui, or when the user asks for befui, a dashboard, a form, a table, a chart or a page in a React and Tailwind project.
---

<!-- Made from scripts/agents-snippet.md by npm run registry:build. Edit that file, not this one. -->

# befui

${snippet.replace(/^## .*\n+/, '').replace('This project uses [befui](https://github.com/RandomKid24/befui): React components', '[befui](https://github.com/RandomKid24/befui) is a set of React components')}

New project? Run \`npx github:RandomKid24/befui init\` once. It adds the theme, the \`cn\` helper, these rules in \`AGENTS.md\` and the MCP server in \`.mcp.json\`.
`);
  return { index, full };
}
