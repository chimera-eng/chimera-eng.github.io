# mtg-brackets

A static website that assigns a bracket to a Magic: The Gathering Commander
decklist, using the point buy rules in `commander_point_buy.md` and the prices in
`commander_point_buy.csv`. Two-card combos are listed in `commander_combos.csv`.
Card names and the banned list come from Scryfall.

## Prerequisites

Node.js 22.12 or newer. Built and tested on 26.

## Install

```
npm ci
```

## Run

```
npm run dev
```

Then open `http://localhost:5173/tiers/`.

## Test

```
npm run lint
npm test
npm run build
```

## Deploy

A push to `main` publishes to `https://chimera-eng.github.io/tiers/` through
`.github/workflows/deploy.yml`. The repository's Pages source must be set to
"GitHub Actions" once, under Settings > Pages.
