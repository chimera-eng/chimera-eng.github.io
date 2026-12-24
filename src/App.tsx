import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { NumberInput } from '@astryxdesign/core/NumberInput';
import { Stack } from '@astryxdesign/core/Stack';
import { Text } from '@astryxdesign/core/Text';
import { TextArea } from '@astryxdesign/core/TextArea';
import { type FormEvent, useState } from 'react';
import priceList from '../commander_point_buy.csv?raw';
import { BracketLadder } from './BracketLadder';
import { COLORS, colorsOf, stripes } from './colors';
import { type ParsedDecklist, parseCommanders, parseDecklist } from './decklist';
import { CostlyCards, ScoreSummary } from './ScoreReport';
import { parsePrices, scoreDeck } from './score';
import { type CardFacts, lookUpCards } from './scryfall';

const PRICES = parsePrices(priceList);

const wait = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function App() {
  const [commanderText, setCommanderText] = useState('');
  const [deckText, setDeckText] = useState('');
  const [otherCombos, setOtherCombos] = useState(0);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState<{
    list: ParsedDecklist;
    facts: Map<string, CardFacts>;
  }>();

  const edit = (setText: (text: string) => void) => (text: string) => {
    setText(text);
    setSubmitted(undefined);
  };

  async function submit(event: FormEvent) {
    event.preventDefault();
    const parsed = parseDecklist(deckText);
    const list = {
      ...parsed,
      commanders: [...parseCommanders(commanderText), ...parsed.commanders],
    };
    const names = [...list.commanders, ...list.deck].map((card) => card.name);
    setSubmitted(undefined);
    setError('');
    if (names.length === 0) {
      setError('No cards found. Enter one card per line, for example: 1 Sol Ring');
      return;
    }
    setIsLoading(true);
    try {
      const facts = await lookUpCards(names, (...args) => fetch(...args), wait);
      setSubmitted({ list, facts });
    } catch (cause) {
      console.error(cause);
      setError('Could not look up the cards on Scryfall. Try again in a moment.');
    } finally {
      setIsLoading(false);
    }
  }

  const score =
    submitted && scoreDeck(submitted.list, submitted.facts, PRICES, otherCombos);

  const commanders = score?.cards.filter((card) => card.isCommander) ?? [];
  const colors =
    commanders.length > 0
      ? colorsOf(commanders.flatMap((card) => card.colors))
      : COLORS;

  return (
    <main className="page">
      <div className="band" style={{ background: stripes(colors) }} />
      <div className="glow">
        <div key={colors.join()} style={{ background: stripes(colors) }} />
      </div>
      <header>
        <h1>
          MtG Deck{' '}
          <span className="painted" style={{ backgroundImage: stripes(colors) }}>
            Tiers
          </span>
        </h1>
        <Text as="p" type="large">
          Every card costs 1 point unless it is on the price list. The commander counts
          double. The total sets the tier.
        </Text>
      </header>
      <form onSubmit={submit}>
        <Stack gap={6}>
          <TextArea
            label="Commander"
            description="One per line. Leave empty if the decklist has a Commander heading."
            value={commanderText}
            onChange={edit(setCommanderText)}
            isDisabled={isLoading}
            rows={2}
          />
          <TextArea
            label="Decklist"
            description="One card per line, for example: 1 Sol Ring"
            value={deckText}
            onChange={edit(setDeckText)}
            isDisabled={isLoading}
            rows={16}
          />
          <NumberInput
            label="Other two-card infinites"
            description="Adds 15 points each. Already counted for you: Thassa's Oracle with Demonic Consultation or Tainted Pact, and Selvala with Umbral Mantle."
            value={otherCombos}
            onChange={setOtherCombos}
            min={0}
            isIntegerOnly
          />
          <Button
            type="submit"
            variant="primary"
            size="lg"
            label="Score deck"
            isLoading={isLoading}
          />
        </Stack>
      </form>
      <div className="result">
        <div aria-live="polite">
          {error && <Banner status="error" title={error} />}
          {submitted && score && (
            <ScoreSummary
              score={score}
              colors={colors}
              hasCommander={submitted.list.commanders.length > 0}
              unparsed={submitted.list.unparsed}
            />
          )}
        </div>
        <BracketLadder score={score} colors={colors} />
        {score && <CostlyCards score={score} otherCombos={otherCombos} />}
      </div>
      <footer>
        <Text as="p" color="secondary">
          Card names, art and the banned list come from Scryfall. Unofficial fan
          content, not approved or endorsed by Wizards of the Coast. Card art is ©
          Wizards of the Coast.
        </Text>
      </footer>
    </main>
  );
}
