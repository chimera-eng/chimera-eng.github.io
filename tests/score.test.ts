import { expect, test } from 'vitest';
import priceList from '../commander_point_buy.csv?raw';
import { cardKey } from '../src/cardName';
import type { DeckCard } from '../src/decklist';
import { parsePrices, scoreDeck } from '../src/score';
import type { CardFacts } from '../src/scryfall';

const PRICES = parsePrices(priceList);
const BANNED = ['Mana Crypt', 'Black Lotus'];
const ALTERNATE_NAMES: Record<string, string> = {
  'Zidane Tribal': 'Ragavan, Nimble Pilferer',
  'La abundancia de Yucahú': 'Sylvan Library',
};

/** Scores a 100-card deck: the commander, the named cards, and Islands. */
function score(commander: string, names: string[], otherCombos = 0) {
  const one = (name: string): DeckCard => ({ quantity: 1, name });
  const list = {
    commanders: [one(commander)],
    deck: [...names.map(one), { quantity: 99 - names.length, name: 'Island' }],
  };
  const facts = new Map<string, CardFacts>(
    [commander, ...names, 'Island'].map((name) => [
      cardKey(name),
      {
        name: ALTERNATE_NAMES[name] ?? name,
        isBanned: BANNED.includes(name),
        colors: [],
      },
    ]),
  );
  return scoreDeck(list, facts, PRICES, otherCombos);
}

test.each([
  ['an all-baseline deck', 'Isamaru', [], 101, 'E'],
  ['one banned card', 'Isamaru', ['Mana Crypt'], 500, 'S'],
  ['two banned cards', 'Isamaru', ['Mana Crypt', 'Black Lotus'], 899, 'U'],
  ['a banned commander', 'Mana Crypt', [], 899, 'U'],
  ['a priced commander', 'Kinnan, Bonder Prodigy', [], 119, 'D'],
  ['an alternate name', 'Isamaru', ['Zidane Tribal'], 108, 'E'],
  [
    'an alternate name of an unlisted original',
    'Isamaru',
    ['La abundancia de Yucahú'],
    106,
    'E',
  ],
  ['a detected combo', 'Isamaru', ["Thassa's Oracle", 'Tainted Pact'], 154, 'C'],
])('scores %s', (_, commander, names, total, bracket) => {
  expect(score(commander, names)).toMatchObject({ total, bracket, cardCount: 100 });
});

test('puts a deck exactly at a limit in the lower bracket', () => {
  // 101 baseline points, plus 9 for a 10-point card.
  expect(score('Isamaru', ['Demonic Tutor'])).toMatchObject({
    total: 110,
    bracket: 'E',
  });
});

test('charges 15 points for each combo the user adds', () => {
  expect(score('Isamaru', [], 2).total).toBe(131);
});

test('counts a commander repeated in the deck once', () => {
  expect(score('Krenko, Mob Boss', ['Krenko, Mob Boss'])).toMatchObject({
    total: 108,
    cardCount: 99,
  });
});

test('scores a card Scryfall does not know as baseline and reports it', () => {
  const list = { commanders: [], deck: [{ quantity: 1, name: 'Rhystc Study' }] };

  expect(scoreDeck(list, new Map(), PRICES, 0)).toMatchObject({
    total: 1,
    unknown: ['Rhystc Study'],
  });
});

test('rejects a malformed price list', () => {
  expect(() => parsePrices('Card,Points\nSol Ring,free,')).toThrow('Sol Ring');
});
