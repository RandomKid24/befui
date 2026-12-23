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
