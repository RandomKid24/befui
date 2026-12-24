# befui 1.30: brief, research and decisions

Run with `adys-design-skill`, mode U (UI components and app UI), autopilot. Date: 2026-12-23.

## 0. Brief
- **Who:** React developers (and HTML or Flutter teams) who need a finished screen today and will edit the source.
- **Why now:** 317 components sat in one flat folder and one flat list. The Data category alone held 95 things, charts and audit logs side by side. Dashboards were split between two pages.
- **One action:** find the right part in seconds, copy it, own it.
- **Motion dial:** 3 of 10. Motion only shows a state change. No loader.
- **Fixed:** `DESIGN.md` is the brand (tokens, own icon set, one blue, Onest). Install commands and published files must not change.

## 1. References, rated from what was opened
Scores are /40 (eight criteria, 0 to 5 each). Only desktop screens at 1440px were rated. Confidence is low where only a still picture could be seen.

| Reference | Type | Score | Confidence | Borrow | Avoid |
|---|---|---|---|---|---|
| shadcn blocks and charts | peer | 32 | high | Tabs by kind; the install command sits on the block | One dashboard for every industry |
| ReUI components | peer | 31 | high | Category rail with a count and a filter; one page per group | 1,265 variants with half-empty tiles |
| coss ui (Origin) | peer | 32 | high | Quiet tile, name, one-line purpose | Skeleton art in place of the real part |
| Vercel Geist | peer | 33 | high | Foundations, brands and components kept apart | |
| Linear home | peer | 35 | high | Real product UI as the picture; captions of two short sentences | Very low contrast in dark art |
| Attio home | peer | 33 | medium | A list on the left drives one large panel | Cookie box over the demo |
| Square UI (Skyport, Cellar, Atelier, Inventory, Contacts) | peer | 26 | high | A subject per screen: flights, wine, tapes | The same frame five times: sidebar, four number tiles, cards |
| Dribbble: Windpo turbine (Musemind) | showpiece | 30 | low, still | **The machine is the interface.** Thin callout lines name parts; the faulty part is the only red thing | Text far too small; decorative gauges |
| Dribbble: SBB truck and rail loader (RonDesignLab) | showpiece | 31 | low, still | A wagon drawn to scale with its containers; the train along the bottom is the navigation | Tilted mock-up hides the screen |
| Dribbble: Dragon Capital (Musemind and others) | showpiece | 29 | low, still | One huge number, and dots that show shares | A gradient carries the whole look |
| Dribbble: Phoenix energy flow (HALO LAB) | showpiece | 27 | low, still | Ribbons whose thickness is the power | Glow, tech lettering |
| Dribbble: car rental filter (Shakuro) | showpiece | 28 | medium | A price filter that shows how many cars sit at each price | |
| Awwwards "dashboard" results | gallery | not rated | | Mostly Bootstrap themes and agency sites; nothing useful for app screens | |

Not opened: Behance (refused the visit). Seven Dribbble shots were rate limited, so they were judged only from the search page picture or left out.

**Picked:** ReUI and Geist for how the library is laid out; the turbine and the wagon for the screens.

## 2. Teardown: what makes the picked ones work
| Part | What it does | What we keep |
|---|---|---|
| Turbine cutaway | One object fills the screen, parts are the navigation, labels sit in columns off the object | Real parts are buttons, labels never overlap, a fault is icon + word + colour |
| Wagon elevation | Same scale for every load, so a wrong fit is visible before any number | Length and weight are drawn, the rule that is broken is written out |
| Histogram filter | You see what you will lose before you drag | Bars outside the range go quiet; the count is live |
| Category rail | Counts tell you where the depth is | Rail with counts, one address per group |

## 3. Concept
**One sentence:** the thing itself is the interface.
**Rival swap:** a template shop could not reuse these screens for another industry, because the drawing and the rule are the screen.
Directions weighed: (a) new skins on the same card grid, rejected, it is what Square UI does; (b) one mega "operations" dashboard, rejected, hard to copy from; (c) one subject, one drawing, one real rule per screen: **chosen**.

## 4. Storyboard
Each screen answers one question, has one drawing and one real rule that the code works out.

