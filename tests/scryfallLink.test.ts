import { expect, test } from 'vitest';
import { PRICES } from '../src/rules';
import { scryfallLink } from '../src/scryfallLink';

test('links a card by its exact name', () => {
  expect(scryfallLink("Thassa's Oracle")).toBe(
    "https://scryfall.com/search?q=!%22Thassa's%20Oracle%22",
  );
});

test('links every group in the price list to a search for its cards', () => {
  const groups = PRICES.entries.filter(({ name }) => /\(all\)$|^Any /.test(name));

  expect(groups.length).toBeGreaterThan(0);
  for (const { name } of groups) expect(scryfallLink(name)).not.toContain('!');
});
