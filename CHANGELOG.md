# Changelog

All notable changes to befui. Versions follow [semver](https://semver.org): new components are minor releases, breaking prop changes are major. The same list, with links to each component, is on the docs site under Changelog.
(Generated from src/registry/changelog.json by `npm run registry:build`. Edit the JSON, not this file.)

Each release ends with a command that copies its components into your app. `--force` replaces your copies of them **and of every component they depend on**, so commit first, or swap `add` for `diff` and drop `--force` to compare without changing anything. `update` adds any new animations to your `index.css`. The command always fetches the latest version of each file.

## 1.48.0 - 2027-01-01

The assistant as silk

- **Added:** Voice ribbon: a wide band of coloured silk with a front and a back. It billows with the voice, winds into a tight twist while thinking, and rolls out from start to finish as a job runs. Takes the same settings and colour sets as Voice orb. (Voice ribbon)
- **Added:** `VoiceShader` in Voice orb: the canvas both are drawn on, so you can bring your own shader and keep the easing, the pause out of view and the still version. (Voice orb)

```bash
npx github:RandomKid24/befui add voice-ribbon voice-orb --force
npx github:RandomKid24/befui update
```

## 1.47.0 - 2027-01-01

A voice assistant in full colour

- **Added:** Voice orb: a ball of coloured liquid in glass. It swells and ripples with the voice, stirs into a whirl while thinking, and fills up like a glass as a job runs. Comes in four colour sets, takes your own four colours, and sits on any background. (Voice orb)

```bash
npx github:RandomKid24/befui add voice-orb --force
npx github:RandomKid24/befui update
```

## 1.46.0 - 2027-01-01

Four ways to draw a voice assistant

- **Added:** Voice thread: one glowing line that follows the voice, curls into travelling loops while thinking, and gathers the loops at the point reached while a job runs. (Voice thread)
- **Added:** Voice shapes: the same idea as a ring at avatar size, a braid of three strands and a field of dots. All take the same `state`, `level` and `done`, so you can swap one for another. (Voice shapes)

```bash
npx github:RandomKid24/befui add voice-thread voice-shapes --force
npx github:RandomKid24/befui update
```

## 1.45.0 - 2026-12-30

A What is new popup for your app

- **Added:** `UpdateBriefDialog` shows Update brief as a popup over your app. (Update brief)
- **Changed:** Update brief now shows your versions one after the other, each with its date, headings with icons, and short points that start in bold. The version you are reading stays at the top, and older ones can load as you scroll. If you added it before, its settings are different now: `releases`, `onMore` and `onClose`. (Update brief)

```bash
npx github:RandomKid24/befui add update-brief --force
npx github:RandomKid24/befui update
```

## 1.44.0 - 2026-12-30

What is new, in one small card

- **Changed:** Update brief is much simpler: a date, a picture, a few short lines and one button. The to-do list, the table and the departments are gone. If you added it from 1.43.0, its settings are different now: `date`, `items`, `media`, `todo` and `onDone`. (Update brief)

```bash
npx github:RandomKid24/befui add update-brief --force
npx github:RandomKid24/befui update
```

## 1.43.0 - 2026-12-30

Release notes for an ERP

- **Added:** Update brief: tells the people who work in a business system what an update means for them. What to do before it goes live, by when and who, with late work first. Then every screen as it is now and as it will be, and what stays off until an admin turns it on. It opens on the reader's own department and can ask them to confirm that they read it. (Update brief)

```bash
npx github:RandomKid24/befui add update-brief --force
npx github:RandomKid24/befui update
```

## 1.42.0 - 2026-12-30

Release notes worth reading

- **Added:** Changelog: `seen` takes the last version a person has read and marks where they left off. A release can have a `summary`, a picture or a working demo in `media`, and a `footer`. `labels` changes the words, and `anchors` makes every version a link. (Changelog)
- **Changed:** Changelog has a new look: the version stays beside the release while you read it, titles are large, and changes are grouped by kind instead of one badge on every line. It follows the width it is given, so it also fits a narrow panel. (Changelog)
- **Changed:** Version log is one line per release, with how much was added, changed, fixed and removed. Choosing a kind opens every release that has some. One release starts open instead of two; set `openCount` to change it. (Version log)
- **Changed:** The changelog on this site shows everything without opening rows, with pictures, search, and a list of what is newer than the version you have.
- **Removed:** The row of version buttons and the scroll animation in Version log.
- **Fixed:** The changelog on this site links the dashboards a release names, and shows code as code.

```bash
npx github:RandomKid24/befui add changelog version-log --force
npx github:RandomKid24/befui update
```

## 1.41.0 - 2026-12-24

Fields that look like fields

- **Changed:** Entry lines, invoice entry and journal entry are a real sheet now: a frame, a tinted header, a line between columns, and the total under its own column. Numbers show their commas (3,85,000) and still take them back with or without. (Entry lines, GST invoice entry, Journal entry)
- **Changed:** Stock count has a frame, a progress bar, and one column that says what is different and why, instead of a blank one. Give it `defaultCounted` to go on from an earlier count. (Stock count)
- **Added:** Entry lines: `foot` puts a total under a column, `fixed` marks a column that is worked out, and `entryCell` gives your own select or input the look of a cell. (Entry lines)
- **Changed:** The border of every field is one step darker, in React, HTML and Flutter. In your own app, change `--input` to `#cbd5e1`, and to `#3b4456` in the dark theme. (Input, Select, Dropzone)
- **Changed:** Inline edit always shows its pencil and a dotted line, and takes a `label` for screen readers. Model picker, filter builder and sparkline table have a frame you can see. (Inline edit, Model picker, Filter builder, Sparkline table)
- **Fixed:** Funnel chart: the number fits in the narrowest bar and is readable in all of them. Order summary: a line without a photo shows an icon, not an empty box. (Funnel chart, Order summary)
- **Fixed:** About 75 previews on this site were drawn too narrow, most of all the charts and the sidebars. They now get the width they ask for, and 20 demos that were mostly blank show real content.

```bash
npx github:RandomKid24/befui add entry-lines invoice-entry journal-entry stock-count input select dropzone inline-edit model-picker filter-builder sparkline-table funnel-chart order-summary --force
npx github:RandomKid24/befui update
```

## 1.40.0 - 2026-12-24

Five dashboards fewer

- **Removed:** Goal flood, revenue studio, people overview, task desk and team pulse. A copy in your app keeps working. To still add one, take it from 1.39.0: `add block:goal-flood --from https://raw.githubusercontent.com/RandomKid24/befui/de3acc2/public/r`. The flood shell itself stays. (Flood shell)
- **Fixed:** The pictures of people shelf and trading desk show the wide layout, not the one for phones. (People shelf, Trading desk)

```bash
npx github:RandomKid24/befui add flood-shell block:people-shelf block:trading-desk --force
npx github:RandomKid24/befui update
```

## 1.39.0 - 2026-12-24

Three more layouts with a shape of their own

- **Added:** Shelf shell and People shelf: pages stand side by side like books, with their number on the spine. Press one and it opens where it stands. (Shelf shell, People shelf)
- **Added:** Dial shell and Order wheel: the menu is a big wheel cut off by the edge of the screen. Press, drag or use the arrow keys, and the orders stand along its curve. (Dial shell, Order wheel)
- **Added:** Flood shell and Goal flood: the page itself is the progress bar, and the big number changes colour exactly at the edge. (Flood shell)

```bash
npx github:RandomKid24/befui add shelf-shell block:people-shelf dial-shell block:order-wheel flood-shell --force
npx github:RandomKid24/befui update
```

## 1.38.0 - 2026-12-24

Fewer dashboards, the better ones in front

- **Removed:** 26 dashboards: the six daily work screens (owner, sales, orders, accounts, HR and store day), deal radar, sales dashboard, ecommerce dashboard, campaign performance, lead pipeline, energy day, people wall, ledger ops, finance dashboard, wealth review, invoice deck, control tower, ward board, incident room, bus depot, tower section, turbine check, train loader, order trail and warehouse floor. A copy in your app keeps working. To still add one, take it from 1.37.0: `add block:store-day --from https://raw.githubusercontent.com/RandomKid24/befui/15e60df/public/r`.
- **Changed:** Kitchen pass moved up: it opens the Operations group, right after the app layouts. (Kitchen pass)
- **Changed:** ERP starter brings its overview and accounts pages in a folder of its own, `blocks/erp-starter`. (ERP starter)

```bash
npx github:RandomKid24/befui add block:kitchen-pass block:erp-starter --force
npx github:RandomKid24/befui update
```

## 1.37.0 - 2026-12-24

Three app layouts, each with its own idea

- **Added:** Cutout shell: the page is cut out of a dark frame. The menu item you are on flows into it and slides along when you switch, and the top corner makes room for your buttons. `Cut` does the same to the corner of any card. (Cutout shell)
- **Added:** Tabs shell: every record people open is a tab that belongs to the sheet under it. Drag a tab onto the page and two pages stand side by side. Pages keep what was typed in them, tabs move with the keyboard too, and you get the open tabs to save. (Tabs shell)
- **Added:** Horizon shell: no sidebar. A chart or another scene fills the top with the bar floating in it, the page slides up over it, and the figure that matters moves into the bar. Menu items with pages unfold the bar itself. (Horizon shell)
- **Added:** Three working screens on these frames, in a new group called App layouts: sales home (one seller, one day), office desk (orders, bills, stock and customers in tabs that always agree) and cash ahead (six weeks of bank balance, and which payment can wait). (Sales home, Office desk, Cash ahead)

```bash
npx github:RandomKid24/befui add cutout-shell tabs-shell horizon-shell block:sales-home block:office-desk block:cash-ahead --force
npx github:RandomKid24/befui update
```

## 1.36.0 - 2026-12-24

A dashboard you arrange yourself

- **Added:** Widget board: drag cards to a new place, pull a corner to resize, remove them, and add more from a tray that shows every widget live and small. The arrow keys do the same, and you get the layout to save. (Widget board)
- **Changed:** Analytics dashboard is new from the ground up. It takes your own orders, customers and products as `data`, works out every figure from them, and people arrange its 14 widgets themselves. Pressing a kind of customer narrows the whole board, a customer, product or order opens beside it, and typed questions are answered from the data or by your own assistant with `onAsk`. (Analytics dashboard)

```bash
npx github:RandomKid24/befui add widget-board block:analytics-dashboard --force
npx github:RandomKid24/befui update
```

## 1.35.1 - 2026-12-24

Adding to an app that has older files

- **Fixed:** Store day builds in an app that already has the work screen of 1.34.0. The work screen no longer exports `saveCsv`. (Work screen)
- **Changed:** `befui add` keeps the files you have, and now says when one of them is too old for what you added, with the command that shows the difference and the one that replaces it.

```bash
npx github:RandomKid24/befui add work-screen --force
npx github:RandomKid24/befui update
```

## 1.35.0 - 2026-12-24

A shop's day on one clock

- **Added:** Store day, a dashboard for a chain of shops. Drag the clock back and every number on the page is the one of that hour. It says which shop needs one more person and who could stay, which item runs out and which shop can spare some, and ends on a till receipt to count, print and share.
- **Added:** The work screen exports `saveCsv`: it downloads rows as a file that is safe to open in a spreadsheet. (Work screen)
- **Changed:** `plural` groups large numbers: 1,250 bills instead of 1250 bills. (Format helpers)

```bash
npx github:RandomKid24/befui add work-screen format --force
npx github:RandomKid24/befui update
```

## 1.34.0 - 2026-12-24

A working ERP to start from

- **Added:** ERP starter: sign in, overview, bills, a bill, a new bill, stock and accounts, joined into one small working app. Add it with `befui add block:erp-starter`. (ERP starter)
- **Added:** Four screens for daily work in the calm style of the owner overview: sales, orders and stock, accounts, and people.
- **Added:** Work screen: the frame those screens share, with a title, figures that open their own rows, a main area and a side column. (Work screen)
- **Added:** Invoice entry with GST: CGST and SGST or IGST by state, a GSTIN check, discounts, round-off and the amount in words. (GST invoice entry, Amount in words)
- **Added:** Journal entry that shows what is missing until both sides agree, stock count that lists what will change, and entry lines, the keyboard-first grid under all three. (Journal entry, Stock count, Entry lines)
- **Added:** Barcode scan, with a hand scanner anywhere on the page or with the camera where the browser can read codes. (Barcode scan)
- **Added:** Print sheet: prints one part of a page on A4, A5, Letter or receipt paper, and repeats the header, the footer and the column names on each page. (Print sheet)
- **Added:** Data table columns can stay in place while the rest scrolls sideways, with `frozen`. (Data table)
- **Changed:** Warehouse floor, order trail, deal radar, revenue studio, people wall and invoice deck take your own rows, and tell your code about every change. They hold with no rows and with hundreds.
- **Changed:** Every page of this site has a real address, such as `/components/button`. Old `#/` links still work. First paint on a slow phone line is about one second sooner.
- **Fixed:** In a Next.js app set up with 1.33.0 the components had no styles, because Tailwind looked for them in the wrong folder. Run `befui update` once to repair it.
- **Fixed:** Amber, red and blue status text is easy to read in light mode. It was as low as 2.9 to 1 on badges and is now at least 4.5 to 1. `befui update` adds the three theme lines. (Badge)
- **Fixed:** Two toast areas on one page no longer show each message twice, the search field passes `aria-label` on, and the date picker icon can be seen in dark mode. (Toast, Search input)

```bash
npx github:RandomKid24/befui add block:erp-starter work-screen invoice-entry amount-words journal-entry stock-count entry-lines barcode-scan print-sheet data-table badge toast search-input --force
npx github:RandomKid24/befui update
```

## 1.33.0 - 2026-12-24

Everything builds in a new app

- **Fixed:** All components and screens build in a new Vite app. Its default settings refuse unused code, and 77 leftovers in our files stopped `npm run build`.
- **Fixed:** Toasts, the theme switch and the onboarding carousel no longer break a Next.js build, and neither do the dashboards that use them. (Toast, Theme toggle, Onboarding carousel)
- **Changed:** `befui init` finds `src/app/globals.css` in a Next.js app and writes the theme there with `--force`.
- **Changed:** Getting started is four commands, for a new Vite app, a new Next.js app, or the app you have.
- **Changed:** Pages are shorter on a phone, the HTML and Flutter lists have a search, and pictures of blocks and components are large enough to read.
- **Fixed:** Every page has its own name in the browser tab, and a missing page no longer shows the contents of the page before.

```bash
npx github:RandomKid24/befui add toast theme-toggle onboarding-carousel --force
npx github:RandomKid24/befui update
```

## 1.32.0 - 2026-12-24

A dashboard for daily work

- **Added:** Owner overview: the first screen of an ERP, without boxes. Pick a figure (sales, money received, unpaid bills, orders to send, low stock) and its chart, its rows and a plain sentence follow. A side column lists what needs a decision. It takes your own rows and calls you back for every action.

## 1.31.0 - 2026-12-23

Six floating dashboards, a new home page, and pages AI tools can read

- **Added:** Three dashboards that float: stock as a 3D warehouse floor, one order as papers joined by lines, and deals as a radar around today.
- **Added:** Three in solid colour: a sales funnel you can ask what if, leave requests on a wall of teams, and unpaid invoices standing in line by age.
- **Added:** Floating stage: panels that float over a scene and can be dragged or moved with the arrow keys. On a small screen they stack under it. (Floating stage)
- **Added:** Every component and screen has a short markdown page with its props, install line and an example. llms.txt is now a small index of those pages, and the MCP server reads them too.
- **Added:** Props tables on every React component page, read from the component's own types.
- **Changed:** New home page: screens first, with depth that follows the pointer and the scroll. It holds still if you ask your system for less motion.
- **Changed:** Simpler docs: seven links in the header instead of eleven, one search, and component pages in one scroll with no tabs inside tabs. Blocks and dashboards use the full width and open on their own page.
- **Changed:** Number stepper takes a label, so screen readers say what the number is. (Number stepper)

```bash
npx github:RandomKid24/befui add floating-stage number-stepper --force
npx github:RandomKid24/befui update
```

## 1.30.0 - 2026-12-23

Seven components, six dashboards, and everything in its place

- **Added:** Annotated figure: a drawing or photo with its parts named by labels that never overlap. Seat map: pick seats on a plan, with a finder for seats side by side. Both for React, HTML and Flutter. (Annotated figure, Seat map)
- **Added:** Editable grid: type, copy, paste and undo as in a spreadsheet, and bad values are marked, never lost. CSV import: match columns to your fields and fix wrong rows in place. Both for React, HTML and Flutter. (Editable grid, CSV import)
- **Added:** Shift roster: a week of shifts that checks rest time, leave and contract hours. Histogram range: a range filter that shows what it will hide. QR code: drawn without a library. All for React, HTML and Flutter. (Shift roster, Histogram range, QR code)
- **Added:** Six dashboards where the thing itself is the screen: a wind turbine cut open, a freight train to scale, an office tower in section, power flowing to a depot of buses, a theatre’s seats, and savings as one hundred dots. (Box office)
- **Changed:** Every dashboard can now be added with one command, like a block. Components, blocks and dashboards each have their own page, and every group of components has one too.
- **Changed:** HTML: a value that is a record, such as a roster, is now written back to the tag by itself. (Shift roster)
- **Fixed:** Soft buttons are a little lighter behind the text, so the words reach the 4.5 to 1 contrast they should. (Button)

```bash
npx github:RandomKid24/befui add annotated-figure seat-map editable-grid csv-import shift-roster histogram-range qr-code block:box-office button --force
npx github:RandomKid24/befui update
```

## 1.29.0 - 2026-12-23

Tree select, drag to move, and five new dashboards

- **Added:** Tree select: a form field that picks from a tree, such as a department, a location or a category. Pick one, or many with tick boxes where a parent ticks everything under it. With search, and the ids go out with the form. For React, HTML and Flutter. (Tree select)
- **Added:** Hierarchy: drag a row before, after or into another one to move it, or hold Alt with the arrow keys. The numbers add up again, a parent can never go inside its own child, and you can refuse a move. It can also show tick boxes. For React, HTML and Flutter. (Hierarchy)
- **Added:** Five dashboards, each with its own way of working: Reorg planner (drag teams and see what changes), Kitchen pass (paper orders on a rail), Energy day (a 24-hour clock you turn), Incident room (play an outage back) and Ward board (a hospital floor plan).

```bash
npx github:RandomKid24/befui add tree-select hierarchy --force
npx github:RandomKid24/befui update
```

## 1.28.0 - 2026-12-23

Hierarchy, and HTML and Flutter brought up to date

- **Added:** Hierarchy: any parent and child data as a vertical tree, such as departments and sub-departments, locations, categories or accounts. Lines join each child to its parent, the way to the selected item is lit up, numbers add up the tree, and it has search, row actions, full keyboard control and right-to-left. For React, HTML and Flutter. (Hierarchy)
- **Added:** HTML: 45 more components have a ready HTML example, so every component except Motion hooks (hooks only) now has one.
- **Changed:** HTML: the first download is 24 KB smaller, and a selected tree item is written back to the tag by itself, so trees need no script. (Tree view)
- **Changed:** Flutter: widgets that animate without end (spinner, loaders, skeleton, shimmer, thinking, voice wave, marquee, status dot, streaming text) no longer make the rest of the screen redraw on every frame.
- **Changed:** Home page: families are a list with their components running beside it, and a new section shows one component as React, HTML and Flutter.
- **Fixed:** Flutter: the skeleton stands still, and stops using power, when the phone asks for less motion.
- **Fixed:** HTML: the media player example plays its sound again. (Media player)

```bash
npx github:RandomKid24/befui add hierarchy tree-view media-player --force
npx github:RandomKid24/befui update
```

## 1.27.0 - 2026-12-11

Order pipeline table

- **Added:** Order pipeline table: orders in a pipeline, one row each. Customer with avatar, value with a note, a segmented stage bar with the current stage named, how many days an order has been stuck, owner, due date, and view, edit and delete buttons on hover. (Order pipeline table)

```bash
npx github:RandomKid24/befui add order-pipeline-table --force
npx github:RandomKid24/befui update
```

## 1.26.0 - 2026-12-11

Fonts page and guide

- **Added:** Fonts page in the navbar: the two families befui uses (Onest, JetBrains Mono), which one goes where, the size scale, numbers, and how to load them.
- **Changed:** Design rules now say which fonts befui uses and where: Onest for all UI text and numbers, JetBrains Mono for code, keys and paths only, how to load them, and which size scale to follow. Also in llms.txt, design.md and the MCP design rules.

## 1.25.0 - 2026-12-02

Budget bars

- **Added:** Budget bars: spent against budget, one animated bar per line. Blue while fine, amber when close, full red once over, with a plain pill, the amount spent counting up, and what is left or over under the bar. (Budget bars)

```bash
npx github:RandomKid24/befui add budget-bars --force
npx github:RandomKid24/befui update
```

## 1.24.0 - 2026-11-26

Counting numbers, title reveal and a paint grid

- **Added:** Paint grid: a weekly plan you paint by dragging, for opening hours, heating or on-call cover. Works with mouse, touch and keyboard. (Paint grid)
- **Changed:** Headline numbers count up the first time they are seen and keep their currency, units and digit grouping. Labels with two numbers, such as 6h 30m, stay still. (Stat card, KPI strip, Number ticker)
- **Changed:** Desk kit: the page title rises word by word, tiles count up, and a bar can be marked pending to show it hatched. (Desk kit)
- **Changed:** Floating shell: sections arrive one after another when you change page. (Floating shell)
- **Changed:** Line and area charts draw again when you switch to a different range. (Line chart, Area chart)
- **Added:** OTP input: a verifying state that ripples along the boxes while your server checks the code. (OTP input)
- **Changed:** Home control desk has a new Cooling plan page. (Home control desk)

```bash
npx github:RandomKid24/befui add paint-grid stat-card kpi-strip number-ticker desk-kit floating-shell line-chart area-chart otp-input block:home-desk --force
npx github:RandomKid24/befui update
```

## 1.23.1 - 2026-11-26

Safer add, and ready-made update commands

- **Fixed:** add --force no longer replaces your index.css when lib/utils.ts is missing.
- **Added:** Every release below ends with a command that copies its components into your app.

## 1.23.0 - 2026-11-26

Motion across menus, charts and lists

- **Changed:** The highlight now glides and stretches to the page you choose. (Sidebar rail, Settings sidebar, Docs sidebar, Pagination)
- **Changed:** Bars, rings and needles fill when first seen, and ranked rows slide when the order changes. (Bar list, Leaderboard, Progress, Progress ring, Gauge)
- **Changed:** Items arrive in reading order, stat cards lift on hover, stars pop, the bell rings when something new arrives, and the stepper line fills as you advance. (KPI strip, Stat card, Timeline, Rating, Notification center, Stepper)
- **Fixed:** Stepper connector lines no longer disappear in narrow spaces. (Stepper)

```bash
npx github:RandomKid24/befui add sidebar-rail sidebar-settings sidebar-docs pagination bar-list leaderboard progress progress-ring gauge kpi-strip stat-card timeline rating notification-center stepper --force
npx github:RandomKid24/befui update
```

## 1.22.0 - 2026-11-26

Better dashboards, and motion in everyday components

- **Added:** Desk kit for dashboards (page greeting, headline tiles, rounded bars, tick dial) and shared motion hooks (slide into place, drag with mouse or finger, stretching highlight). (Desk kit, Motion hooks)
- **Changed:** The kanban board and sortable list now work on touch screens. The dragged item lifts and tilts, a space opens where it will land, and the others slide aside. Escape cancels. (Kanban board, Sortable list)
- **Changed:** The highlight now stretches to the item you choose. (Tabs, Segmented control, Bottom navigation)
- **Changed:** Code digits land as you type and can turn green when accepted (new success prop). The checkbox tick draws itself. A toast stops counting down while the pointer or keyboard is on it. (OTP input, Checkbox, Toast)
- **Changed:** The floating shell has page search on Command or Ctrl K, a signed-in user and a richer backdrop. The four dashboards use the befui colours, a large greeting, headline tiles, new charts and Undo. (Floating shell, Property desk, CRM desk, Home control desk, Wellbeing desk)

```bash
npx github:RandomKid24/befui add desk-kit motion-hooks kanban sortable-list tabs segmented bottom-nav otp-input checkbox toast floating-shell block:property-desk block:crm-desk block:home-desk block:wellbeing-desk --force
npx github:RandomKid24/befui update
```

## 1.21.0 - 2026-11-26

Floating dashboards

- **Added:** Floating shell: a dashboard frame with a see-through sidebar that folds to icons, or a floating top menu. (Floating shell)
- **Added:** Four full dashboards built on it: property, sales, home control and wellbeing. (Property desk, CRM desk, Home control desk, Wellbeing desk)

```bash
npx github:RandomKid24/befui add floating-shell block:property-desk block:crm-desk block:home-desk block:wellbeing-desk --force
npx github:RandomKid24/befui update
```

## 1.20.0 - 2026-11-26

Eight dashboard pieces

- **Added:** A nav highlight that stretches between views, a challenge tracker, a review inbox, health vitals, smart home tiles and a rental return calculator. (Stretch nav, Challenge tracker, Review inbox, Health vitals, Smart home tiles, Return calculator)
- **Added:** RevealGroup brings a grid of cards in one after another in reading order. (Reveal)
- **Changed:** The theme toggle now spreads the new theme in a circle from the button, where the browser supports it. Reduced motion switches instantly. (Theme toggle)

```bash
npx github:RandomKid24/befui add stretch-nav challenge-tracker review-inbox health-vitals smart-home-tiles return-calculator reveal theme-toggle --force
npx github:RandomKid24/befui update
```

## 1.19.0 - 2026-11-26

Login pass screen

- **Added:** A sign-in screen with an entry pass that fills in from the email, so a wrong account or domain typo shows before you submit. (Login pass)

```bash
npx github:RandomKid24/befui add login-pass --force
npx github:RandomKid24/befui update
```

## 1.18.0 - 2026-11-17

Five sidebar designs

- **Added:** Five different sidebars for different apps: an icon-only rail, a rail with a page panel, a workspace sidebar with search and collapsible groups, a plain settings menu, and a docs sidebar with nested pages and tags. (Sidebar rail, Sidebar with panel, Workspace sidebar, Settings sidebar, Docs sidebar)

```bash
npx github:RandomKid24/befui add sidebar-rail sidebar-split sidebar-workspace sidebar-settings sidebar-docs --force
npx github:RandomKid24/befui update
```

## 1.17.0 - 2026-11-17

Practical audit logs

- **Added:** Two audit log designs for real work: a filterable log (search, who, action, result, time range, row details, paging, CSV export) and a per-record history panel with a field picker. (Audit log with filters, Record history)

```bash
npx github:RandomKid24/befui add audit-log-pro audit-record-history --force
npx github:RandomKid24/befui update
```

## 1.16.0 - 2026-11-17

Four more audit log designs

- **Added:** Three audit log layouts next to the table: a terminal-style one-line log, a day-grouped timeline, and a list with a detail panel for before and after values. (Audit log, terminal, Audit timeline, Audit log with detail panel)

```bash
npx github:RandomKid24/befui add audit-log-terminal audit-timeline audit-log-detail --force
npx github:RandomKid24/befui update
```

## 1.15.0 - 2026-11-17

An audit log you can scan

- **Changed:** Audit log is now a real log table: each event on one row with time (to the second), who, action, what changed (before → after), result and IP. Failed events get a red edge. Search, an action filter and an event and failed count sit on top. It takes an optional status of success or failed per entry. (Audit log)

```bash
npx github:RandomKid24/befui add audit-log --force
npx github:RandomKid24/befui update
```

## 1.14.0 - 2026-11-16

Report screens and an update progress card

- **Changed:** All eighteen reports now look like report screens in an app instead of printed pages: a toolbar with the period and a print button, a strip of headline numbers, tables that run edge to edge with total rows, and a footer. They share a new report view component. Signature lines are gone. (Report view, Sales report, Income statement, Balance sheet, Payroll summary, Expense report, Stock report, Attendance report, Timesheet report, Performance review, Project status report, Incident report, Audit report, Test report, Feedback report, Lab report, Report card, Sprint report, Inspection report)
- **Added:** Update progress: an app updater card with the target version, a large monospace percent, a status line, a segmented bar and a fetch, apply, reopen step row, with an optional Hide button. (Update progress)

```bash
npx github:RandomKid24/befui add report-view sales-report income-statement balance-sheet payroll-summary expense-report stock-report attendance-report timesheet-report performance-review project-status-report incident-report audit-report test-report feedback-report lab-report report-card sprint-report inspection-report update-progress --force
npx github:RandomKid24/befui update
```

## 1.13.0 - 2026-11-16

Four reports with a look of their own

- **Added:** Lab report: every result draws its reference range as a track with the value as a marker, and the high or low flag is worked out from the range. (Lab report)
- **Added:** Report card: a school report in a double-ruled frame with marks per term, an average and letter grade per subject, a large overall grade, attendance and signatures. (Report card)
- **Added:** Sprint report: a burndown chart with an ideal line at its centre, committed, completed and spilled points, a velocity strip, and what shipped and what slipped with the reason. (Sprint report)
- **Added:** Inspection report: square tick, cross and dash marks grouped by area, a rotated PASSED or FAILED stamp, and a list of deficiencies built from the failed checks. (Inspection report)

```bash
npx github:RandomKid24/befui add lab-report report-card sprint-report inspection-report --force
npx github:RandomKid24/befui update
```

## 1.12.0 - 2026-11-16

Fourteen report documents

- **Added:** Business reports as printable sheets, each its own file with a letterhead, period, report number, body and footer, and a clean print style: sales report, income statement, balance sheet, stock report, expense report, payroll summary and attendance report. Totals, shares and scores are worked out from the rows you pass in. (Sales report, Income statement, Balance sheet, Stock report, Expense report, Payroll summary, Attendance report)
- **Added:** Team and project reports: project status report (health, milestones, budget, risks), incident report (severity, impact, cause, timeline, follow-up actions), performance review (goals scored 1 to 5, competencies, signatures) and timesheet report (hours per project per day, billable share). (Project status report, Incident report, Performance review, Timesheet report)
- **Added:** Review reports: audit report (scope, opinion, findings by severity with recommendations), test report (pass rate, suites, failures with location) and feedback report (average rating, star distribution, NPS, themes with quotes). (Audit report, Test report, Feedback report)
- **Fixed:** Components index: cards for new components showed a broken image until their preview picture was made. All fourteen reports now have light and dark previews.

```bash
npx github:RandomKid24/befui add sales-report income-statement balance-sheet stock-report expense-report payroll-summary attendance-report project-status-report incident-report performance-review timesheet-report audit-report test-report feedback-report --force
npx github:RandomKid24/befui update
```

## 1.11.1 - 2026-11-10

Try any component on the home page, and smoother page changes

- **Changed:** Home page: the first screen is the install command with the component name left open. Type any of the components and it runs right there, with its file, line count, the library files it also adds and its npm packages. Until you type, it plays through a short tour.
- **Changed:** Home page: every section is a numbered sheet. The theme section draws the corner radius and control height as you change them, each file gets a parts list (lines, other library files, npm packages), the block frame shows its real width and scale, and the page ends on a title block counted from the registry.
- **Changed:** Docs site: the top bar marks the page you are on, and moving between pages keeps the old page on screen until the new one is ready instead of flashing a loader.
- **Fixed:** Docs site: the Recipes pages had no side margin on wide screens, and focus rings were cut off in the home page demos (for example the first box of the OTP input).

## 1.11.0 - 2026-10-26

Motion, depth and density tokens, a tidier components page

- **Added:** Motion tokens (--dur-fast, --dur-base, --dur-medium, --dur-slow, --dur-long, --dur-spring, --ease-out, --ease-spring). Components use them instead of hard-coded durations, and a test fails if a hard-coded duration or transition-all comes back.
- **Added:** Layered shadows (--elev-1 to --elev-3, with an inner highlight in dark mode), --primary-soft and --primary-ring accent steps, and a press scale token (--press, 0.97) used by buttons, toggles and switches.
- **Added:** Density: data-density="compact" or "comfortable" on any ancestor resizes buttons, inputs and selects. Flutter has BefDensityScope. (Button, Input, Select)
- **Added:** Loading: the spinner waits 150ms before it shows (React and Flutter), and SkeletonText, SkeletonAvatar and SkeletonCard match real layouts. useOptimistic flips a switch or like at once and rolls back if the save fails. (Skeleton, Spinner)
- **Changed:** Bottom sheet is now a bottom Drawer underneath: it slides out as well as in, and closing it mid-slide reverses smoothly. (Bottom sheet, Drawer)
- **Changed:** Components page: the six newest components with a Show all link, two-line cards, sticky filters, category counts and a live example on hover. The New badge now marks only the latest releases.
- **Fixed:** Muted text in light mode was 4.3:1 on secondary surfaces; it is now 5:1 or better in both modes, with a test. Redrew the PinOff, Fingerprint and Wand icons.
- **Added:** Orderlane kanban: a board in three levels with collapsible status groups, fixed-width status columns and cards you drag between them. The board scrolls sideways when you drag near its edge, won and lost cards stay put, and onMove lets you ask for an attachment before a move is saved. (Orderlane kanban, Kanban board)
- **Changed:** Fonts: Onest for text and headings, JetBrains Mono for code, replacing Inter and Bricolage Grotesque. Onest has more character than Inter and still reads clearly at small sizes. --font-sans and --font-mono in index.css and the HTML components change with it.

```bash
npx github:RandomKid24/befui add button input select skeleton spinner bottom-sheet drawer orderlane-kanban kanban --force
npx github:RandomKid24/befui update
```

## 1.10.0 - 2026-10-15

Flutter widgets for Android and iOS, a page per platform, a new hero

- **Added:** Developer inputs: key value editor (env variables, paste a .env file), shortcut recorder (press keys, get Mod+K), duration input (1h 30m to seconds) and a log viewer with level filters, search and follow. (Key value editor, Shortcut recorder, Duration input, Log viewer)
- **Added:** Markdown (safe renderer for AI answers and notes, no HTML injection) and NPS survey (0 to 10 with a follow-up that depends on the score). (Markdown, NPS survey)
- **Added:** Developer tools: cron builder (schedule in words, with the next three runs), JSON tree (collapsible, copy path), feature flag table (switch and rollout slider) and timezone picker (search any zone with the time there now). (Cron builder, JSON tree, Feature flag table, Timezone picker)
- **Added:** Token usage chart (AI tokens per day with estimated cost), org switcher (workspace dropdown for a sidebar) and year heatmap (a whole year, one square per day). (Token usage chart, Org switcher, Year heatmap)
- **Added:** Inputs: autosize textarea (grows with the text, with a counter), transfer list (move items between two lists), cascader (nested select by columns), team invite (paste a list of emails into chips) and API key manager (create, show once, revoke). (Autosize textarea, Transfer list, Cascader, Team invite, API key manager)
- **Added:** Charts and data: parallel coordinates, network graph, swimlane timeline, bar race and a webhook log with request and response bodies and resend. (Parallel coordinates, Network graph, Swimlane timeline, Bar race, Webhook log)
- **Added:** AI blocks: agent trace (a run as a timed tree of steps), citation popover, message feedback (thumbs then reasons), eval table (models side by side) and artifact panel (preview and code beside a chat). (Agent trace, Citation popover, Message feedback, Eval table, Artifact panel)
- **Added:** File tree (editor-style folders and files with arrow-key navigation), status page (banner, uptime bars and incidents) and usage meter (plan usage with overage). (File tree, Status page, Usage meter)
- **Added:** Dashboard pieces: KPI strip (headline numbers in one bordered row), cohort table (retention triangle), roadmap timeline (bars by month with progress and today) and a compact date preset select (Last 7 days). (KPI strip, Cohort table, Roadmap timeline, Date preset select)
- **Added:** Filter builder (field, operator, value rows with a matchesFilters helper), signature field (draw or type), coachmark (one-time hint on an element), resizable panels (three-panel layout) and pricing comparison (feature grid). (Filter builder, Signature field, Coachmark, Resizable panels, Pricing comparison)
- **Changed:** Toast: toast.progress() shows a bar for an upload or export you update as it goes. Banner: persistKey keeps it dismissed across visits. Multi combobox: onCreate adds a Create row for new options. Funnel chart: dropoff shows what was lost between stages. Combo chart: stacked piles the bars. (Toast, Banner, Combobox, Funnel chart, Combo chart)
- **Added:** Charts and data: sparkline table (a trend line and change chip on every row), heat calendar (a month tinted by day), ring chart (concentric goal rings), range gauge (speedometer in coloured bands), resizable table and chart skeletons (bar, line, pie, table). (Sparkline table, Heat calendar, Ring chart, Range gauge, Resizable table, Chart skeleton)
- **Added:** Forms and actions: popconfirm (a small are-you-sure bubble), split button, form wizard (steps with validation), range slider (two handles), gradient picker and autocomplete (fixed list or async search). (Popconfirm, Split button, Form wizard, Range slider, Gradient picker, Autocomplete)
- **Added:** Image gallery (masonry grid with hover zoom) and media player (video or audio with themed controls). (Image gallery, Media player)
- **Changed:** Toast: an optional action button, like Undo (toast.success(title, description, { action: { label, onClick } })). (Toast)
- **Added:** Outcome bar: one thick rounded bar split green and red in proportion (won vs lost) with a pale piece for open items, a big conversion number and the counts under each part. Tiny values stay a real chunk. (Outcome bar)
- **Added:** Pace chart: burn-up for a monthly target. The running total, the straight line you should be on, a dashed projection to month end, the target line and an ahead or behind pace chip. (Pace chart)
- **Added:** Drawer: a panel that slides in from the bottom, top, left or right and follows your finger. Drag the grip toward the edge to dismiss it; a bottom drawer can rest half open (snap points) and be pulled to full height. (Drawer)
- **Added:** Combo chart: bars, smooth lines and smooth areas on one chart, with an optional second scale on the right. Bars grow and lines draw in on scroll; hover a month for every value. (Combo chart)
- **Added:** World map: countries on a flat map or a draggable, self-turning globe, with a 3D bar or a pin (marker prop) standing on every country in your data (tall and dark means bigger). Zoom with the buttons, Ctrl/Cmd + scroll or a double click, drag to pan or turn it, a clickable country list under the map highlights a country and flies the map or globe to it (click it again to clear), hover shows the number, click calls onSelect. No map library, about 57 KB of country shapes in the file. (World map)
- **Added:** India map: India by state and union territory (36, official boundaries) with the same 3D bars or pins, zoom and pan, and a clickable state list as the world map, and a groups prop to merge states into your own named regions (for example { M1: ['Maharashtra', 'Goa'] }) that tint, outline, click and show one marker as one. About 32 KB of shapes in the file, no map library. (India map)
- **Added:** Recipes: six whole features built up step by step (sign-in form, settings page, overview dashboard, AI assistant, leave request, checkout). Scroll a recipe and a sticky live preview and the code grow with it, the lines each step adds are highlighted, every step is a real copy-paste file, and each recipe has an install command and a Copy for AI prompt.
- **Added:** AI components, a new group of twelve: AI chat (a whole chat: follows the newest message with a Latest button, starter prompts, thinking row, pinned prompt box), streaming text (words fade up out of a soft blur with a caret), prompt input, AI message, thinking, tool call, sources (citation chips and source cards), prompt suggestions, token meter, model picker, voice wave (audio level bars) and attachment (file chip with upload progress). All twelve also have an HTML tag. (AI chat, Streaming text, Prompt input, AI message, Thinking, Tool call, Sources, Prompt suggestions, Token meter, Model picker, Voice wave, Attachment)
- **Added:** Flutter: 121 widgets for Android and iOS apps, one Dart file per widget, copy-paste like the React ones. Buttons, inputs, cards, dialogs, sheets, toasts, tabs, bottom nav, calendar, date and time pickers, chat, kanban, charts and more, with the same colours, radii, ten palettes and dark mode as the web components. Most of the AI components are Flutter widgets too (chat, streaming text, prompt input, message, thinking, tool call, sources, suggestions, token meter, model picker, voice wave, attachment).
- **Added:** CLI and MCP: befui add, init and list take --flutter (files go to lib/befui, relative imports, no dependencies). get_component accepts format: "flutter", get_flutter_rules returns the rules, and llms-flutter.txt lists every widget with an example.
- **Added:** Docs: every component has a React, an HTML and (where it exists) a Flutter tab, each on its own page with its own sidebar. Flutter pages show a working preview, a phone view, the example, the source and a properties table.
- **Changed:** Docs: the home page hero is now a sheet of real, usable components that fills in once. Docs pages load on demand, which makes the first load about 22% smaller (gzipped), and the Flutter previews are WebP at a quarter of the size.
- **Fixed:** Settings layout: sections stack by the width of the panel, not the window, so the title and fields no longer get squeezed in a narrow preview. (Settings layout)
- **Fixed:** HTML: the virtual list demo no longer ships 100,000 rows as a 5 MB file; it builds them in the page. (Virtual list)
- **Changed:** Docs site speed: the components and blocks pages no longer build every card and preview up front (the blocks page went from about 4,800 elements to about 900), the sidebar builds a group's links only when it is opened, and the scroll bar reads layout at most once per frame.
- **Added:** DESIGN.md (the design rules: colour, type, shape, motion, how to add a component) and COMPONENTS.md (every component and block, with whether it has an HTML tag and a Flutter widget). COMPONENTS.md is generated by npm run registry:build.
- **Changed:** Docs site: component pages open faster (collapsed code blocks only highlight the lines you can see) and typing in the filter, the sidebar search and the playground no longer waits for the page to re-render. Sections of a page and each demo now rise in smoothly as they load.

```bash
npx github:RandomKid24/befui add kv-editor shortcut-recorder duration-input log-viewer markdown nps-survey cron-builder json-tree feature-flag-table timezone-picker token-usage-chart org-switcher year-heatmap autosize-textarea transfer-list cascader team-invite api-key-manager parallel-coordinates network-graph swimlane-timeline bar-race webhook-log agent-trace citation-popover message-feedback eval-table artifact-panel file-tree status-page usage-meter kpi-strip cohort-table roadmap-timeline date-preset-select filter-builder signature-field coachmark resizable-panels pricing-comparison toast banner combobox funnel-chart combo-chart sparkline-table heat-calendar ring-chart range-gauge resizable-table chart-skeleton popconfirm split-button form-wizard range-slider gradient-picker autocomplete image-gallery media-player outcome-bar pace-chart drawer world-map india-map ai-chat streaming-text prompt-input ai-message thinking tool-call sources prompt-suggestions token-meter model-picker voice-wave attachment settings-layout virtual-list --force
npx github:RandomKid24/befui update
```

## 1.9.1 - 2026-10-14

Next.js fixes for four dashboards, safer remove, readable amber and orange

- **Fixed:** Next.js: blocks that pass a function to a chart (finance, analytics, ecommerce and sales dashboards) now start with 'use client'. The check now flags any component that passes a function as a prop. (Analytics dashboard)
- **Fixed:** befui remove now looks at every source file under your folder (pages, libs, blocks), not just components, handles relative imports, and lets you remove two components that use each other in one command.
- **Fixed:** Themes: amber and orange use a deeper primary so links and active states are readable on white (4.5:1), and the test now checks primary text on the page background for every theme.
- **Fixed:** Chat app and calendar app no longer fail on plain http, where crypto.randomUUID does not exist. (Chat app, Calendar app)

```bash
npx github:RandomKid24/befui add block:analytics-dashboard block:chat-app block:calendar-app --force
npx github:RandomKid24/befui update
```

## 1.9.0 - 2026-10-14

Ten new page blocks and befui diff and remove

- **Added:** Account and system pages: OTP verify (six-digit code with a resend countdown), onboarding wizard (four steps with validation), notifications page (All and Unread tabs) and a server error page (500 with a retry and an incident timeline). (OTP verify, Onboarding wizard, Notifications page, Server error page)
- **Added:** Marketing and finance pages: a team page, a contact page (form with validation beside an FAQ) and a finance dashboard (balances, cash flow, spending by category, transactions). (Team page, Contact page)
- **Added:** App pages: a kanban board page (search, priority filter, task dialog, Alt and arrow keys to move cards), a chat app and a calendar app (add events in a dialog). (Kanban board page, Chat app, Calendar app)
- **Added:** CLI: befui diff <name> shows how your copy of a component differs from the latest, and befui remove <name> deletes a component's files. Remove refuses while other files import it, unless you pass --force.
- **Fixed:** Blocks are now checked for accessibility in the test suite. That found and fixed unnamed progress bars in billing, campaign performance, leave approvals and project overview, and an empty table header in employee directory. (Billing page, Leave approvals, Project overview, Employee directory)

```bash
npx github:RandomKid24/befui add block:otp-verify block:onboarding-wizard block:notifications-page block:server-error-page block:team-page block:contact-page block:kanban-board-page block:chat-app block:calendar-app block:billing-page block:leave-approvals block:project-overview block:employee-directory --force
npx github:RandomKid24/befui update
```

## 1.8.0 - 2026-10-13

Next.js support, 108 more icons, brand logos and ten themes

- **Changed:** Next.js: components that use state, Radix or browser APIs now start with 'use client', so they work in the App Router with nothing to configure. Purely presentational ones (cards, badges, tables, icons) stay server components, and a build check stops a new component shipping without the directive.
- **Added:** Icons: 108 new ones, 389 in total. Arrows and corners, panel and layout controls, text-editor tools, file types, developer icons, drag handles and calendar variants, plus health, finance, chart, weather and transport sets.
- **Added:** Brand icons: 30 logos (Google, GitHub, Apple, X, Stripe, Visa and more) as single-colour SVGs that follow the text colour, with official colours in brandColors. Check each provider's rules before using one in an official sign-in button. (Brand icons)
- **Added:** Themes: ten ready palettes (blue, indigo, violet, rose, red, emerald, teal, amber, orange, slate) for light and dark, all passing WCAG AA, on a new Themes page that recolours the docs live. befui init --theme rose writes one into your index.css.
- **Changed:** Sign in and sign up now offer Continue with Google and GitHub buttons above an or divider. (Sign in, Sign up)
- **Fixed:** Default dark theme: primary button text is now near-black instead of white, raising its contrast from 3.7 to 5.3 (WCAG AA). To keep the old look, set --primary-foreground back to #ffffff in .dark.

```bash
npx github:RandomKid24/befui add brand-icons block:sign-in block:sign-up --force
npx github:RandomKid24/befui update
```

## 1.7.2 - 2026-10-13

Tour keyboard and spotlight fixes, input group disabled styling

- **Fixed:** Tour: arrow keys no longer fire with Alt, Ctrl, Cmd or Shift held, or while focus is in another widget on the page, and they swap in right-to-left pages. The spotlight no longer trails the target while the page scrolls, and never dims the whole page before it is positioned. (Tour)
- **Fixed:** Input group: a disabled button inside an addon no longer dims the whole field; only a disabled input does. (Input group)
- **Changed:** Hover card: the docs now say what to keep out of it (links, buttons, anything essential), because the card cannot be reached with the keyboard. (Hover card)

```bash
npx github:RandomKid24/befui add tour input-group hover-card --force
npx github:RandomKid24/befui update
```

## 1.7.1 - 2026-10-13

Accessibility fixes: all 18 examples that failed the automated check now pass

- **Fixed:** Field: the label is now tied to its control automatically, so clicking the label focuses the input and screen readers announce it. Before, you had to set htmlFor and id yourself. (Label and Field)
- **Fixed:** Structure: the calendar is a real grid of rows and cells (same look, same keys), the file manager is a named listbox of options, the mention input is a text box that points at the active suggestion (a textarea cannot be a combobox), and accordion panels are named after their heading. (Calendar, File manager, Mention input, Accordion)
- **Fixed:** Names: progress bar and progress ring take an aria-label, the tag input keeps a name once tags replace its placeholder, the onboarding checklist names its bar, version log groups include the release number, the day agenda now-line has a role, and the typewriter and text reveal read their full text to screen readers. (Progress, Progress ring, Tag input, Onboarding checklist, Version log, Day agenda, Typewriter, Reveal)
- **Changed:** Examples: sliders, the select, the tooltip icon buttons and the table progress bars now carry labels, so they show the right way to build them. (Slider, Gauge, Select, Tooltip, Table)

```bash
npx github:RandomKid24/befui add label calendar file-manager mention-input accordion progress progress-ring tag-input onboarding-checklist version-log day-agenda typewriter reveal slider gauge select tooltip table --force
npx github:RandomKid24/befui update
```

## 1.7.0 - 2026-10-13

Seven missing basics: hover card, button and input groups, toggle group, navigation menu, menubar and tour

- **Added:** Menus and previews: hover card for a preview that opens on hover or focus, menubar for File, Edit, View style bars, and a navigation menu with mega-menu panels. (Hover card, Menubar, Navigation menu)
- **Added:** Joined controls: button group and input group (text, icons or buttons attached to a field), and a toggle group that lets several buttons stay pressed for formatting toolbars. (Button group, Input group, Toggle group)
- **Added:** Product tour: spotlight parts of the page one step at a time, with Back, Next, Skip, arrow keys, Escape and reduced-motion support. (Tour)

```bash
npx github:RandomKid24/befui add hover-card menubar navigation-menu button-group input-group toggle-group tour --force
npx github:RandomKid24/befui update
```

## 1.6.0 - 2026-10-12

34 animated charts with how-to-read guides, 13 page blocks, 16 building parts and 90 more icons

- **Added:** Chart guides: every chart page has a "New to this chart? Start here" panel that says what it shows, how to read it, when to use it and when to skip it. The same text is in llms-full.txt, so an AI can explain a chart to your users. (Charts, Line chart, Radar chart, Area chart, Treemap, Sankey chart, Box plot chart, Chord chart)
- **Added:** Everyday charts: pie, half donut, area (stacked or overlapping), stacked bar, histogram, lollipop, scatter or bubble, circle packing and word cloud. Each plays its entrance when scrolled into view. (Pie chart, Half donut chart, Area chart, Stacked bar chart, Histogram chart, Lollipop chart, Scatter chart, Circle pack chart, Word cloud)
- **Added:** Comparison charts: slope, dumbbell, bullet, butterfly, bump (rank over time), Pareto (the 80/20 view), waterfall, forecast with a confidence band and Marimekko. (Slope chart, Dumbbell chart, Bullet chart, Butterfly chart, Bump chart, Pareto chart, Waterfall chart, Forecast chart, Marimekko chart)
- **Added:** Flow and hierarchy charts: Sankey, chord, treemap, sunburst and streamgraph. Ribbons draw in, tiles spring, rings sweep. (Sankey chart, Chord chart, Treemap, Sunburst chart, Stream chart)
- **Added:** Circular charts: radial bar, radial line, rose and waffle. The radar (pentagon) chart now grows out from the center too. (Radial bar chart, Radial line chart, Rose chart, Waffle chart, Radar chart)
- **Added:** Distribution and live charts: box plot, ridgeline, matrix heatmap, punch card, Venn, candlestick, and a live streaming chart that slides as new values arrive. (Box plot chart, Ridgeline chart, Matrix heatmap, Candlestick chart, Live chart, Punch card chart, Venn chart)
- **Added:** New blocks for common pages: analytics dashboard, ecommerce dashboard, project overview, user management, profile, billing, API keys, invoice, checkout, landing page, inbox, top-nav layout and a 404 page. (Analytics dashboard, Project overview, User management, Profile page, Billing page, API keys page, Invoice page, Checkout page, Landing page, Inbox, Top-nav layout, Not found page)
- **Added:** Page building parts: theme toggle, user menu, settings layout, description list, bar list, comparison table, invoice and landing sections (hero, feature grid, stats, FAQ, CTA banner, footer). (Theme toggle, User menu, Settings layout, Description list, Bar list, Comparison table, Invoice, Landing sections)
- **Added:** More building blocks: uptime bar for status pages, leaderboard with rank badges, rating breakdown for reviews, and a credit card preview that flips in 3D. (Uptime bar, Leaderboard, Rating breakdown, Credit card)
- **Added:** More everyday parts: week strip for picking a day, order tracker for delivery progress, diff viewer for before and after text, and a day agenda time grid with overlapping events. (Week strip, Order tracker, Diff viewer, Day agenda)
- **Added:** About 90 new icons: arrows, finance, files, devices, status, layout, people and editor tools.
- **Changed:** Chart entrances: sparkline, bar chart, donut and line chart now wipe, grow or sweep in when scrolled into view, and skip it for reduced motion. (Charts, Line chart)
- **Changed:** AI docs: llms.txt now has a page-recipe section (which blocks and parts to combine for a dashboard, settings page, landing page and more) and a block index grouped by purpose.
- **Fixed:** Stat card: the delta line no longer wraps word by word and the sparkline no longer spills out of a narrow card; it drops below the number instead. Donut chart: the legend wraps under the ring in narrow cards. (Stat card, Charts)

```bash
npx github:RandomKid24/befui add charts line-chart radar-chart area-chart treemap sankey-chart box-plot-chart chord-chart pie-chart half-donut-chart stacked-bar-chart histogram-chart lollipop-chart scatter-chart circle-pack-chart word-cloud slope-chart dumbbell-chart bullet-chart butterfly-chart bump-chart pareto-chart waterfall-chart forecast-chart marimekko-chart sunburst-chart stream-chart radial-bar-chart radial-line-chart rose-chart waffle-chart ridgeline-chart matrix-heatmap candlestick-chart live-chart punch-card-chart venn-chart block:analytics-dashboard block:project-overview block:user-management block:profile-page block:billing-page block:api-keys-page block:invoice-page block:checkout-page block:landing-page block:inbox block:top-nav-layout block:not-found-page theme-toggle user-menu settings-layout description-list bar-list comparison-table invoice landing-sections uptime-bar leaderboard rating-breakdown credit-card week-strip order-tracker diff-viewer day-agenda stat-card --force
npx github:RandomKid24/befui update
```

## 1.5.0 - 2026-10-09

Pivot and tree tables, week view, uploads with progress and auth blocks

- **Added:** Pivot table: cross-tab of your rows with sum, count, average, min or max, totals and heat shading. (Pivot table)
- **Added:** Tree table: rows with child rows, opened by click or arrow keys. (Tree table)
- **Added:** File uploader: several files at once with a progress bar each, cancel, retry and a concurrency limit. (File uploader)
- **Added:** Onboarding carousel: swipeable mobile intro with dots, Skip and a final Get started button. (Onboarding carousel)
- **Added:** Auth blocks: sign up with a password strength meter, and a four-step reset password flow. (Sign up, Reset password)
- **Added:** Week view: the event calendar now switches between month and week, and the week lists every event. (Event calendar)
- **Fixed:** Event calendar: a multi-day event now names itself once, on its first day and at the start of each week row, instead of on every day. (Event calendar)
- **Changed:** Changelog: every older release is rewritten with a bold label on each note, so it reads like the newer ones.

```bash
npx github:RandomKid24/befui add pivot-table tree-table file-uploader onboarding-carousel block:sign-up block:reset-password event-calendar --force
npx github:RandomKid24/befui update
```

## 1.4.1 - 2026-10-09

An easier-to-read changelog

- **Changed:** Version log: each release groups its notes under Added, Changed, Fixed and Removed, with a bold lead phrase on every note so a long release can be skimmed. Larger text and clearer spacing. (Version log)
- **Fixed:** Event calendar: the "+n more" label no longer reads backwards in right-to-left pages. (Event calendar)

```bash
npx github:RandomKid24/befui add version-log event-calendar --force
npx github:RandomKid24/befui update
```

## 1.4.0 - 2026-10-09

Install flow, four new components, two blocks and locale support

- **Added:** New components: phone input (country picker, E.164 output), signature pad, event calendar (month view, multi-day events) and virtual list for huge datasets. (Phone input, Signature pad, Event calendar, Virtual list)
- **Added:** New blocks: pricing page and settings page. (Pricing page, Settings page)
- **Added:** Install flow: every component page now shows the befui add command first, and has a Copy for AI button that copies the install line, an example and the full source.
- **Added:** RTL switch: every preview can be flipped right-to-left to check a component.
- **Changed:** Locale support: calendar, date picker and range picker take a locale for month and weekday names and digits. Calendar flips its arrows and arrow-key movement in right-to-left pages, and the currency input and date picker use logical start and end spacing. (Calendar, Date picker, Currency input)

```bash
npx github:RandomKid24/befui add phone-input signature-pad event-calendar virtual-list block:pricing-page block:settings-page calendar date-picker currency-input --force
npx github:RandomKid24/befui update
```

## 1.3.0 - 2026-10-08

Animated changelog and a version log component

- **Added:** Version log: an animated version history component. The rail draws and dots pop as releases scroll in, entries slide in one by one, releases fold open, with a version jump strip and a kind filter. The changelog page uses it. (Version log)
- **Added:** Changelog page: a page on the docs site where you can click any component name to open it. Click any component name to open it.
- **Added:** Icons: 95 new ones (189 in total), covering devices and media, commerce, charts, text formatting, files, map and travel, status, playback and more. Find them on the Icons page.

```bash
npx github:RandomKid24/befui add version-log --force
npx github:RandomKid24/befui update
```

## 1.1.0 - 2026-10-08

Sixty new components, blocks and a smarter CLI

- **Added:** Page furniture: changelog, testimonial card, comment thread, code block, status dot, table of contents. (Changelog, Testimonial card, Comment thread, Code block, Status dot, Table of contents)
- **Added:** Search and input helpers: search bar with live results, currency input, inline edit, filter bar, notification center, cookie consent. (Search bar, Currency input, Inline edit, Filter bar, Notification center, Cookie consent)
- **Added:** Roles and access: permission matrix with per-column toggles and locked roles. (Permission matrix)
- **Changed:** Tooltip: gets a title, keyboard shortcut, light style and arrow, plus InfoTip and TruncatedText. (Tooltip)
- **Changed:** Data table: row selection with bulk actions, a column menu, sticky header, toolbar slot, row action menus and clickable rows. Table gets a footer and caption. (Data table, Table)
- **Added:** Boards, feeds and menus: kanban, activity feed, context menu. (Kanban board, Activity feed, Context menu)
- **Added:** Loader: six animations, a bar and an overlay. (Loader)
- **Changed:** Date range picker: gets quick presets (Last 7 days, This month and more) and a day count. (Date picker)
- **Added:** Reports table block: search, filters, sorting, row actions and a details drawer. (Reports table)
- **Added:** Online shop: product card, coupon input, order summary. (Product card, Coupon input, Order summary)
- **Added:** Layout and lists: split pane, sortable list, navbar, bottom navigation, floating action button. (Split pane, Sortable list, Navbar, Bottom navigation, Floating action button)
- **Added:** People and conversation: chat, mention input, profile card, terminal, error state, image viewer. (Chat, Mention input, Profile card, Terminal, Error state, Image viewer)
- **Added:** Charts and files: line chart, radar chart, audit log, file manager. (Line chart, Radar chart, Audit log, File manager)
- **Added:** Mobile and uploads: swipe actions, pull to refresh, bottom sheet, date and time picker, image upload. (Swipe actions, Pull to refresh, Bottom sheet, Date and time picker, Image upload)
- **Changed:** Avatar: gets presence dots, square shape, an extra-large size, hover names on groups and UserInfo. (Avatar)
- **Added:** Avatar upload: pick a photo and see it instantly. (Avatar upload)
- **Added:** Forms and settings: schema form (multi-step wizard), rich text editor, notification preferences, saved views. (Schema form, Rich text editor, Notification preferences, Saved views)
- **Added:** Planning and flow: funnel chart, gantt chart, org chart, approval flow, onboarding checklist, tag manager. (Funnel chart, Gantt chart, Org chart, Approval flow, Onboarding checklist, Tag manager)
- **Added:** Shortcuts dialog: press ? to open it. Also number formatting helpers. (Shortcuts dialog, Format helpers)
- **Added:** Sales dashboard block: KPI cards, revenue line chart, funnel and top deals.
- **Added:** CLI: the update command adds missing animations to your index.css; befui add warns when one is missing. befui mcp runs an MCP server for AI tools.
- **Changed:** Icons everywhere: every component now uses the built-in icon set. lucide-react is no longer installed by init.
- **Changed:** Docs site: loads demos on demand (main bundle 1.4 MB down to 0.58 MB), and llms.txt is grouped by category with rules and a task map.

```bash
npx github:RandomKid24/befui add changelog testimonial-card comment-thread code-block status-dot table-of-contents search-bar currency-input inline-edit filter-bar notification-center cookie-consent permission-matrix tooltip data-table table kanban activity-feed context-menu loader date-picker block:reports-table product-card coupon-input order-summary split-pane sortable-list navbar bottom-nav fab chat mention-input profile-card terminal error-state image-viewer line-chart radar-chart audit-log file-manager swipe-actions pull-to-refresh bottom-sheet datetime-picker image-upload avatar avatar-upload schema-form rich-text-editor notification-preferences saved-views funnel-chart gantt org-chart approval-flow onboarding-checklist tag-manager shortcuts-dialog format --force
npx github:RandomKid24/befui update
```

## 1.0.1 - 2026-10-07

Time components and AI-friendly docs

- **Added:** Time: time picker, analog clock, world clock, stopwatch, timer, countdown and relative time. (Time picker, Analog clock, World clock, Stopwatch, Timer, Countdown, Relative time)
- **Added:** Data and display: heatmap and pricing card. (Heatmap, Pricing card)
- **Added:** AI tooling: llms.txt and llms-full.txt, AGENTS.md rules written by init, a Use with AI page, and befui add all.

```bash
npx github:RandomKid24/befui add time-picker analog-clock world-clock stopwatch timer countdown relative-time heatmap pricing-card --force
npx github:RandomKid24/befui update
```

## 1.0.0 - 2026-10-06

First release

- **Added:** Inputs and forms: button, input, label and field, checkbox, switch, select, combobox, calendar, date picker, segmented, slider, radio group, rating, OTP input, tag input, number stepper, chip, color picker. (Button, Input, Label and Field, Checkbox, Switch, Select, Combobox, Calendar, Segmented control, Slider, Radio group, Rating, OTP input, Tag input, Number stepper, Chip, Color picker)
- **Added:** Display and motion: accordion, spotlight card, border beam, marquee, carousel, compare, tilt card, shimmer text, typewriter, confetti, dock, collapsible, tree view. (Accordion, Spotlight card, Border beam, Marquee, Carousel, Image compare, Tilt card, Shimmer text, Typewriter, Confetti, Dock, Collapsible, Tree view)
- **Added:** Data and layout: data table, gauge, progress ring, number ticker, stat card, charts, sidebar, app shell. (Data table, Gauge, Progress ring, Number ticker, Stat card, Charts, Sidebar, App shell)
- **Added:** Feedback and overlays: banner, alert, toast, skeleton, dialog and sheet, alert dialog, dropdown menu, popover, tooltip, command palette. (Banner, Alert, Toast, Skeleton, Dialog and Sheet, Alert dialog, Dropdown menu, Popover, Tooltip, Command palette)
- **Added:** Foundations: a built-in icon set, Storybook, the befui CLI (init, add, list), and HRMS and marketing blocks. (Admin shell, Employee directory, Leave approvals, Sign in)

```bash
npx github:RandomKid24/befui add button input label checkbox switch select combobox calendar segmented slider radio-group rating otp-input tag-input number-stepper chip color-picker accordion spotlight-card border-beam marquee carousel compare tilt-card shimmer-text typewriter confetti dock collapsible tree-view data-table gauge progress-ring number-ticker stat-card charts sidebar app-shell banner alert toast skeleton dialog alert-dialog dropdown-menu popover tooltip command block:admin-shell block:employee-directory block:leave-approvals block:sign-in --force
npx github:RandomKid24/befui update
```
