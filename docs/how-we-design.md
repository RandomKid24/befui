# How we design befui

How we think before, during and after making a component or a dashboard, and what we learned on the way.
Exact values (colours, sizes, timings) are in [`DESIGN.md`](../DESIGN.md). The story of each round is in [`docs/briefs/befui.md`](briefs/befui.md).

Last updated: 1 January 2027, version 1.48.0.

## 1. Before building

Answer these first. If one has no answer, do not build yet.

1. **Who uses it, and for what?** Name the person and the job in one sentence.
2. **Do we already have it?** Search the components first. A new variant beats a new component.
3. **What is the one main thing on it?** It gets the most space. Everything else is quieter.
4. **For a dashboard: what is the shape?** Say it in one sentence, like "the menu is a wheel". If the answer is "a sidebar and cards", start over.
5. **Does it look like one we have?** Put it next to the pictures of all the others and check it against "Used too often" in section 4.
6. **Does the shape do work?** It should hold rows, records or numbers people use. If removing it loses nothing, it is decoration.

For dashboards: **make one, show it, and build more only if it is liked.**

## 2. While building

- **Colour:** theme variables only, one blue accent. Status colour always comes with a word or an icon.
- **Type:** Onest for text, JetBrains Mono for code. Nothing else.
- **Motion:** shows what changed. Stops when the user asks for less motion.
- **Words:** plain and short. A button says what it does.
- **Every state:** empty, loading, error, disabled, very long text, far too many rows.
- **Fields:** anything you can type in looks like it before you touch it. A border you can see, a grey example in the empty ones, commas in the numbers. A table you type in has a frame, a tinted header, a line between columns and its total under the column.
- **Demo:** real content, never grey blocks or "your page goes here". Pressing something in it changes something.
- **Pages of the site:** one level at a time, one control for each job, and the thing people came for first. A list shows everything it has, the newest at the top. What counts as new comes from the changelog, never from a list kept by hand. Settings that few people touch share one menu.
- **Everyone:** keyboard, screen reader, dark mode, phone, right to left.
- **Data:** comes in from outside, and every change is handed back to the app. Figures on a screen always agree with each other.
- **Code:** one file you can copy, few settings, no new package unless there is no other way.

## 3. Before it is done

- [ ] Looked at in a browser: desktop and phone, light and dark
- [ ] Tried with no data and with far too much
- [ ] Used with the keyboard only
- [ ] Accessibility check has no violations
- [ ] The rule behind it has a test
- [ ] Type check, all tests and the build pass
- [ ] Looked at without touching it: is it clear what can be typed in and pressed, and is nothing blank without a reason?
- [ ] Its demo gets the width it asks for (measured, not guessed)
- [ ] Its picture shows the right layout
- [ ] Nothing on the site or in the README names something that is gone
- [ ] Live page opened after publishing, without errors

## 4. What works and what does not

| Works | Example |
|---|---|
| A strong shape that holds real work | Order wheel, People shelf |
| A screen that looks like the thing it is about | Kitchen pass, Box office |
| A menu that belongs to the page | Sales home, Office desk |
| Soft cards of different sizes with small, well-drawn charts | Analytics dashboard |

| Does not work | What was removed |
|---|---|
| Many screens on one shared frame | the six daily work screens |
| Unusual subjects that need explaining | turbine check, train loader, tower section |
| Plain sidebar and cards | people overview, task desk, team pulse |
| A screen that is mostly one number or one bar | goal flood, revenue studio |
| Rows of fields without boxes, so a form looks like loose text | the first invoice and journal entry, redone in 1.41.0 |

**Used too often.** Counted by eye in the pictures of all 17 dashboards on 24 December 2026. A new screen uses none of these unless the job needs it:

| Habit | Dashboards |
|---|---|
| Blue as the main colour | 12 |
| Bar chart with one dark bar among pale ones | 7 |
| "Hello" or "Good morning" with a name as the title | 5 |
| A half-circle gauge made of small ticks | 4 |
| A row of four number cards, the first one filled | 4 |