| Screen | Question | The drawing | The rule |
|---|---|---|---|
| Turbine check | Which part is failing, and when can someone climb up? | Cutaway of the nacelle with callouts | Wind must stay under the climbing limit for the whole repair; waiting costs lost power |
| Train loader | What still has to go on, and where does it fit? | The train from the side, to scale | Length, weight, power for cold boxes, dangerous goods kept apart |
| Box office | What is unsold, and what should we do about it? | The theatre's seats | Price by zone, held seats, expected sales by opening night |
| Tower section | Which floors are working, which are lit for nobody? | The building cut open | Lights, cooling and people per floor through the day |
| Bus depot | Will every bus leave charged? | Ribbons of power from the grid to each bus | One site limit shared out in 15 minute steps |
| Wealth review | How far has the plan drifted, and what fixes it? | One hundred dots, one per percent | Whole units only, smallest set of trades |

New components: annotated figure, seat map, histogram range, editable grid, CSV import, shift roster, QR code. Each in React, HTML and Flutter.

## 5. Result (version 1.30.0)
Built: all six screens and all seven components from the storyboard. Components are in React, HTML and Flutter; dashboards are React.

Evidence, 23 December 2026:
- 608 web tests and 292 Flutter tests pass. Each dashboard has a test for its rule, and axe finds nothing.
- Contrast and target size measured in a real browser, light and dark, 1440 wide: no failures. The first run found 22; the soft button was one of them (4.48 to 1), fixed at its source.
- Frames read at 1440 in light and dark, and at 390 in light.
- QR codes: 43 from the web encoder (four levels, up to 480 bytes, Hindi text) and one from Flutter read back with the scanner built into macOS.
- The seven HTML demos were used in a browser, not only loaded.
- `befui add block:box-office block:turbine-check` works in an empty project.

What looking and testing caught: a sold seat shown as chosen in two demos, "0 left out" after an import that skipped rows, a label line running through another part, cut-off box numbers.

Decisions: the seat and asset colours come from the colour-blindness validator, with a label or bar beside every colour. The home page now opens its screens with the new ones.

Gaps: Dribbble shots were judged from thumbnails only and Behance refused. Dark at phone width was not read. Not tested with a screen reader or on a real phone. In Flutter, the annotated figure has pins and a list but no side labels, the grid has no range selection, the roster is tap only, and CSV import needs your own file picker.

---

# Round of 23 December 2026, version 1.31.0

**Asked for:** unusual layouts (floating, layered) on real ERP and CRM screens, a better home page with parallax, less confusing docs pages after looking at how others do it, better files for AI tools, no "own it" wording.

## What was looked at
- Dribbble: 84 ERP, CRM, HR, stock and floating-panel shots, then 37 from the plain "dashboard" search. Most are a sidebar, four number tiles and a chart. Worth learning from: panels floating over a map, a warehouse drawn in 3D, a dark panel overlapping a light screen, solid colour tiles with hatching and very large numbers, cards standing in depth.
- Docs sites opened and compared page by page: shadcn, HeroUI, Base UI, Mantine. They list 4 to 8 header links, show a component as one scroll with its code directly under the preview, give blocks the full width, and offer each page as plain text for AI tools.
- Ours had 11 header links repeated in the sidebar, up to three search boxes, and tabs inside tabs.

## Decisions
| Decision | Why |
|---|---|
| Seven header links; the rest sits under Docs | Nothing is listed twice, so a link means one thing |
| One search (Ctrl K), one filter on the list page | Three search boxes did three different things |
| A component page is one scroll: see, install, variants, props, source | Tabs hid the variants and the code from people who did not click |
| Props tables come from the types in the source | Written by hand they would drift |
| Blocks and dashboards use the full width, and open on their own page | Floating layouts need room, and a frame in a frame is hard to judge |
| Lists of screens show pictures, not live screens | 65 live screens on one page were slow |
| The home page leads with screens: "Start from a finished screen" | The screens are what others do not have; the parts follow from them |
| Depth from the pointer and CSS scroll timelines only | No script runs while scrolling, and no loop draws attention for nothing |
| The hero holds still while a piece is being used | A moving target is annoying to click |
| llms.txt is an index of small pages | Reading one 467 KB file first cost an agent most of its memory |

