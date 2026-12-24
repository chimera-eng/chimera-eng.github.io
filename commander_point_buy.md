# Commander point buy: how card values are set

Dec 17, 2026 · @Nate

## Overview

Every card costs 1 point unless the price list says otherwise. A deck’s score is the sum of its 99 cards, plus its commander at double value, plus any combo surcharges. That score places the deck in a bracket.

| Bracket | Max points | Gap from previous |
| --- | --- | --- |
| E | 110 | — |
| D | 135 | 25 |
| C | 180 | 45 |
| B | 275 | 95 |
| A | 465 | 190 |
| S | 850 | 385 |
| U | No limit | — |

Each gap is roughly twice the one before it. E fits an all-baseline deck (about 101 points) plus a small upgrade or two. S fits one banned card (400 points) but not two, and U has no limit.

## The core question

A card’s price reflects how much it changes the game when it shows up, not what it costs in money or how many decks play it. Four effects push a card above baseline:

- **Speed:** it lets a deck act a turn or more early (fast mana, rituals, free spells).
- **Consistency:** it finds the same key card every game (tutors, card selection engines).
- **Control of the table:** it stops or taxes what opponents can do (free counterspells, stax, Rhystic-style taxes).
- **Ending the game:** it wins outright or enables a combo that does (Thassa’s Oracle, Underworld Breach).

A card that does none of these stays at 1, however good it is in its own deck. Most of the Magic catalog lives there, which keeps the price list short.

## Point tiers

Prices fall into fixed tiers so that similar cards cost the same. Nonland cards never cost 2 or 3: a card is either baseline or worth at least 4.

| Points | Tier | What belongs here | Examples |
| --- | --- | --- | --- |
| 1 | Baseline | Everything not on the list | Cultivate, Swords to Plowshares, Sol Ring, shocks, fetches |
| 2–3 | Lands only | Original duals and utility lands | Underground Sea, Urborg, Otawara, Phyrexian Tower |
| 4–6 | Strong but fair | Good cards that are narrow, slow or one-shot | Esper Sentinel, Simian Spirit Guide, The Great Henge, Toxic Deluge |
| 8–12 | Engines, tutors, fast mana, stax | Cards that warp a game every time they resolve | Demonic Tutor, Smothering Tithe, Rhystic Study, Drannith Magistrate, The One Ring |
| 15 | Free spells, premium fast mana | Cards that break the normal mana curve | Force of Will, Fierce Guardianship, Mana Vault, Chrome Mox, Gaea’s Cradle |
| 20–25 | Combo enablers | Cards that exist mainly to win the game | Thassa’s Oracle, Underworld Breach, Lion’s Eye Diamond |
| 400 | Banned | Any card on the official Commander banned list | — |

## Adjustment factors

Within a tier, these factors push a card’s price up or down.

| Factor | Raises the price | Lowers the price |
| --- | --- | --- |
| Mana cost | Free or near-free to cast (Force of Will, Pact of Negation) | Expensive or needs setup to be cheap (The Great Henge) |
| Repeatability | Works every turn (Rhystic Study, Smothering Tithe) | One use, then gone (Simian Spirit Guide) |
| Card cost | Replaces itself or draws extra | Costs a whole card for a small effect (Spirit Guides, rituals) |
| Recursion | Goes to the graveyard, where Breach or Yawgmoth’s Will can reuse it (Lotus Petal, Dark Ritual) | Exiles itself, so nothing can bring it back (Simian Spirit Guide) |
| Breadth | Strong in any deck (Demonic Tutor) | Only strong in one kind of deck (The Great Henge needs big creatures) |
| Table impact | Slows or taxes every opponent (Rhystic Study, Grand Arbiter) | Only affects your own board |
| Combo role | A key piece of a known win (Underworld Breach, Displacer Kitten) | Fair value card with no combo use |

How often a card appears in cEDH decks is a useful check, but the price follows from what the card does. A reprint with a different name, such as Zidane Tribal (Ragavan) or Mayor Tong of Chin Village (Drannith Magistrate), always costs the same as the original.

## Special rules

- **Banned cards cost 400.** One banned card in an otherwise baseline deck scores 500 (400 + 98 + 2), above A and inside S. Two banned cards score at least 899, which puts the deck in U.
- **The commander counts double.** It is always available, so its price is multiplied by 2. With partners, each commander is doubled separately. A banned commander scores at least 899, so it goes to U.
- **Combo surcharge: +15 per complete two-card infinite.** Only charge it when both pieces are in the deck, such as Thassa’s Oracle with Demonic Consultation, or Selvala with Umbral Mantle. Each separate combo is charged.
- **Lands are priced by what they do beyond mana.** Fixing lands (shocks, fetches, checklands, triomes) are 1. Original duals are 2. Utility lands are 2–6 depending on the effect. Lands that make extra mana (Ancient Tomb, City of Traitors, Gaea’s Cradle) are priced as fast mana, at 10–15.
- **Fixing never costs extra.** Charging for expensive mana bases would punish players with nicer collections without changing how strong their decks are. If fetch lands get too strong in a deck, the payoffs are charged instead (Crucible of Worlds, landfall commanders).

## Worked examples

| Card | Points | Reasoning |
| --- | --- | --- |
| Underworld Breach | 25 | Its main use is a combo with LED or Brain Freeze, so it is priced for the win it enables. |
| Force of Will | 15 | Free interaction that lets a player stop a key spell while tapped out. |
| Rhystic Study | 12 | Draws many cards every game and slows the whole table. |
| Smothering Tithe | 10 | Large mana gain in multiplayer, but opponents can pay to avoid it. |
| The Great Henge | 5 | Ramps and draws, but only in creature decks and only cheap with a big creature out. |
| Simian Spirit Guide | 4 | Free mana, but costs a card, works once and exiles itself. |
| Esper Sentinel | 4 | Strong taxing effect on one cheap body; easy to remove and easy to play around. |
| Cultivate | 1 | Fair ramp that does nothing beyond normal play. |

The four decks scored so far: Ingris Stingerquill 322 (A), Denzilore Fatehold 350 (A), Tom, Bert, and William 399 (A), and Rograkh/Silas Renn 772 (S).

## Pricing a new card

1. Check whether it is a reprint under another name. If so, use the original’s price.
2. Check whether it is banned. If so, it is 400.
3. Ask whether it adds speed, consistency, control of the table or a way to end the game. If none, it is 1.
4. If it is a land, price it by what it does beyond mana: fixing 1, original duals 2, utility 2–6, extra mana 10–15.
5. Otherwise, place it in a tier by comparing it with cards already on the list.
6. Move it within the tier using the adjustment factors: cost, repeatability, card cost, recursion, breadth, table impact and combo role.
7. If the result is 2 or 3 for a nonland card, round it down to 1.
8. If it completes a two-card infinite with a card already common in the format, note it so the +15 surcharge is applied in decks that run both.
