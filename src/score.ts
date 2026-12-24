import { cardKey } from './cardName';
import type { DeckCard } from './decklist';
import type { CardArt, CardFacts } from './scryfall';

// Rules from commander_point_buy.md.
const BASELINE = 1;
const COMMANDER_MULTIPLIER = 2;
export const COMBO_SURCHARGE = 15;
export const BRACKETS = [
  { name: 'E', max: 110 },
  { name: 'D', max: 135 },
  { name: 'C', max: 180 },
  { name: 'B', max: 275 },
  { name: 'A', max: 465 },
  { name: 'S', max: 850 },
  { name: 'U', max: Number.POSITIVE_INFINITY },
];

// Two-card combos named in the point buy documents.
const COMBOS: [string, string][] = [
  ["Thassa's Oracle", 'Demonic Consultation'],
  ["Thassa's Oracle", 'Tainted Pact'],
  ['Selvala, Heart of the Wilds', 'Umbral Mantle'],
];

export type ScoredCard = {
  name: string;
  quantity: number;
  points: number;
  isCommander: boolean;
  isBanned: boolean;
  colors: string[];
  art?: CardArt;
};

export interface DeckScore {
  total: number;
  bracket: string;
  cardCount: number;
  cards: ScoredCard[];
  combos: [string, string][];
  /** Names Scryfall does not know. Scored as baseline. */
  unknown: string[];
}

export interface Prices {
  byCard: Map<string, number>;
  banned: number;
}

export function parsePrices(csv: string): Prices {
  const byCard = new Map<string, number>();
  for (const line of csv.trim().split(/\r?\n/).slice(1)) {
    const [, quoted, plain, points] = /^(?:"([^"]*)"|([^,]*)),(\d+),/.exec(line) ?? [];
    const name = quoted ?? plain;
    if (!name) throw new Error(`Unreadable price list row: ${line}`);
    byCard.set(cardKey(name), Number(points));
  }
  const banned = byCard.get('any banned card');
  if (banned === undefined) throw new Error('Price list has no "Any banned card" row');
  return { byCard, banned };
}

export function scoreDeck(
  { commanders, deck }: { commanders: DeckCard[]; deck: DeckCard[] },
  facts: Map<string, CardFacts>,
  prices: Prices,
  otherCombos: number,
): DeckScore {
  const cards = new Map<string, ScoredCard>();
  const unknown = new Set<string>();

  const add = ({ name: typed, quantity }: DeckCard, isCommander: boolean) => {
    const known = facts.get(cardKey(typed));
    if (!known) unknown.add(typed);
    const name = known?.name ?? typed;
    const key = cardKey(name);
    const existing = cards.get(key);
    if (existing) {
      // Lists often repeat the commander among the deck's cards; count it once.
      if (!existing.isCommander) existing.quantity += quantity;
      return;
    }
    const isBanned = known?.isBanned ?? false;
    const price = isBanned ? prices.banned : (prices.byCard.get(key) ?? BASELINE);
    cards.set(key, {
      name,
      quantity: isCommander ? 1 : quantity,
      points: isCommander ? price * COMMANDER_MULTIPLIER : price,
      isCommander,
      isBanned,
      colors: known?.colors ?? [],
      art: known?.art,
    });
  };
  for (const card of commanders) add(card, true);
  for (const card of deck) add(card, false);

  const combos = COMBOS.filter((pair) =>
    pair.every((name) => cards.has(cardKey(name))),
  );
  const all = [...cards.values()];
  const total =
    all.reduce((sum, card) => sum + card.points * card.quantity, 0) +
    (combos.length + otherCombos) * COMBO_SURCHARGE;

  return {
    total,
    bracket: BRACKETS.find(({ max }) => total <= max)?.name ?? 'U',
    cardCount: all.reduce((sum, card) => sum + card.quantity, 0),
    cards: all,
    combos,
    unknown: [...unknown],
  };
}
