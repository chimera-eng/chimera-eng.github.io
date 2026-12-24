import { Text } from '@astryxdesign/core/Text';
import { TextInput } from '@astryxdesign/core/TextInput';
import { useState } from 'react';
import { CardLink } from './CardLink';
import { cardKey } from './cardName';
import { COLORS } from './colors';
import { Page } from './Page';
import { PRICES } from './rules';

export function CardsPage() {
  const [query, setQuery] = useState('');
  const matches = PRICES.entries
    .filter(({ name }) => cardKey(name).includes(cardKey(query)))
    .sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
  const groups = Map.groupBy(matches, ({ points }) => points);

  return (
    <Page
      colors={COLORS}
      title="Card"
      paintedTitle="Points"
      intro="Every card with a set price, from most to least expensive. Any other card costs 1 point, unless it is banned. Each name opens on Scryfall in a new tab."
    >
      <div className="card-list">
        <TextInput
          label="Find a card"
          type="search"
          value={query}
          onChange={setQuery}
          hasClear
        />
        {[...groups].map(([points, cards]) => (
          <section key={points}>
            <h2>
              {points} {points === 1 ? 'point' : 'points'}
            </h2>
            <ul>
              {cards.map(({ name }) => (
                <li key={name}>
                  <CardLink name={name} />
                </li>
              ))}
            </ul>
          </section>
        ))}
        <div aria-live="polite">
          {matches.length === 0 && (
            <Text as="p">
              No match on the list. An unlisted card costs 1 point, or {PRICES.banned}{' '}
              if it is banned in Commander.
            </Text>
          )}
        </div>
      </div>
    </Page>
  );
}
