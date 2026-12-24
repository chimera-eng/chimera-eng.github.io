import { expect, test } from 'vitest';
import { colorsOf, stripes } from '../src/colors';

test('orders and deduplicates the colors of partner commanders', () => {
  expect(colorsOf(['G', 'U', 'W', 'U'])).toEqual(['W', 'U', 'G']);
});

test('treats an empty identity as colorless', () => {
  expect(colorsOf([])).toEqual(['C']);
});

test('gives each color an equal stripe', () => {
  expect(stripes(['U', 'G'])).toBe(
    'linear-gradient(100deg, var(--mana-U) 0% 50%, var(--mana-G) 50% 100%)',
  );
});