## Result
- Six dashboards, each with a tested rule: warehouse floor, order trail, deal radar (panels floating over a scene), and revenue studio, people wall, invoice deck (solid colour, very large numbers, overlapping panels). New component: floating stage.
- 637 web tests pass. Contrast measured on the six screens in light and dark at 1440 and 390: no failures, though text over drawings could not all be judged by the tool. Axe on 13 site pages in light and dark: one thing left, white on the red button in dark (3.67 to 1), known from before.
- Home page scrolled twice from top to bottom with the graphics card on: no frame over 30 ms.
- The font no longer holds up the first paint.
- llms.txt went from 90 KB to 57 KB and links to one page per component, usually 2 to 4 KB, with props read from the source. 319 of 326 components have props listed; the other seven take none of their own.

**Gaps:** floating stage has no Flutter version. Scroll depth needs a browser with scroll timelines; others get the finished positions. Not tested on a real phone or with a screen reader. Installing the AI skill from GitHub is untested, only from a local folder.

## Round of 24 December 2026, version 1.32.0
- **Asked:** would people use these dashboards? Then: one people do use, with good design, not boxy.
- **Answer:** not all day. Full-screen colour tires, one huge number takes the room of twenty rows, and filters, search, export and drill-down were missing. Bold drafts for sales, finance, people and CRM were stopped and kept in a git stash, together with the unfinished work that feeds warehouse floor, order trail and deal radar from real rows.
- **Decision:** owner overview. One sheet without cards; groups are made by space, alignment and hairlines. A figure is a tab: it drives the sentence, the chart and the table, so every number leads to its rows. The side column holds only what needs a decision.
- **Chart:** running total against the period before and the target, with single days as a strip under it. Day-against-day marks were tried and dropped: weekdays do not line up, so they were noise.
- **Checked:** 8 tests for the rules and actions; empty books, 6,000 bills and 1 January opened in a browser; axe in light, dark and at 390.

## Round of 24 December 2026, version 1.33.0
- **Asked:** what can we add, and fix our pages.
- **Found by following our own guide in a new app:** `npm run build` failed. Vite's template refuses unused code and our files had 77 leftovers. In Next.js, toasts, the theme switch and the onboarding carousel broke the build, and with them any dashboard that uses them.
- **Fixed for good:** the same strict options are on in our own `tsconfig.json`, and a test draws every example, block and dashboard without a browser window.
- **Pages:** Getting started is a few commands for Vite, Next.js or an existing app. HTML and Flutter pages start with how to begin and have a searchable list. Component lists open as rows on a phone. Every picture was retaken: small demos fill their frame, tall ones show their top. A test fails when a picture is missing.
- **Learned:** with reduced motion on, our CSS gives every property a tiny transition, so a size read right after setting it is still the old one. Measure a moment later.
- **Checked:** new Vite app with all components and screens, new Next.js app with a few of them; axe on six pages in light, dark and at 390.

## Round of 24 December 2026, version 1.34.0
- **Asked:** all five things on the list, a faster site, and only the newest Vercel deployment kept.
- **Screens:** sales, orders and stock, accounts, people, on one shared frame (work screen), so they read as one product.
- **Starter:** one state for the whole small app. A payment changes the bill, the overview and the accounts at once. It uses hash addresses, so it runs in any router.
- **ERP parts:** one keyboard-first grid (entry lines) carries the bill, the journal and the stock count. The GSTIN check covers the form and the check digit, not whether the number is registered.
- **Floating dashboards:** rows, dates and names come from props. Large data showed five faults the demo rows had hidden: numbers that collide, names that push dates out, a note under a headline.
- **Site:** prerendered pages with real addresses. On a slow line with a slow processor the home page shows its largest part after 1.3 s instead of 3.2 s, and a dashboard page no longer jumps while it loads.
- **Learned:** a build that passes proves nothing about looks. Next.js apps built well and had no component styles since 1.33.0. Open the page.
- **Gaps:** camera scanning was not tried on a real device; the new parts have no Flutter version; a print copy leaves out typed field values and canvas drawings.

