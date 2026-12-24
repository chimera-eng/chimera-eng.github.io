import { expect, test } from 'vitest';
import { parseCommanders, parseDecklist } from '../src/decklist';

test.each([
  ['1 Sol Ring', 1, 'Sol Ring'],
  ['12x Island', 12, 'Island'],
  ['1 Fire // Ice (MH2) 290', 1, 'Fire // Ice'],
  ['1 Rhystic Study (J22) 114 *F* #Draw', 1, 'Rhystic Study'],
  ['1 Sol Ring *F*', 1, 'Sol Ring'],
  ['1 Xenagos, God of Revels (PLST) BNG-156', 1, 'Xenagos, God of Revels'],
])('reads quantity and name from "%s"', (line, quantity, name) => {
  expect(parseDecklist(line).deck).toEqual([{ quantity, name }]);
});

test('reports lines that are not cards', () => {
  const { deck, unparsed } = parseDecklist('Creatures\r\n1 Atraxa\r\n0 Island');

  expect(deck).toEqual([{ quantity: 1, name: 'Atraxa' }]);
  expect(unparsed).toEqual(['Creatures', '0 Island']);
});

test.each([
  ['a Deck heading', 'Commander\n1 Atraxa\nDeck\n1 Island'],
  ['a blank line', 'Commander:\n\n1 Atraxa\n\n1 Island'],
  ['another heading', 'Commander (1)\n1 Atraxa\nLands\n1 Island'],
])('ends the commander section at %s', (_, text) => {
  const { commanders, deck } = parseDecklist(text);

  expect(commanders).toEqual([{ quantity: 1, name: 'Atraxa' }]);
  expect(deck).toEqual([{ quantity: 1, name: 'Island' }]);
});

test('leaves the sideboard out of the deck', () => {
  expect(parseDecklist('1 Island\n\nSIDEBOARD:\n1 Force of Will').deck).toEqual([
    { quantity: 1, name: 'Island' },
  ]);
});

test('returns nothing for empty input', () => {
  expect(parseDecklist('')).toEqual({ commanders: [], deck: [], unparsed: [] });
});

test('reads commanders with or without a quantity', () => {
  const names = parseCommanders('Tymna the Weaver\n\n1 Thrasios, Triton Hero').map(
    (card) => card.name,
  );

  expect(names).toEqual(['Tymna the Weaver', 'Thrasios, Triton Hero']);
});
