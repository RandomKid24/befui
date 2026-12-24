# befui design rules

## Making the screen look designed (read before composing a page)

Components alone do not make a good screen. A page of headings, rules and grey sentences on one flat background is the usual failure, and it reads as unfinished even when every part works. Before writing a page:

- Write down in one line who opens the screen and what they decide there. Then look for a finished screen that is close: the dashboards and blocks in `llms.txt`, installed as `block:<name>`. Editing a composed screen beats assembling one from parts.
- Pick the layout from the job, not from habit. A sidebar with four number tiles, a chart and a table is one answer, not the default one. See Floating and spatial layouts below for the other end.
- Pick one thing the screen is for and make it the largest, most contrasting element. Everything else is smaller and quieter. Four equal numbers in a row plus five equal sections is a list, not a hierarchy.
- Use the surfaces. `bg-background` is the page, `bg-card` with `border` lifts the working area, `bg-muted` sits behind secondary or inactive areas. A screen that uses only `bg-background` looks blank.
- Use colour for meaning, not only on the main button: `text-success` and `bg-success/10` for paid, done, up; `text-warning` for due or low; `text-destructive` for overdue or failed; `bg-primary-soft text-primary` for the selected or current thing. Put state in a `badge` or `status-dot`, never in a bare sentence.
- Numbers get context. Use `stat-card` or `kpi-strip` with a change against last period, a `Sparkline`, or a `progress` or `progress-ring` toward a target. Format with `format` (formatCurrency, formatCompact). A lone figure with a label says nothing.
- Show at least one real chart or visual reading of the data on an overview screen (`area-chart`, `bar-list`, `heatmap`, `gauge`), and give people a face with `avatar` wherever a row is about a person.
- Design the empty account first, because that is what the user sees on day one. Never render a dashboard of zeros with "No one arrives today." under each heading. When there is no data: collapse the empty sections into one `empty-state` with an icon, one sentence on what will appear here, and the primary action (for example New booking); hide totals that would all read 0; keep any part that is still true and useful (for example the list of free rooms).
- Within a populated screen, an empty section still uses `empty-state` (compact) with its action, not a grey line of text.
- Rows are objects. A booking, guest, order or task row has a leading `avatar` or icon, a strong title, a muted second line, a trailing `badge` and an action. Use `data-table`, `activity-feed`, `description-list` or `timeline` before hand-writing `div` rows.
- Vary density on purpose: tight inside tables and lists, generous around the page title and between regions. The same gap everywhere flattens the page.
- Every icon-only button gets a `tooltip`. Navigation shows where you are with `bg-secondary` or `bg-primary-soft`, not weight alone.
- Give loading a `skeleton` shaped like the content and errors an `error-state` with a retry.
- Seed realistic demo data when the backend is empty in development, and say it is demo data. A design cannot be judged, by you or the user, on a screen with nothing in it.
- Before you call it done, look at the result: one clear focal point, at least two surface levels, colour carrying status, no section that is only a sentence, and it holds up at phone width.

## Floating and spatial layouts

Use one when the thing itself has a place or a shape the user already knows: a warehouse, a map, a seat plan, a ward, a machine, deals around a date, an order and its papers. The picture fills the screen, and panels float over its empty parts. It works because people find things by where they are.

How to build it
- `floating-stage` gives you the frame: `FloatingStage` with a `backdrop` (the scene), and a `FloatingPanel` for each panel, placed with `at` (a corner or an edge) or `x` and `y`. Panels can be dragged by the header or moved with the arrow keys, and they stay inside. Under 1024px they stack below the scene by themselves. `floating-shell` is the same idea for a menu.
- The scene answers the main question before any panel is opened: colour or size shows the state, and the worst item is the easiest to see.
- Three or four panels at most, each with one job: totals, the selected item, the next action. No panel covers the selected item. Join the item and its panel with a line, or put them side by side.
- Panels are solid (`bg-card`, a border, a shadow). Text never sits straight on a busy scene.
- Everything in the scene can be picked with the keyboard and has a name, and the same facts exist as text or a list somewhere on the screen.
- Movement shows a change of state or of selection. Nothing drifts for decoration, and it all stops for people who ask for less motion.

Do not use one
- When people scan, compare or edit many rows. That is a `data-table`, `editable-grid` or `tree-table`.
- For forms, settings, sign-in, or one record's page.
- When more than about 200 things need to be seen at once and there is no filter or zoom.
- When the screen is mostly used on a phone.
- When the picture is only decoration. If removing it loses no information, remove it.

Study these before writing one: `block:kitchen-pass` (orders on a rail), `block:cash-ahead` (the balance as the page), `block:office-desk` (records side by side), `block:order-wheel` (the menu is a wheel the orders stand along), `block:box-office` (a seat plan).

## Fonts (what befui uses, and where)

Two families, nothing else. Do not add a third.
- **Onest** (`font-sans`, the page default): all UI text, headings, buttons, labels, table cells, numbers. Weights 400 body, 500 labels and buttons, 600 titles and headlines. Headlines use tight tracking (`tracking-tight`, -0.02em and up).
- **JetBrains Mono** (`font-mono`): code, keys, IDs, file paths, CLI commands, kbd, API tokens. Weights 400 and 500. Never for body copy or headings.
- Numbers in tables, stats and prices: keep Onest and add `tabular-nums` (already on `table`, `output`, `time`, `kbd`, `[data-tabular]`) so digits line up.
- Sizes: 11 (uppercase labels, tracked), 12, 13 (dense UI), 14 (default), 16, 18, 20, 24, 30, 36+. One scale per page, do not invent in-between sizes.
- Use the tokens, never a literal family: `font-sans`, `font-mono`, or `var(--font-sans)` / `var(--font-mono)` in CSS. Plain HTML components get the same families from the CDN css.
- Load them once, in `<head>` (the theme CSS from `init` only names them, it does not download them):
  `<link href="https://fonts.googleapis.com/css2?family=Onest:wght@400..800&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />`
  Flutter widgets use bundled Inter instead (`flutter/assets/fonts`), set by the befui theme.
