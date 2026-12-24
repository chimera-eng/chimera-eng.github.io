# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## mtg-brackets

A static website that assigns a bracket to a Magic: The Gathering Commander decklist.

Part of the `AI` multi-project workspace. Shared skills and coding standards are
linked into `.claude/` — they are not part of this repository and must not be
edited from here. Edit them at the workspace root so every project sees the change.

## Standards

Read before writing code in an area you have not touched yet:

- `.claude/standards/code.md` — naming, module boundaries, errors, dependencies
- `.claude/standards/typescript.md` — toolchain, compiler strictness, layout
- `.claude/standards/testing.md` — what to test and how tests are structured
- `.claude/standards/git.md` — branch names, commit format, PR expectations
- `.claude/standards/documentation.md` — what gets written down, and where

These are workspace-wide rules. Anything in this file that contradicts them is a
deliberate project-specific override and says so explicitly.

## Commands

| Task | Command |
| --- | --- |
| Install dependencies | `npm ci` |
| Run | `npm run dev` |
| Test (all) | `npm test` |
| Test (single) | `npm test -- -t "<test name>"` |
| Lint | `npm run lint` |
| Format | `npm run format` |
| Build (includes type check) | `npm run build` |

## Architecture

- A static site with no backend. `src/App.tsx` runs the flow: `src/decklist.ts`
  parses the text, `src/scryfall.ts` looks cards up from the visitor's browser
  (real names and the current banned list), and `src/score.ts` applies the rules.
  Logic stays in modules that do not import React.
- Three pages, each a real HTML file so GitHub Pages can serve it: the scorer
  (`index.html`, `src/App.tsx`), the price list (`cards/index.html`,
  `src/CardsPage.tsx`) and the combos (`combos/index.html`, `src/CombosPage.tsx`).
  `src/Page.tsx` is their shared frame. A new page also needs an entry in
  `vite.config.ts`.
- `commander_point_buy.csv` is the price list, bundled at build time; edit prices
  there. `commander_point_buy.md` holds the rules; its bracket limits, multiplier
  and surcharge are constants in `src/score.ts` and must be changed in both.
- `commander_combos.csv` lists every two-card combo the scorer detects; the Combos
  page shows the same file. The user approved the list, which was drafted from
  Commander Spellbook. Overlapping pairs are each charged.
- The app is served from `/tiers/` (`base` in `vite.config.ts`). `root/` is
  copied to the top of `dist/` and redirects `/` to the app until a company
  homepage replaces it.
- UI is Astryx's prebuilt CSS and components, so no StyleX build plugin is needed.
  Look up a component with `npx @astryxdesign/cli component <Name>`.
- The font is Allo (`allo-font`, roundness fixed at 50), set in `src/styles.css` over the
  theme's Figtree. That file also warms the theme's greys and holds the page layout.
- Color means color identity: the band, glow, title, bracket letter and bracket
  meters show the commander's, the dots and cost bars each card's (`src/colors.ts`, `--mana-*` in `src/styles.css`).
- The site deliberately carries no Chimera branding, so
  `.claude/standards/branding.md` does not apply.
- The bracket system is the user's own, not Wizards' official Commander Brackets.
  The page calls brackets "tiers"; the code and rules document keep "bracket".
