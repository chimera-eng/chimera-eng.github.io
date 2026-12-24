import { cardKey } from './cardName';

export interface CardFacts {
  /** The card's real name, even when it was looked up by an alternate one. */
  name: string;
  isBanned: boolean;
  /** Color identity: any of W, U, B, R and G. Empty when colorless. */
  colors: string[];
  art?: CardArt;
}

export interface CardArt {
  url: string;
  artist: string;
}

interface ScryfallCard {
  name: string;
  color_identity: string[];
  artist?: string;
  image_uris?: { art_crop: string };
  /** Two-sided cards carry their images here instead. */
  card_faces?: { artist?: string; image_uris?: { art_crop: string } }[];
  legalities: { commander: string };
}

const API = 'https://api.scryfall.com/cards';
const BATCH_SIZE = 75;
// Scryfall allows two requests per second on these endpoints.
const REQUEST_GAP_MS = 500;

/**
 * Looks cards up by name. The result is keyed by `cardKey(name)` and omits names
 * Scryfall does not know. Throws if Scryfall cannot be reached.
 */
export async function lookUpCards(
  names: string[],
  fetchUrl: typeof fetch,
  wait: (ms: number) => Promise<unknown>,
): Promise<Map<string, CardFacts>> {
  const keys = [...new Set(names.map(cardKey))];
  const found = new Map<string, CardFacts>();

  for (let start = 0; start < keys.length; start += BATCH_SIZE) {
    if (start > 0) await wait(REQUEST_GAP_MS);
    const identifiers = keys.slice(start, start + BATCH_SIZE).map((name) => ({ name }));
    const response = await fetchUrl(`${API}/collection`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ identifiers }),
    });
    if (!response.ok) throw new Error(`Scryfall returned ${response.status}`);
    const { data } = (await response.json()) as { data: ScryfallCard[] };
    for (const card of data) {
      for (const face of card.name.split(' // ')) found.set(cardKey(face), facts(card));
    }
  }

  // The batch endpoint does not know alternate names such as "Zidane Tribal".
  for (const key of keys.filter((key) => !found.has(key))) {
    await wait(REQUEST_GAP_MS);
    const response = await fetchUrl(`${API}/named?exact=${encodeURIComponent(key)}`);
    if (response.status === 404) continue;
    if (!response.ok) throw new Error(`Scryfall returned ${response.status}`);
    found.set(key, facts((await response.json()) as ScryfallCard));
  }
  return found;
}

function facts(card: ScryfallCard): CardFacts {
  const front = card.image_uris ? card : card.card_faces?.[0];
  const url = front?.image_uris?.art_crop;
  return {
    name: card.name,
    isBanned: card.legalities.commander === 'banned',
    colors: card.color_identity,
    art: url ? { url, artist: front?.artist ?? 'unknown artist' } : undefined,
  };
}