Property desk, CRM desk, Home control desk and Wellbeing desk are close to being the same screen with other words.

The reasons in the table of removed screens are our reading. The screens were removed by name, mostly without a reason given. Do not bring them back.

## 5. Where we fall short

- Not tried on a real phone or with a real screen reader.
- New layouts exist in React only. Our own rule says HTML and Flutter should match.
- The dashboards look too much alike, see "Used too often" in section 4.
- We often picked the direction alone. The design skill we use asks for several directions and lets the owner choose.
- CRM desk, Project overview, Property desk and Home control desk still have the plain sidebar and cards look.

## 6. What changed here

Newest first. One line for each lesson, with the version it came from.

- **1.48.0, 1 January 2027:** Voice orb was liked and its silk version asked for. Voice ribbon shares the orb's colours and settings but not its form: it is wide where the orb is round, and the colour comes from a front and a back turning over.
- **1.47.0, 1 January 2027:** "more like this" meant better and more colourful, not the same orange line in three new outlines. Voice orb changes the material, the colour and the background at once: liquid in glass, four colour sets, no black box. When someone asks for more, change what it is made of, not only its outline.
- **1.46.0, 1 January 2027:** Voice thread was liked, and more like it were asked for. What makes it work: one living shape that bends from state to state and never swaps to another picture, and a finished job that changes the shape itself (loops gather, a braid gets woven, a circle closes). These shapes keep their own warm colour on black in both themes, because the glow needs it. That is an exception to the one blue accent, for the assistant only.
- **1.45.0, 30 December 2026:** the owner showed the What is new popup they already liked: version and date, blue headings with icons, points that start in bold. We kept that shape and fixed the spacing, the capitals and losing your place while scrolling. Ask for a picture of something they like before the second try, not after the third.
- **1.44.0, 30 December 2026:** simple and easy to understand wins. The first Update brief (1.43.0) had a to-do list, a before and after table, departments and owners, copied from how SAP and Oracle publish updates, and was rejected at once. Discord, Slack and Notion show a date, a picture and a bold name with one sentence. Start there, and add only what someone asks for.
- **1.42.0, 30 December 2026:** we looked at eight known changelogs (Linear, Vercel, Resend, Raycast, Cursor, GitHub, Stripe, Tailwind). Most share a quiet date in the margin, a large title and few badges, and several lead with a picture. Ours had a badge on every line and no picture. A badge on every line marks nothing: group under a word instead.
- **1.42.0, 30 December 2026:** the changelog was a row of version pills over folded rows, so you had to open each one to learn anything, and links to dashboards were silently missing. Now everything is open, the version stays beside what you read, pictures show what arrived, and "Newer than" answers the question people come with. A link that cannot be drawn should fail a test, not disappear.
- **After 1.41.0, 24 December 2026:** the component pages confused people. The list showed 64 of 340, the groups stood on the page twice, and the command came after a wall of code. We compared eight known libraries: name, preview, command, one plain menu. Ours now does the same.
- **1.41.0, 24 December 2026:** quiet is not empty. We took "separate with lines and space, not boxes" too far and fields stopped looking like fields. Also look at the page a component is shown on: a mistake in the preview drew about 75 demos too narrow, and nobody had measured it.
- **After 1.40.0, 24 December 2026:** a new frame is not enough when the colour, the charts and the title inside it are the same as before. Compare with all the others before building.
- **1.40.0, 24 December 2026:** a giant number is not enough, the shape has to hold work. After removing screens, check the pages and texts that showed them. Show one design before making several.
- **1.39.0, 24 December 2026:** name the shape in one sentence before building.
- **1.38.0, 24 December 2026:** fewer and better. 26 dashboards removed.
- **1.37.0, 24 December 2026:** the frame itself has to be different, not only the cards in it.

## Keeping this up to date

Update this file in the same commit when a design is liked, rejected or removed, when a rule changes, or when a gap in section 5 is closed. Add a line to section 6 and change the date at the top. Change old lines that are no longer true, do not only add new ones.
