# Home redesign (autopilot, "no restrictions")
Mode: P inside React (ported, not bolted on). Dial 2: library visitors want speed; motion explains, one idle object.
Goal: a developer evaluating a React library sees in 3 s what it is, sees the code they would own, and copies the install line.
Showpiece tests: product can be shown running AND as source at once (yes); site proves the claim (yes). Not a spectacle page.

## Research (all opened and scrolled at 1440, verified)
shadcn/ui, HeroUI, Mantine, Radix Themes, Magic UI, Untitled UI React.
- Peers: centred headline + two buttons + wall of cards (shadcn, Magic UI, Untitled UI); promo banners/popups (HeroUI, Mantine, Untitled UI, Magic UI).
- Radix: only split, product-first hero. Borrow: product right at first frame. Avoid: a static composition.
- Nobody shows a component beside the file it comes from. That is befui's truth (one file you own).

## Concept
"Every component is one file you own, shown as the running component beside the real file it copies from, so the visitor feels ownership and runs the install line."
Rival swap: another library cannot show this without a source file per component; befui's registry has it.

## Decisions
- Hero stage = live component | the real source, slowly scrolling when idle (signature idle object, CSS only, paused on hover, off for reduced motion).
- Drop the 314/42/121 stat banner (AI tell); counts stay in one sentence.
- Drop numbered 1-2-3 steps (AI tell); replace with what `add <component>` writes into the project, read from the registry (files it needs, npm deps).
- No new fonts, no new colours: tokens only (DESIGN.md). No invented facts: every number from the registry.

## Round 2 (user: "it's the same")
Round 1 changed the hero's insides only; layout, colour and scale were unchanged, so it read as the same page. Round 2 changes the composition:
- Ink band hero (fixed dark in both themes), headline at 9.5rem, pitch + CTAs + install in the right column, full-width stage hanging over the band's lower edge.
- Closing section mirrors it as an ink band (`.ink` re-points tokens locally, so components inside follow).

## Round 3 (full overhaul)
Page rhythm ink / light / light / ink / light / light / ink. One title scale (clamp 2.75-6rem, -0.045em) for every section.
- Families: type-scale accordion index (one open at a time) replaces the master/detail column.
- Screens: ink band, tab row over one full-width live frame (design width 1360).
- Lands, theme, FAQ: same title scale; FAQ column widened so "Questions" does not hyphenate.
