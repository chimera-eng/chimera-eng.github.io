export interface DeckCard {
  quantity: number;
  name: string;
}

export interface ParsedDecklist {
  /** Cards under a "Commander" heading. */
  commanders: DeckCard[];
  deck: DeckCard[];
  /** Non-blank lines that are not cards: other headings, comments, typos. */
  unparsed: string[];
}

// Quantity, optional "x", name, then optional "(SET)" and collector number.
// Exports may append "*F*" foil markers and "#Ramp"-style category tags.
const CARD_LINE =
  /^(\d+)x?\s+([^(#*]+?)\s*(?:\([a-z0-9]+\)\s*[^\s*#]*)?\s*(?:\*\w+\*\s*)*(?:#.*)?$/i;

const HEADING =
  /^(?:(commanders?)|(deck|main ?deck|mainboard)|sideboard|maybeboard|considering|tokens)\s*(?:\(\d+\))?:?$/i;

export function parseDecklist(text: string): ParsedDecklist {
  const commanders: DeckCard[] = [];
  const deck: DeckCard[] = [];
  const outside: DeckCard[] = [];
  const unparsed: string[] = [];
  let section = deck;

  for (const raw of text.split('\n')) {
    const line = raw.trim();
    if (!line) {
      // Exports without a "Deck" heading separate the commander by a blank line.
      if (section === commanders && commanders.length > 0) section = deck;
      continue;
    }
    const heading = HEADING.exec(line);
    if (heading) {
      section = heading[1] ? commanders : heading[2] ? deck : outside;
      continue;
    }
    const card = parseCard(line);
    if (card) section.push(card);
    else {
      unparsed.push(line);
      if (section === commanders) section = deck;
    }
  }
  return { commanders, deck, unparsed };
}

/** One commander per line. The quantity is optional here, unlike in a decklist. */
export function parseCommanders(text: string): DeckCard[] {
  return text
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => parseCard(line) ?? { quantity: 1, name: line });
}

function parseCard(line: string): DeckCard | undefined {
  const [, quantity, name] = CARD_LINE.exec(line) ?? [];
  if (!name || Number(quantity) === 0) return undefined;
  return { quantity: Number(quantity), name };
}
