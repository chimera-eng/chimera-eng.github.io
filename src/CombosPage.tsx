import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { useState } from 'react';
import { CardLink } from './CardLink';
import { cardKey } from './cardName';
import { COLORS } from './colors';
import { Page } from './Page';
import { COMBOS } from './rules';
import { COMBO_SURCHARGE } from './score';

export function CombosPage() {
  const [query, setQuery] = useState('');
  const matches = COMBOS.filter(({ cards }) =>
    cards.some((name) => cardKey(name).includes(cardKey(query))),
  );

  return (
    <Page
      colors={COLORS}
      title="Two-Card"
      paintedTitle="Combos"
      intro={`A deck with both cards of a pair pays ${COMBO_SURCHARGE} extra points, on top of what each card costs. Every pair counts, even when they share a card.`}
    >
      <div className="card-list">
        <TextInput
          label="Find a card"
          type="search"
          value={query}
          onChange={setQuery}
          hasClear
        />
        <section>
          <h2 aria-live="polite">
            {matches.length} {matches.length === 1 ? 'combo' : 'combos'}
          </h2>
          <ul>
            {matches.map(({ cards: [first, second], produces }) => (
              <li key={`${first} ${second}`}>
                <CardLink name={first} /> + <CardLink name={second} />
                <small>{produces}</small>
              </li>
            ))}
          </ul>
        </section>
        <Text as="p" color="secondary">
          Combo data from Commander Spellbook.
        </Text>
      </div>
    </Page>
  );
}
