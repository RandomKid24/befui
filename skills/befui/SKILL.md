---
name: befui
description: Build UI with befui, 334 React components and 71 whole screens on Radix and Tailwind 4 that are copied into the project. Use when adding or changing UI in a project that has befui files in src/components/ui, or when the user asks for befui, a dashboard, a form, a table, a chart or a page in a React and Tailwind project.
---

<!-- Made from scripts/agents-snippet.md by npm run registry:build. Edit that file, not this one. -->

# befui

[befui](https://github.com/RandomKid24/befui) is a set of React components built on Radix, Tailwind 4 and CSS variables. Each is one file, copied into `src/components/ui` and imported as `@/components/ui/<name>`. Edit the copied files like any other file here.

Work in this order, for any UI:
1. **Find it.** Read the index once: https://befui.vercel.app/llms.txt. It says which component fits which job and lists every component, dashboard and block with one line and a link. With the `befui` MCP server, `list_components` with a few words does the same.
2. **Read its page.** Open `https://befui.vercel.app/r/<name>.md` (screens: `block-<name>.md`), or call `get_component`. It has the props, the types, the import and a working example. Do not guess props, and do not read the full catalog (`llms-full.txt`) to find one component.
3. **Add it.** `npx github:RandomKid24/befui add <name> [name...]`, or `add_components`. This also installs npm packages and the befui files it needs. There is no `befui` package on npm, so `npx befui` fails: use the `github:` form. Look in `src/components/ui` first, it may be there already.
4. **Compose.** Before a whole page or dashboard, read https://befui.vercel.app/r/design.md (or call `get_design_rules`). Start from a finished screen when one is close.
5. **Look at the result** in light, dark and at phone width before you call it done.

Rules:
- Never retype a component from memory, and never replace one with another library's.
- Icons come from `@/components/ui/icons` (`import { SearchIcon } from '@/components/ui/icons'`; names in https://befui.vercel.app/r/icons.md). Do not add an icon package.
- Style with the theme tokens (`bg-primary`, `text-muted-foreground`, `border`). Do not hard-code colours and do not add gradients. Merge classes with `cn` from `@/lib/utils`.
- One thing on a screen is the most important: make it the largest. Status always has a word or an icon beside its colour. Design the empty state first.
- A floating or spatial layout (a map, floor plan or timeline that fills the screen, with panels over it) fits things that have a place. It does not fit rows people compare, forms or settings. Details are in design.md.
- An animated component that looks static or broken is missing its keyframes: run `npx github:RandomKid24/befui update`.
- `add <name> --force` fetches the latest version of a file and overwrites local edits to it.
- befui.vercel.app blocked? The same paths are under https://raw.githubusercontent.com/RandomKid24/befui/main/public/. CLI blocked? Write every `files[].content` of `r/<name>.json` to `src/<path>`, do the same for each name in `requires`, and `npm i` its `deps`.
- No React in the page (plain HTML, htmx, server templates)? Use the `<bef-*>` tags: https://befui.vercel.app/llms-html.txt.

New project? Run `npx github:RandomKid24/befui init` once. It adds the theme, the `cn` helper, these rules in `AGENTS.md` and the MCP server in `.mcp.json`.