## Round of 24 December 2026, version 1.35.0
- **Asked:** a practical dashboard, with unique touches.
- **Decision:** store day, outside the shared frame, so it does not look like the five daily screens. One idea holds it together: the whole page has one clock. The curve, the shops, the people and the shelves share the same stretch of the day, and one line runs through all of them.
- **Touches that do work:** the shop name in the headline is the filter; the line can be dragged back; the end of a shift can be pulled and the short hours clear; a shelf that runs empty names the shop that can spare some; the day ends on a till receipt that prints on 80 mm paper.
- **Rules:** expected sales are the usual day times today's pace, with a tenth of a usual day mixed in so the first bills do not decide. Nobody is asked to work over ten hours. The past can be read, not changed.
- **Checked:** 14 tests, with nothing and with sixty shops; axe in light, dark and at 390; no frame over 34 ms while dragging.
- **Gaps:** opening hours are the same for all shops, and there is no Flutter version.

## Round of 24 December 2026, version 1.36.0
- **Asked:** something like the Shopeers analytics shot on Dribbble.
- **Taken from it:** the calm app frame, soft round cards, small well-drawn charts, and above all the "Add widget" idea. **Not taken:** the name, figures, copy, promotional card and product photos. Our older analytics dashboard had copied the name and some figures; it is replaced, not joined by a second one.
- **Decision:** the drag and drop in the shot became a real component, the widget board, so any app can let people arrange their own screen. The promotional card became the month's goal with what is needed each day; the orb became a field that answers from the data.
- **Rules:** every figure comes from one list of orders. Weekdays are averages. Long periods show an average day per week, so a short first week is no dip. There is no comparison when the orders do not go back far enough. A customer is quiet only against their own habit.
- **Colours:** three kinds of customer use blue, teal and orange, checked for colour blindness in light and dark, and each is labelled.
- **Checked:** 12 tests, with no data, a broken saved layout and over ten thousand orders; axe in light, dark, at 390, while editing and with a customer open; dragging at 60 frames a second on a four times slower processor.
- **Gaps:** below twelve columns only the height of a card can be pulled; there is no Flutter version; without `onAsk` the answers are simple rules, not an assistant.

## Round of 24 December 2026, version 1.37.0
- **Asked:** better dashboard layouts, where the sidebar, the top bar and the main screen each have a design of their own.
- **Looked at:** Dribbble collections of sidebars and navigation. Seen most: a sidebar beside a white page, light or dark, with cards. So the frames had to differ in how the menu and the page meet, not in colour.
- **Decision:** three frames, one idea each. Cutout: the menu item is part of the page. Tabs: the records people open are the navigation, and two stand side by side. Horizon: the main figure is the top of the page, and moves into the bar.
- **Each frame has a real screen:** a seller's day, an office desk, the bank balance ahead. In the last two the frame does work: the item beside the order that waits for it, the line that answers when a payment moves.
- **Rules:** goods go to the order promised first. Money that is late is counted tomorrow. Salaries, rent and tax are never offered as payments that can wait.
- **Checked:** 13 tests, with nothing in them too; axe in light, dark and at 390; right to left; dragging tabs along and onto the page; every step with the keyboard.
- **Gaps:** two pages side by side need 50rem, narrower screens show one; there is no Flutter version; the plain admin shell and top-nav layout stay for people who use them.

## Round of 24 December 2026, version 1.38.0
- **Asked:** remove 26 dashboards by name, among them all of Daily work; kitchen pass was good; the new layouts are good.
- **Decision:** the screens are deleted, not hidden. The gallery holds 19: app layouts, operations with kitchen pass first, sales, teams, home and health.
- **Kept working:** the ERP starter used two of the removed screens. They are now its own parts in `src/blocks/erp-starter/`, travel with it, and are not listed. The components the screens were built from all stay.
- **Learned:** what stays is either a frame with its own idea or a screen that looks like the thing it is about. Screens on one shared frame, and scenes that need explaining, went.

## Round of 24 December 2026, version 1.39.0
- **Asked:** more unique designs like the new layouts, the look only.
- **Idea:** what worked was one strong shape as the frame, not a sidebar with cards. Three new shapes: a shelf of spines, a wheel cut off by the edge, a page that floods with colour.
- **Rule kept:** the shape carries information. A spine shows its number, the rim of the wheel shows how much is behind a name, a stripe of the flood is one day of sales.

## Round of 24 December 2026, version 1.40.0
- **Asked:** remove goal flood, revenue studio, people overview, task desk and team pulse.
- **Decision:** deleted, 17 dashboards stay. The flood shell stays as a component, as the parts of removed screens did before.
- **Learned:** a screen that is one giant number goes too, however unusual its frame. Order wheel and people shelf stay: the shape there holds rows people work with.
