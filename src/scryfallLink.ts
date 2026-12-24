// Price list rows that stand for a group of cards rather than one card.
const GROUP_SEARCHES: Record<string, string> = {
  'Any banned card': 'banned:commander',
  'Original dual lands (all)': 'is:dual',
  'Check lands (all)': 'is:checkland',
  'Fetch lands (all)': 'is:fetchland',
  'Pain lands (all)': 'is:painland',
  'Pathways (all)': 'is:pathway',
  'Shock lands (all)': 'is:shockland',
  'Triomes (all)': 'is:triome',
};

/**
 * The Scryfall page for a price list row. An exact-name search goes straight to
 * the card and, unlike a card URL, also accepts alternate names.
 */
export function scryfallLink(name: string): string {
  const search = GROUP_SEARCHES[name] ?? `!"${name}"`;
  return `https://scryfall.com/search?q=${encodeURIComponent(search)}`;
}
