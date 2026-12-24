<div align="center">

# befui

**Interfaces people actually enjoy using.**

337 copy-paste React components, 389 hand-drawn icons and 76 full-page blocks.<br/>
Plus **130 Flutter widgets** for Android and iOS, and every component as a `<bef-*>` HTML tag.<br/>
Built on Radix, Tailwind 4 and CSS variables. The CLI copies the source into your project.

[![React 19](https://img.shields.io/badge/React-19-61dafb?logo=react&logoColor=white)](https://react.dev)
[![Tailwind 4](https://img.shields.io/badge/Tailwind-4-38bdf8?logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178c6?logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Radix UI](https://img.shields.io/badge/Radix-primitives-161618)](https://www.radix-ui.com)
[![License: MIT](https://img.shields.io/badge/license-MIT-green)](LICENSE)

<img src="docs/images/hero-dark.png" alt="befui landing page in dark mode" width="900"/>

</div>

---

## Why befui

- **Source files, not a package.** Every component is one file. The CLI copies it into `src/components/ui`, where you change it like any other file. There is no version to upgrade.
- **Real motion, tastefully.** Smooth height animations, a cursor spotlight, a 3D tilt card, a magnifying dock, confetti, a circular theme reveal. All plain CSS and pointer events, all switched off for people who ask for reduced motion.
- **Accessible by default.** Radix handles focus, keyboard and ARIA for dialogs, menus, selects and tabs. The rest follow the same rules.
- **One variable rebrands everything.** Change `--primary` once. Light and dark both follow.
- **Global-ready.** Calendar and date pickers take a `locale`, and components use logical start/end spacing so they flip in right-to-left pages. Every docs preview has an RTL switch.
- **Our own icon set.** 389 icons on one grid with an opt-in draw animation. No icon package.
- **Built for AI coding tools.** `befui init` writes rules into your `AGENTS.md`, and the whole library is described in an `llms.txt` catalog, with one short page per component (props, types, example), so an agent reuses components instead of retyping them.

## Quick start

In your app (Vite, Next.js or similar, with Tailwind 4):

```bash
# 1. one time: theme, helper, and AI rules
npx github:RandomKid24/befui init          # --force also replaces the CSS file you already have

# 2. add what you need (its npm packages and any components it depends on come along)
npx github:RandomKid24/befui add button card data-table

# or take everything
npx github:RandomKid24/befui add all
```

```tsx
import { Button } from '@/components/ui/button';

export default function Page() {
  return <Button variant="soft" shape="pill">Save changes</Button>;
}
```

That is it. `init` also reminds you of the two config lines to add: the `@` import alias and `import './index.css'` in your entry file. If your project already has a `src/index.css` (Vite's template does), see step 4 of the guide. Full walkthrough in the [setup guide](#setup-guide-from-scratch) below.

## A look around

### A dashboard for daily work

<a href="https://befui.vercel.app/dashboards/owner-overview"><img src="public/thumbs/block-owner-overview-light.webp" alt="Owner overview dashboard: five figures, a chart, a table and a list of decisions" width="900"/></a>

The first screen of an ERP, fed by your own rows: `npx github:RandomKid24/befui add block:owner-overview`.

### Dashboards that take the shape of the job

<table>
<tr>
<td width="50%"><a href="https://befui.vercel.app/dashboards/warehouse-floor"><img src="public/thumbs/block-warehouse-floor-light.webp" alt="Warehouse floor dashboard"/></a><br/><b>Warehouse floor</b>: stock as a 3D floor of racks</td>
<td width="50%"><a href="https://befui.vercel.app/dashboards/revenue-studio"><img src="public/thumbs/block-revenue-studio-light.webp" alt="Revenue studio dashboard"/></a><br/><b>Revenue studio</b>: a sales funnel you can ask what if</td>
</tr>
<tr>
<td width="50%"><a href="https://befui.vercel.app/dashboards/people-wall"><img src="public/thumbs/block-people-wall-light.webp" alt="People wall dashboard"/></a><br/><b>People wall</b>: leave requests and who would be missing</td>
<td width="50%"><a href="https://befui.vercel.app/dashboards/invoice-deck"><img src="public/thumbs/block-invoice-deck-light.webp" alt="Invoice deck dashboard"/></a><br/><b>Invoice deck</b>: unpaid invoices in line by age</td>
</tr>
<tr>
<td width="50%"><a href="https://befui.vercel.app/dashboards/deal-radar"><img src="public/thumbs/block-deal-radar-light.webp" alt="Deal radar dashboard"/></a><br/><b>Deal radar</b>: deals around today, near means soon</td>
<td width="50%"><a href="https://befui.vercel.app/dashboards/order-trail"><img src="public/thumbs/block-order-trail-light.webp" alt="Order trail dashboard"/></a><br/><b>Order trail</b>: one order, its deliveries, bills and payments</td>
</tr>
</table>

Add one with `npx github:RandomKid24/befui add block:warehouse-floor`. [See them all](https://befui.vercel.app/dashboards).

### Components, each on one page: preview, code, install, props, source

<img src="docs/images/components.png" alt="The list of components, by group" width="900"/>

<img src="docs/images/buttons.png" alt="The button page, with its preview and the code under it" width="900"/>

### Real components you can poke at

<img src="docs/images/playground.png" alt="Progress ring, rating, chips, tilt card and border beam" width="900"/>

### A data table that sorts, filters and paginates

<img src="docs/images/data-table.png" alt="Data table component in light mode" width="900"/>

### A kanban board you can drag, or move with the keyboard

<img src="docs/images/kanban.png" alt="Kanban board with four columns" width="900"/>

### A reports table with search, filters, sorting, row actions and a details drawer

<img src="docs/images/reports-table.png" alt="Reports table block" width="900"/>

### 389 icons, drawn by us

<img src="docs/images/icons.png" alt="Icons page with 389 icons, size, color and animation controls" width="900"/>

```tsx
import { SearchIcon, ArrowRightIcon } from '@/components/ui/icons';

<SearchIcon />                    {/* static, 16px, follows text color */}
<ArrowRightIcon draw />           {/* redraws on hover (opt-in) */}
<SearchIcon className="size-6" weight={2.5} />
```

### Time: pickers, clocks and timers

<table>
<tr>
<td width="50%"><img src="docs/images/time-clocks.png" alt="Analog clocks for three time zones"/></td>
<td width="50%"><img src="docs/images/time-world.png" alt="World clock list"/></td>
</tr>
</table>

Time picker, analog clock, world clock, stopwatch, countdown timer and live relative time ("3 minutes ago").

### Whole screens

<img src="docs/images/blocks.png" alt="Admin shell, people overview and employee directory blocks" width="900"/>

<img src="docs/images/admin-shell.png" alt="Admin shell block" width="900"/>

<table>
<tr>
<td width="50%"><img src="docs/images/hero-light.png" alt="Landing page in light mode"/><br/><sub>Light</sub></td>
<td width="50%"><img src="docs/images/use-with-ai.png" alt="Use with AI page"/><br/><sub>Use with AI</sub></td>
</tr>
</table>

## Read more

- **Recipes** on the docs site (`/recipes`): whole features built step by step with a live preview, highlighted code and an install line: sign-in form, settings page, overview dashboard, AI assistant, leave request, checkout. Every step is a file in [`src/recipes/`](src/recipes).
- [`COMPONENTS.md`](COMPONENTS.md): every component and block in one list, with which have an HTML tag and a Flutter widget.
- [`DESIGN.md`](DESIGN.md): the design rules (colour, type, shape, motion) and how to add a component so it matches.
- [`CHANGELOG.md`](CHANGELOG.md): what changed in each release.

## What is inside

### Use in Flutter (130 widgets)

The mobile components exist as Flutter widgets too, for Android and iOS apps. One Dart file per widget, copy-paste like the React ones, no package to depend on: buttons, inputs, cards, dialogs, sheets, toasts, tabs, bottom nav, charts, calendar, chat, kanban, pickers and more. Colours, radii and the ten palettes come from the same source as the React components, and light and dark both follow.

```bash
npx github:RandomKid24/befui add button badge --flutter   # copies lib/befui/*.dart, theme and icons included
npx github:RandomKid24/befui list --flutter
```

```dart
import 'befui/theme.dart';
import 'befui/button.dart';

MaterialApp(theme: BefTheme.data(), darkTheme: BefTheme.data(brightness: Brightness.dark), home: ...);

BefButton(label: 'Export', variant: BefButtonVariant.soft, onPressed: () {});
```

- Every widget has its own page on the docs site (`/flutter/<name>`) with a working preview, a phone view, the example, the source and a properties table.
- The `befui` MCP server serves them too (`get_component` with `format: "flutter"`, `get_flutter_rules`), and `llms-flutter.txt` lists every widget with an example.
- The runnable gallery is in [`flutter/`](flutter): `cd flutter && flutter run`.

### Use from plain HTML or htmx

Every component page on the docs site has a **Use from HTML** section with the live tags, the HTML and the CSS that component uses (run `npm run dev` to browse it). No React in your app. The built files are committed in [`cdn/`](cdn), so any page can load them from jsDelivr (above). For production pin a commit or tag instead of `@main` (jsDelivr caches `@main` for up to 12 hours), or copy the two files into your project. `npm run build:html` rebuilds them, and `npm version` does it for you, so `cdn/` is only guaranteed current at a release tag. Every component is a `<bef-*>` tag (`DataTable` is `<bef-data-table>`, `DialogTrigger` is `<bef-dialog-trigger>`).

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/RandomKid24/befui@main/cdn/befui.css">
<script type="module" src="https://cdn.jsdelivr.net/gh/RandomKid24/befui@main/cdn/befui.js"></script>

<bef-button variant="soft" shape="pill">Save changes</bef-button>
<bef-progress :value="40"></bef-progress>

<bef-dialog emit="open-change">
  <bef-dialog-trigger as-child><bef-button variant="outline">Open</bef-button></bef-dialog-trigger>
  <bef-dialog-content>
    <bef-dialog-title>Hello</bef-dialog-title>
  </bef-dialog-content>
</bef-dialog>
<script>document.addEventListener('bef:open-change', (e) => console.log(e.detail));</script>
```

- Attributes are props in kebab-case (`default-value`). Strings are the default; use `:` for JSON (`:value="40"`, `:items='[...]'`) and a bare attribute for `true`.
- Callbacks: `emit="value-change"` fires a bubbling `bef:value-change` event with the value in `detail`, so htmx can listen with `hx-trigger="bef:value-change"`.
- Every example in the docs is generated from the React example of the same name (`npm run html:demos`), so the markup is the same one the React demo renders: 194 of the 199 are identical element for element, the other five are clocks and animations that change with time. Buttons that open dialogs, toasts and similar behaviour are wired in small scripts next to the markup (`src/html/glue/`).
- Components in props: put a tag in a JSON string (`:items='[{"icon":"<bef-home-icon></bef-home-icon>"}]'`), or use `slot="icon"` on a child for a single prop.
- Dates: `~to="2026-12-31T09:00"`, or `"~2026-12-31"` inside JSON.
- Controlled components (`value`, `open`, `checked`, `page`...) update themselves: `emit="value-change"` writes the new value back to the tag.
- Functions (table `columns`, render props, `onSubmit`): set them from script, `el.props = { columns }`.
- `style` works on the outer tag; extra Tailwind classes you invent are not in the CSS, so use inline style for layout.
- Works for elements added later (htmx swaps, `innerHTML`) and `hx-*` attributes inside get processed. Radix selects and checkboxes submit with the surrounding `<form>`.
- The CSS does not restyle your page: no `body`, `html` or element rules, and the reset only applies inside `<bef-*>` tags and their popups. The tags are `display: contents`, and component classes are not in a `@layer`, so they win over your own element selectors (`button { }`, `h2 { }`, `nav { }`). Components use Onest and JetBrains Mono like the React site; `befui.css` loads them from Google Fonts (delete the first `@import` line to self-host or opt out). Dark mode is the same `.dark` class on `<html>`.
- Size (`npm run build:html` rebuilds the bundle in `cdn/`): components load on demand. A page with a button and a dialog downloads about **120 KB gzipped** of JavaScript, mostly React; each extra component adds only its own code, a few KB. All 199 together are about 330 KB gzipped. `befui.css` is 117 KB, **18 KB gzipped**. Use `<script type="module">` and serve with gzip or brotli.

## Theming notes

Everything follows the CSS variables in `index.css` (`--primary`, `--ring`, `--accent`...) and the `dark` class on `<html>`. A few pieces use fixed colors on purpose:
- `terminal` is always dark, like a real terminal, in both themes.
- `avatar` and `tag-manager` use fixed tint names (blue, green, violet, amber, rose) so a given name keeps the same color. Edit the `tones` list at the top of each file to match your brand.
- `product-card` discount tags use `destructive`, and `gantt`, `line-chart`, `radar-chart` use the semantic tokens (`primary`, `success`, `warning`, `info`).

### Releasing

Add a `## x.y.z` section to `CHANGELOG.md`, then `npm version minor` (checks the changelog), `git push --follow-tags` and `npm publish` (needs `npm login`; the package name `befui` is free on npm). `prepublishOnly` rebuilds the registry first.

### Keeping animations in sync

Some components (loader, bottom sheet, toast...) need keyframes from `index.css`. After adding components, run `npx github:RandomKid24/befui update` to append any your project is missing (`--check` only reports, handy in CI). `add` also prints a warning when something is missing.

<!-- components:start -->
### Components (338)

<details>
<summary><b>Layout</b> (13)</summary>

`app-shell` · `cutout-shell` · `floating-shell` · `floating-stage` · `horizon-shell` · `landing-sections` · `resizable-panels` · `settings-layout` · `sidebar` · `split-pane` · `tabs-shell` · `widget-board` · `work-screen`

</details>

<details>
<summary><b>Navigation</b> (22)</summary>

`bottom-nav` · `breadcrumb` · `dock` · `file-tree` · `menubar` · `navbar` · `navigation-menu` · `onboarding-carousel` · `org-switcher` · `pagination` · `scroll-progress` · `sidebar-docs` · `sidebar-rail` · `sidebar-settings` · `sidebar-split` · `sidebar-workspace` · `stepper` · `stretch-nav` · `table-of-contents` · `tabs` · `tree-view` · `user-menu`

</details>

<details>
<summary><b>Inputs</b> (63)</summary>

`api-key-manager` · `autocomplete` · `autosize-textarea` · `avatar-upload` · `barcode-scan` · `button` · `button-group` · `calendar` · `cascader` · `checkbox` · `chip` · `color-picker` · `combobox` · `copy-button` · `csv-import` · `currency-input` · `date-picker` · `datetime-picker` · `dropzone` · `duration-input` · `fab` · `file-uploader` · `filter-builder` · `form-wizard` · `gradient-picker` · `histogram-range` · `image-upload` · `inline-edit` · `input` · `input-group` · `kv-editor` · `label` · `login-pass` · `mention-input` · `notification-preferences` · `number-stepper` · `otp-input` · `paint-grid` · `password-input` · `phone-input` · `radio-group` · `range-slider` · `rating` · `rich-text-editor` · `schema-form` · `search-bar` · `search-input` · `seat-map` · `segmented` · `select` · `shortcut-recorder` · `signature-field` · `signature-pad` · `slider` · `split-button` · `switch` · `tag-input` · `team-invite` · `theme-toggle` · `toggle` · `toggle-group` · `transfer-list` · `tree-select`

</details>

<details>
<summary><b>Overlays</b> (15)</summary>

`alert-dialog` · `bottom-sheet` · `coachmark` · `command` · `context-menu` · `dialog` · `drawer` · `dropdown-menu` · `hover-card` · `image-viewer` · `popconfirm` · `popover` · `shortcuts-dialog` · `tooltip` · `tour`

</details>

<details>
<summary><b>Feedback</b> (13)</summary>

`alert` · `banner` · `chart-skeleton` · `cookie-consent` · `error-state` · `loader` · `notification-center` · `nps-survey` · `pull-to-refresh` · `skeleton` · `spinner` · `toast` · `update-progress`

</details>

<details>
<summary><b>Display</b> (35)</summary>

`accordion` · `activity-feed` · `amount-words` · `annotated-figure` · `avatar` · `badge` · `brand-icons` · `card` · `carousel` · `changelog` · `chat` · `code-block` · `collapsible` · `comment-thread` · `compare` · `description-list` · `diff-viewer` · `empty-state` · `format` · `icons` · `image-gallery` · `kbd` · `markdown` · `media-player` · `profile-card` · `qr-code` · `separator` · `smart-home-tiles` · `status-dot` · `status-page` · `swipe-actions` · `tag-manager` · `terminal` · `timeline` · `version-log`

</details>

<details>
<summary><b>Tables</b> (30)</summary>

`audit-log` · `audit-log-detail` · `audit-log-pro` · `audit-log-terminal` · `audit-record-history` · `audit-timeline` · `cohort-table` · `comparison-table` · `data-table` · `editable-grid` · `entry-lines` · `feature-flag-table` · `file-manager` · `filter-bar` · `journal-entry` · `json-tree` · `leaderboard` · `log-viewer` · `order-pipeline-table` · `permission-matrix` · `pivot-table` · `resizable-table` · `saved-views` · `sortable-list` · `sparkline-table` · `stock-count` · `table` · `tree-table` · `virtual-list` · `webhook-log`

</details>

<details>
<summary><b>Charts</b> (64)</summary>

`area-chart` · `bar-list` · `bar-race` · `box-plot-chart` · `budget-bars` · `bullet-chart` · `bump-chart` · `butterfly-chart` · `candlestick-chart` · `charts` · `chord-chart` · `circle-pack-chart` · `combo-chart` · `desk-kit` · `dumbbell-chart` · `forecast-chart` · `funnel-chart` · `gauge` · `half-donut-chart` · `health-vitals` · `heat-calendar` · `heatmap` · `histogram-chart` · `india-map` · `kpi-strip` · `line-chart` · `live-chart` · `lollipop-chart` · `marimekko-chart` · `matrix-heatmap` · `network-graph` · `outcome-bar` · `pace-chart` · `parallel-coordinates` · `pareto-chart` · `pie-chart` · `progress` · `progress-ring` · `punch-card-chart` · `radar-chart` · `radial-bar-chart` · `radial-line-chart` · `range-gauge` · `return-calculator` · `ridgeline-chart` · `ring-chart` · `rose-chart` · `sankey-chart` · `scatter-chart` · `slope-chart` · `stacked-bar-chart` · `stat-card` · `stream-chart` · `sunburst-chart` · `token-usage-chart` · `treemap` · `uptime-bar` · `usage-meter` · `venn-chart` · `waffle-chart` · `waterfall-chart` · `word-cloud` · `world-map` · `year-heatmap`

</details>

<details>
<summary><b>Planning</b> (12)</summary>

`approval-flow` · `challenge-tracker` · `gantt` · `hierarchy` · `kanban` · `onboarding-checklist` · `orderlane-kanban` · `org-chart` · `review-inbox` · `roadmap-timeline` · `shift-roster` · `swimlane-timeline`

</details>

<details>
<summary><b>Reports</b> (21)</summary>

`attendance-report` · `audit-report` · `balance-sheet` · `expense-report` · `feedback-report` · `incident-report` · `income-statement` · `inspection-report` · `invoice` · `lab-report` · `payroll-summary` · `performance-review` · `print-sheet` · `project-status-report` · `report-card` · `report-view` · `sales-report` · `sprint-report` · `stock-report` · `test-report` · `timesheet-report`

</details>

<details>
<summary><b>Commerce</b> (10)</summary>

`coupon-input` · `credit-card` · `invoice-entry` · `order-summary` · `order-tracker` · `pricing-card` · `pricing-comparison` · `product-card` · `rating-breakdown` · `testimonial-card`

</details>

<details>
<summary><b>Time</b> (12)</summary>

`analog-clock` · `cron-builder` · `date-preset-select` · `day-agenda` · `event-calendar` · `relative-time` · `stopwatch` · `time-picker` · `timer` · `timezone-picker` · `week-strip` · `world-clock`

</details>

<details>
<summary><b>AI</b> (17)</summary>

`agent-trace` · `ai-chat` · `ai-message` · `artifact-panel` · `attachment` · `citation-popover` · `eval-table` · `message-feedback` · `model-picker` · `prompt-input` · `prompt-suggestions` · `sources` · `streaming-text` · `thinking` · `token-meter` · `tool-call` · `voice-wave`

</details>

<details>
<summary><b>Motion</b> (11)</summary>

`border-beam` · `confetti` · `countdown` · `marquee` · `motion-hooks` · `number-ticker` · `reveal` · `shimmer-text` · `spotlight-card` · `tilt-card` · `typewriter`

</details>
<!-- components:end -->

Browse them live with search at the docs site, or run `npx github:RandomKid24/befui list`.

### New in 1.6.0: page blocks

<img src="docs/images/block-analytics-dashboard.png" alt="Analytics dashboard block with animated charts" width="900"/>
<img src="docs/images/block-ecommerce-dashboard.png" alt="Ecommerce dashboard block" width="900"/>
<img src="docs/images/block-landing-page.png" alt="Landing page block" width="900"/>
<img src="docs/images/block-checkout-page.png" alt="Checkout page block" width="900"/>
<img src="docs/images/block-inbox.png" alt="Inbox block" width="900"/>
<img src="docs/images/block-user-management.png" alt="User management block" width="900"/>

More in `docs/images/block-*.png`: project overview, profile, billing, API keys, invoice, top-nav layout and 404.

<!-- blocks:start -->
### Blocks (76)

Full screens built from the components, with mock data you swap for your own API.

| Block | Module | What it is |
|---|---|---|
| `block:admin-shell` | App frames | Full app frame: grouped sidebar with nested links, topbar with search, alerts and user menu, and a dashboard page. |
| `block:api-keys-page` | Account | Create, reveal, copy and revoke keys, with a masked secret and an empty state. |
| `block:billing-page` | Account | Current plan with seat and storage usage bars, payment method card and an invoice history table. |
| `block:calendar-app` | App pages | Month and week calendar where you click a day or press New event to add an event in a dialog. |
| `block:chat-app` | App pages | Conversation list with unread badges beside a thread with a composer and a typing indicator. |
| `block:checkout-page` | Shop | Delivery address form with validation, shipping options, coupon code and a live order summary. |
| `block:contact-page` | Marketing | Contact form with validation and a confirmation, beside an FAQ accordion. |
| `block:employee-directory` | People | Searchable table with status filter, row selection, actions and pagination. |
| `block:erp-starter` | Starters | A small working app: sign in, overview, bills with a list, a printable bill and a GST bill form, stock count and accounts. All screens share one set of data, so a payment on a bill shows everywhere. One command adds all of it. |
| `block:inbox` | App pages | Two-pane mail view: searchable list with unread dots, message reader with reply, archive and delete. Single pane on mobile. |
| `block:invoice-page` | Shop | A full invoice with print, download and send actions. |
| `block:kanban-board-page` | App pages | Full-page board with search, a priority filter, column totals and a dialog for each task. Drag a card or move it with Alt and the arrow keys. |
| `block:landing-page` | Marketing | Whole marketing page: navbar, hero, logos, feature grid, stats, FAQ, call to action and footer. |
| `block:leave-approvals` | People | Manager inbox with tabs, balance bars and approve or reject toasts. |
| `block:leave-request-form` | People | Date range, approver combobox, multi-select notify list, working-day count and field validation. |
| `block:new-hire-form` | People | Sectioned onboarding form with ten dropdowns: selects, searchable comboboxes and a multi-select, plus required-field validation. |
| `block:not-found-page` | Errors | A terminal-style 404: block-letter ASCII art with a flickering zero, and a working prompt that searches your routes and suggests close matches. Swap the route list and reuse it for 403 and 500. |
| `block:notifications-page` | Account | Full-page inbox with All and Unread tabs, mark as read and mark all read. |
| `block:onboarding-wizard` | Account | Four-step setup (profile, team, preferences, done) with a stepper, validation and values kept when you go back. |
| `block:otp-verify` | Sign in | Six-digit code entry with a resend countdown, an error state and a success screen. |
| `block:pricing-page` | Marketing | Headline, monthly or yearly switch, three plan cards with a highlighted one, and an FAQ. |
| `block:profile-page` | Account | Cover and avatar header with actions, then About (details list) and Activity (timeline) tabs. |
| `block:reports-table` | App pages | Searchable, filterable, sortable reports table with row action menus and a details drawer. |
| `block:reset-password` | Sign in | Four steps: ask for email, check your inbox with a resend timer, choose a new password, done. |
| `block:server-error-page` | Errors | A 500 page with a retry that loads, a status link and a short incident timeline. |
| `block:settings-page` | Account | Profile form with photo and phone number, notification switches and language and time zone, in tabs. |
| `block:sign-in` | Sign in | Login card with validation, loading button and an error alert. |
| `block:sign-up` | Sign in | Registration card with name, email, password strength meter, terms checkbox, validation and a check-your-inbox confirmation. |
| `block:team-page` | Marketing | Heading, a grid of team members with roles and short bios, and a hiring call to action. |
| `block:top-nav-layout` | App frames | App frame with a top navigation bar instead of a sidebar, with notifications, theme toggle and user menu. |
| `block:user-management` | Account | Team members table with search, sort, role and status, row actions (suspend, remove) and an invite dialog with validation. |
| `block:accounts-overview` | Daily work | The first screen for whoever keeps the books. The bank balance for the next eight weeks with its lowest day, worked out from bills, salaries, GST and how late each customer usually pays. Also bills to collect and pay, GST and bank lines to match. |
| `block:analytics-dashboard` | Sales | The sales of a business on a board you arrange yourself: drag cards, pull them larger, remove them, and add more from a tray of live previews. Profit against the period before, who it comes from (press one and the whole board follows), the busiest day, customers who came back, best sellers with the days their stock lasts, and a field that answers questions from the same orders. |
| `block:box-office` | Sales | One performance seen as its seats. Sell, hold and release on the plan, find seats side by side, and set a price for each part of the house against a forecast of opening night. |
| `block:bus-depot` | Operations | A night in an electric bus depot, drawn as ribbons of power from the grid to each bus. Change who charges first or the site limit and see which buses leave without enough. |
| `block:campaign-performance` | Sales | Campaign overview: owner profile, goal tiles with gradient fills, a reach and leads chart you can scrub by month, upcoming sends and channel goals. |
| `block:cash-ahead` | App layouts | No sidebar: the top of the page is the bank balance from edge to edge, with the bar floating in it, and the figure moves into the bar when you scroll. Slide along the line to any day of the next six weeks. If money runs short, it names the payment that can wait, and the line moves at once. |
| `block:control-tower` | Operations | A logistics view where the map is the whole screen. Shipments move along their routes while the list, the shipment detail and the status totals float over it. |
| `block:crm-desk` | Sales | A sales dashboard with a floating sidebar: totals, revenue, the deal closest to closing, tasks, a pipeline you advance and a team ranking. |
| `block:deal-radar` | Sales | Open deals circle today: the closer to the middle, the sooner they close, the bigger, the more they are worth. Drag one in or out to change its date, and warm up the ones nobody has called. |
| `block:ecommerce-dashboard` | Sales | Marketing-style dashboard: KPI tiles, a best-seller tile, sales overview as stacked monthly bars you can pick, a channel donut that follows the pick, recent orders and top products. |
| `block:energy-day` | Home and health | A solar home drawn as a 24-hour clock. Turn the hand to read any half hour by source, move appliances to other times, and the cost, the battery and the clock are worked out again. |
| `block:finance-dashboard` | Money | Money overview: a balance card, income against spending bars with a 6 or 12 month switch, recent activity, a working quick transfer, a tip tile that moves money to a goal and savings goals. |
| `block:home-desk` | Home and health | A smart home dashboard with a floating sidebar: devices by room, one-tap scenes, a cooling plan you paint, all off and weekly energy use. |
| `block:hr-overview` | Daily work | The first screen for whoever looks after people. Two weeks of who is away, with how many are left each day, and for every leave request how thin the team would get. Also late days, papers that end and open roles. |
| `block:hrms-overview` | Teams | People dashboard: a planned-absences timeline with weekends hatched and pending leave you approve in place, upcoming events, onboarding progress and an assistant that answers HR questions. |
| `block:incident-room` | Operations | An outage you can play back. One time cursor drives the service map, a strip of errors for each service and the log, so you see what broke first; roll it back and watch the services recover. |
| `block:invoice-deck` | Money | Unpaid invoices stand one behind the other, the latest payers in front. Pull one forward, remind them or note the date they promised, and see at once whether the money is there on salary day. |
| `block:kitchen-pass` | Operations | A restaurant kitchen screen: paper orders hang on a rail with a running clock, dishes are crossed off as they are cooked, and a counter adds up what each station still has to make. |
| `block:lead-pipeline` | Sales | CRM inbox: a searchable deal list, a conversation with AI suggested replies, and a deal panel where you move the stage from New to Won. |
| `block:ledger-ops` | Money | A dense finance screen with top navigation: metric strips, revenue and costs with series toggles, costs by category and a filterable, sortable invoice table. |
| `block:office-desk` | App layouts | Orders, bills, stock and customers open as tabs, and two of them stand side by side. See an order wait for an item, open the item beside it, receive the goods, and watch the order turn ready. The first page shows two weeks of money due above the days and orders to send below them. |
| `block:order-trail` | Operations | One sales order as papers floating on a canvas: deliveries, invoices and payments joined by lines as thick as the quantity. The missing steps are dashed, and one press makes the next paper. |
| `block:orders-overview` | Daily work | The first screen for whoever sends and buys. It draws the next four weeks of each item: how long it lasts, when new stock is here and the days without it. Also orders to send, deliveries coming in, sent on time and stock that is not moving. |
| `block:owner-overview` | Daily work | The first screen of an ERP. Five figures, each with its chart, a plain sentence and its rows: sales, money received, unpaid bills, orders to send and low stock. A side column lists what needs a decision, and works from your own rows. |
| `block:people-wall` | Teams | Leave requests on a wall of solid colour. Pick one and every team shows who would be missing, day by day; if a team falls short, it finds the next dates that work and offers those instead. |
| `block:project-overview` | Teams | Task management screen: a filled total tile, project analytics with hatched day bars, a reminder, team collaboration, a progress ring and a working time tracker. |
| `block:property-desk` | Money | A property investor dashboard with a floating sidebar: portfolio value, rent to chase, value by city, yields, searchable homes and a return calculator. |
| `block:reorg-planner` | Teams | Try out a new company structure before you announce it. Drag teams in the tree and see department size against today, teams per lead, and a list of every change you can put back. |
| `block:revenue-studio` | Sales | The sales funnel as five very large hatched bars. Ask what happens if a few more of every hundred went on at one step, and the money, the goal and the reasons they stop all answer. |
| `block:sales-dashboard` | Sales | Revenue-first sales report: one large total with change chips, a dark best-deal tile, revenue by rep, a sales streak, deals by source that drive a hatched monthly chart, and weekly sales dynamics. |
| `block:sales-home` | App layouts | A page cut out of a dark frame: the menu item you are on flows into the page, and the corners of the cards make room for their buttons. Inside is the day of somebody who sells: what is won this month, calls and visits to tick off, and open deals by stage. Press a stage and the list follows; move a deal on and every figure moves with it. |
| `block:sales-overview` | Daily work | The first screen for whoever sells. Every open deal is a block as wide as its amount on the stage it has reached, the quiet ones are marked, and beside it are the calls to make, the quotes to chase and why deals were lost. |
| `block:store-day` | Daily work | The day of a chain of shops on one clock. Drag it back and every number is the one of that hour. The headline is the filter, shifts are pulled longer when the counter is short, shelves show when they run empty and which shop can help, and the day ends on a till receipt you count, print and share. |
| `block:studio-planner` | Teams | A resource planner where the timeline is the interface: people down the side, twelve weeks across, bars you select and move, and overlap detection per person. |
| `block:task-desk` | Teams | A personal task list: greeting, a summary strip, this-week and next-week projects whose status you cycle, a schedule you step through by day, and notes you tick off. |
| `block:team-pulse` | Teams | Team progress: three headline numbers, a performance chart against the last period with a tooltip you scrub, current tasks, a profile and a live activity feed. |
| `block:tower-section` | Operations | An office tower cut open. Move the hour to see people come and go, find floors that are lit for nobody, and set the light and cooling timers to match. |
| `block:trading-desk` | Money | A dense market terminal with a scrolling tape, a watchlist that drives a candlestick chart, an order book, a buy and sell ticket and open positions. Square corners, monospace figures, no cards. |
| `block:train-loader` | Operations | A freight train from the side, to scale. Pick a box and the wagons show where it may stand, or the rule that stops it: weight, sockets for cold boxes, distance between dangerous goods. |
| `block:turbine-check` | Operations | A wind turbine cut open. Pick a part to read it, then drag the repair over five days of wind: it says when nobody may climb, and what waiting costs in lost power. |
| `block:vitals-hub` | Home and health | A personal health hub with no sidebar: soft floating tiles, activity rings you can pick, sleep and water you can edit, and a dock that switches Today, Week and Month. |
| `block:ward-board` | Operations | A hospital ward as its floor plan. Pick someone who is waiting and the beds that suit them light up, discharge and clean beds, and see if there will be room tonight. |
| `block:warehouse-floor` | Operations | Stock as a 3D floor of racks that fills the screen, with panels floating over it. Colour the racks by days left, money tied up or what is not moving, and build an order that fits each rack. |
| `block:wealth-review` | Money | Savings as one hundred dots, one for each percent. Dots that drifted wear the colour of where they belong, and the trades that fix it are worked out in whole units, with the tax. |
| `block:wellbeing-desk` | Home and health | A health dashboard with a floating top menu: heart rate, water, medicines, weekly steps and a 30-day habit. |
<!-- blocks:end -->

### Icons (389)

Arrows, status, people, files, media, devices, commerce, charts, text formatting, maps and actions on a 24px grid, round strokes, one file. See them all on the Icons page of the site.

---

## Setup guide, from scratch

On Next.js? `npx create-next-app@latest my-app --ts --tailwind --app --src-dir --import-alias "@/*"`, then `init --force` (it writes the theme into `src/app/globals.css`) and go to step 6.

New to this? Follow these steps in a fresh project. Already have Tailwind 4 and the `@` alias? Skip to [Using components](#using-components).

**1. Create a Vite + React + TypeScript app**

```bash
npm create vite@latest my-app -- --template react-ts
cd my-app
```

**2. Install Tailwind 4**

```bash
npm i tailwindcss @tailwindcss/vite @types/node
```

**3. Add the `@` alias** (components import each other and the helper through `@/`)

`vite.config.ts`
```ts
import path from 'path';
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: { alias: { '@': path.resolve(__dirname, 'src') } },
});
```

`tsconfig.app.json` (inside `compilerOptions`)
```json
"paths": { "@/*": ["./src/*"] }
```

**4. Run init**

```bash
npx github:RandomKid24/befui init --force
```

`--force` is needed here because the Vite template already ships its own `src/index.css`, and without it `init` leaves that file alone and tells you it skipped. In a project where you have your own CSS, run plain `init` and paste the theme variables from `src/index.css` in this repo into yours instead.

This writes `src/index.css` (theme variables and animations), `src/lib/utils.ts` (the `cn` helper) and an `AGENTS.md` block for AI tools, and installs the shared packages.

**5. Make sure the CSS is imported once**

The Vite template already has this line in `src/main.tsx`. If yours does not, add it:

```tsx
import './index.css';
```

**6. Add a component and use it**

```bash
npx github:RandomKid24/befui add button dialog toast
```

```tsx
import { Button } from '@/components/ui/button';
import { Toaster, toast } from '@/components/ui/toast';

export default function App() {
  return (
    <>
      <Button onClick={() => toast.success('Saved')}>Save</Button>
      <Toaster />
    </>
  );
}
```

## Using components

- **Props are typed.** Your editor shows them. Variants use [`cva`](https://cva.style), so `variant`, `size` and friends autocomplete.
- **Override with `className`.** It is merged with `cn`, so your classes win over the defaults.
- **Some components need a provider or a root element.** `Toaster` goes once near the app root. `TooltipProvider` wraps anything that uses `Tooltip`. Each component page says so.
- **Compose them.** Blocks are just components arranged into a screen. Copy one with `add block:leave-approvals` and read how it is built.
- **Edit freely.** The files are in your repo. Change a padding, add a prop, delete what you do not use.
- **Next.js.** Components that use state, Radix or browser APIs start with `'use client'`, so they work in the App Router with nothing to configure. Purely presentational ones (cards, badges, tables, icons) stay server components.
- **Right-to-left.** Spacing uses start and end, so layouts flip on their own. Arrow keys inside Radix menus, tabs and toggle groups need the direction too: wrap your app in `DirectionProvider` from `@radix-ui/react-direction`, or pass `dir` to the component.

To pull the latest version of a component later:

```bash
npx github:RandomKid24/befui add button --force   # overwrites your local edits to that file
```

## Theming

Every color is a CSS variable in `src/index.css`. To rebrand, change four lines:

```css
:root {
  --primary: #7c3aed;
  --ring: #8b5cf6;
  --accent: #f5f3ff;
  --accent-foreground: #6d28d9;
}
```

Dark mode switches when `<html>` has the `dark` class:

```ts
document.documentElement.classList.toggle('dark');
```

Want the circular reveal the docs site uses? It is a few lines around `document.startViewTransition`, see `useTheme` in `src/site/shell/layout.tsx`.

## CLI reference

| Command | What it does |
|---|---|
| `befui init` | Adds `index.css`, `lib/utils.ts`, installs shared packages and writes the AI rules to `AGENTS.md`. `--theme rose` also sets the colours (see the Themes page) |
| `befui add <name...>` | Copies components, plus the components and npm packages they need |
| `befui mcp` | Runs an MCP server so Claude Code, Cursor etc. can list, read and add components (`init` registers it in `.mcp.json`) |
| `befui add all` | Copies every component |
| `befui add block:<name>` | Copies a block (and what it uses) |
| `befui list` | Lists everything available |
| `befui diff <name...>` | Shows how your copy of a component differs from the latest (`-` is yours, `+` is the latest) |
| `befui remove <name...>` | Deletes a component's files. Refuses while another file imports it, unless `--force`. Packages it needed stay installed |

| Flag | Meaning |
|---|---|
| `--dir <path>` | Target folder. Default `src` (or `.` if there is none) |
| `--force` | Overwrite files that already exist (for `remove`: remove even if other files import it) |
| `--theme <name>` | With `init`: write a ready palette (blue, indigo, violet, rose, red, emerald, teal, amber, orange, slate, petrol) into `index.css` |
| `--no-install` | Print the npm packages instead of installing them |
| `--from <folder or url>` | Read the registry from somewhere else. Also `BEFUI_URL` |

Until the package is published to npm, run it as `npx github:RandomKid24/befui ...`. It detects npm, pnpm, yarn or bun from your lockfile.

## Using befui with AI

The library is set up so a coding agent (Claude Code, Cursor, Copilot) uses it correctly without hand-holding.

1. Run `npx github:RandomKid24/befui init`. It writes a marked block into `AGENTS.md` telling agents to reuse befui components, add missing ones with the CLI and use the theme tokens. Re-running refreshes only that block.
2. `init` also registers the **MCP server** in `.mcp.json` (restart your AI tool). Agents then get `list_components` (search by a few words), `get_component` (props, types, import and example; `source: true` adds the file, `format` picks `html` or `flutter`), `add_components` (use `all` for the whole library), `get_design_rules`, `get_html_rules` and `get_flutter_rules`. Without `init`: `claude mcp add befui -- npx -y github:RandomKid24/befui mcp`.
3. **Claude Code** reads `CLAUDE.md`, so add the line `@AGENTS.md` to it. Cursor and Copilot read `AGENTS.md` directly. There is also a skill with the same rules in [`skills/befui`](skills/befui/SKILL.md).
4. Just ask: *"Build a leave-approvals page with befui."*

No MCP? The same things are plain text on the docs site, made on every build:

- [`llms.txt`](https://befui.vercel.app/llms.txt): the index. Which component fits which job, then every component, dashboard and block with a link. Read this first.
- `r/<name>.md`, for example [`r/hierarchy.md`](https://befui.vercel.app/r/hierarchy.md): one page per component with props, types and a working example. Screens are `r/block-<name>.md`.
- [`r/design.md`](https://befui.vercel.app/r/design.md): how to compose a page or a dashboard.
- [`llms-html.txt`](https://befui.vercel.app/llms-html.txt) and [`llms-flutter.txt`](https://befui.vercel.app/llms-flutter.txt): the same components as HTML tags and as Flutter widgets.
- [`llms-full.txt`](https://befui.vercel.app/llms-full.txt): every page in one file. It is large, so do not start with it.

## Storybook

```bash
npm run storybook          # http://localhost:6006
npm run build-storybook    # static copy in dist-storybook
```

One story per component and block, generated from the same registry as the docs site. The toolbar has a light/dark switch and an accessibility panel.

## Run the docs site

```bash
git clone https://github.com/RandomKid24/befui
cd befui
npm install
npm run dev
```

| Script | Purpose |
|---|---|
| `npm run dev` | Docs site with hot reload |
| `npm run build` | Rebuilds the registry, typechecks and builds the site |
| `npm run typecheck` | TypeScript only |
| `npm run registry:build` | Regenerates `public/r` (JSON and one page per component), the `llms*.txt` files and the AI skill |
| `npm run stories:gen` | Regenerates the Storybook stories |
| `npm run storybook` | Storybook dev server |

## Project structure

```
src/
  components/ui/<group>/   the components, one file each (this is what gets copied)
  examples/<group>/        one demo per component, shown on its docs page
  blocks/                  pages you drop into an app: sign in, settings, checkout
  dashboards/              whole screens built around one job
  registry/                names and descriptions; docs, search, CLI and stories read it
    meta.ts                the groups and the entry types
    components/<group>.ts  one line per component
    blocks.ts, dashboards.ts, changelog.json, themes.json
  site/                    the docs site, built from the components above
    shell/                 header, sidebar, search, router
    home/                  the landing page
    pages/                 one file per docs page
    docs/                  preview, code, playground and platform tabs
  html/                    the <bef-*> build: runtime (entry.ts), generated examples (demos/), hand-written behaviour (glue/), per-component CSS (css/)
  recipes/                 step-by-step guides with running code
  tests/                   vitest; e2e/ next to src/ holds the Playwright ones
public/r/            registry JSON the CLI downloads, and one page per component for AI tools
public/llms*.txt     index and catalogs for AI tools
skills/befui/        the same rules as an agent skill
scripts/ai-docs.mjs  which component fits which job, and the text of the files above
cdn/                 the built HTML bundle (befui.js, chunks/, befui.css), served from jsDelivr
bin/befui.mjs        the CLI
scripts/             registry, stories and AI-rules generators; source.mjs is the one place that knows the folders
```

## Contributing a component

The groups are `layout`, `navigation`, `inputs`, `overlays`, `feedback`, `display`, `tables`, `charts`, `planning`, `reports`, `commerce`, `time`, `ai` and `motion`. A component's file, example and registry line all sit under the same group name.

1. Create `src/components/ui/<group>/<slug>.tsx`. Keep it to one file and use the `cn` helper. Import other components as `@/components/ui/<slug>`, without the group: the build finds the file, and people who install it get plain `./<slug>` imports.
2. Create `src/examples/<group>/<slug>.tsx` with a default-exported demo.
3. Add a line to `src/registry/components/<group>.ts`. The docs page, search, sidebar, CLI, llms files and Storybook story all come from it.
4. Run `npm run build`. It must pass.

Style rules we keep: use theme tokens (`bg-primary`, `text-muted-foreground`), never hard-coded colors; no gradients; respect `prefers-reduced-motion`; keyboard and screen-reader support are not optional.

## FAQ

**Is this an npm package?** Not yet. You copy files, or let the CLI copy them. That is the point: nothing to version-lock.

**What does it depend on?** React 19, Tailwind 4, Radix primitives for behavior, and `cmdk` for the command palette and combobox. Icons are our own, and the animated pieces need no libraries.

**Does it work with Next.js?** I have only tested it with Vite. The components are plain React and Tailwind, so it should work: add `'use client'` to files that use state or effects and set up the `@` alias in your `tsconfig`.

**How do I update a component?** `add <name> --force`, then re-apply any edits you made. Check `git diff` first.

## License

MIT. See [LICENSE](LICENSE).
