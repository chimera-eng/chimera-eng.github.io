import { Banner } from '@astryxdesign/core/Banner';
import { Heading } from '@astryxdesign/core/Heading';
import { Stack } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { colorsOf, stripes } from './colors';
import { BRACKETS, COMBO_SURCHARGE, type DeckScore } from './score';

const DECK_SIZE = 100;

export function ScoreSummary({
  score,
  colors,
  hasCommander,
  unparsed,
}: {
  score: DeckScore;
  colors: string[];
  hasCommander: boolean;
  unparsed: string[];
}) {
  const next = BRACKETS[BRACKETS.findIndex(({ name }) => name === score.bracket) + 1];
  const limit = BRACKETS.find(({ name }) => name === score.bracket)?.max ?? 0;
  const art = score.cards.flatMap((card) =>
    card.isCommander && card.art ? [card.art] : [],
  );
  const warnings = [
    !hasCommander && 'No commander was given, so none is counted double.',
    score.cardCount !== DECK_SIZE &&
      `The deck has ${score.cardCount} cards, not ${DECK_SIZE}.`,
    score.unknown.length > 0 &&
      `Not found on Scryfall, scored as 1 point each: ${score.unknown.join(', ')}.`,
    unparsed.length > 0 && `Lines not read as cards: ${unparsed.join(', ')}.`,
  ].filter((warning) => warning !== false);

  return (
    <Stack gap={5}>
      <figure>
        <div className="verdict">
          <div className="art">
            {art.map(({ url }) => (
              <img key={url} src={url} alt="" />
            ))}
          </div>
          <h2>
            <span className="visually-hidden">Tier </span>
            <span className="painted" style={{ backgroundImage: stripes(colors) }}>
              {score.bracket}
            </span>
          </h2>
          <p>
            <strong>{score.total} points</strong>
            {next && (
              <span>
                {limit - score.total} left before {next.name}
              </span>
            )}
          </p>
        </div>
        {art.length > 0 && (
          <figcaption>
            Art by {art.map(({ artist }) => artist).join(' and ')}
          </figcaption>
        )}
      </figure>
      {warnings.length > 0 && (
        <Banner
          status="warning"
          title="This score may be off"
          description={warnings.join(' ')}
        />
      )}
    </Stack>
  );
}

export function CostlyCards({
  score,
  otherCombos,
}: {
  score: DeckScore;
  otherCombos: number;
}) {
  const rows = [
    ...score.cards
      .filter((card) => card.points > 1)
      .map((card) => ({
        name: card.name,
        note: [card.isCommander && 'Commander, doubled', card.isBanned && 'Banned']
          .filter(Boolean)
          .join(', '),
        colors: colorsOf(card.colors),
        points: card.points * card.quantity,
      })),
    ...score.combos.map(({ cards, produces }) => ({
      name: cards.join(' + '),
      note: `Two-card combo: ${produces}`,
      colors: [],
      points: COMBO_SURCHARGE,
    })),
    ...(otherCombos > 0
      ? [
          {
            name: 'Other two-card infinites',
            note: `${otherCombos} added by you`,
            colors: [],
            points: otherCombos * COMBO_SURCHARGE,
          },
        ]
      : []),
  ].sort((a, b) => b.points - a.points || a.name.localeCompare(b.name));
  const highest = rows[0]?.points ?? 1;

  return (
    <section>
      <Heading level={3}>Where the points come from</Heading>
      <ul className="costs">
        {rows.map((row) => (
          <li key={row.name}>
            <span className="dots" aria-hidden="true">
              {row.colors.map((color) => (
                <i key={color} style={{ background: `var(--mana-${color})` }} />
              ))}
            </span>
            <span>
              {row.name}
              {row.note && <small>{row.note}</small>}
            </span>
            <span>{row.points}</span>
            <div
              className="cost-bar"
              style={{
                width: `${(row.points / highest) * 100}%`,
                background: row.colors.length > 0 ? stripes(row.colors) : undefined,
              }}
            />
          </li>
        ))}
      </ul>
      <Text as="p" color="secondary">
        Every other card costs 1 point.
      </Text>
    </section>
  );
}
