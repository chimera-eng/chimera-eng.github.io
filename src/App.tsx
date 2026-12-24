import { Banner } from '@astryxdesign/core/Banner';
import { Button } from '@astryxdesign/core/Button';
import { NumberInput } from '@astryxdesign/core/NumberInput';
import { Stack } from '@astryxdesign/core/Stack';
import { TextArea } from '@astryxdesign/core/TextArea';
import { type FormEvent, useState } from 'react';
import { BracketLadder } from './BracketLadder';
import { COLORS, colorsOf } from './colors';
import { type ParsedDecklist, parseCommanders, parseDecklist } from './decklist';
import { Page } from './Page';
import { COMBOS, PRICES } from './rules';
import { CostlyCards, ScoreSummary } from './ScoreReport';
import { scoreDeck } from './score';
import { type CardFacts, lookUpCards } from './scryfall';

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
    submitted &&
    scoreDeck(submitted.list, submitted.facts, {
      prices: PRICES,
      combos: COMBOS,
      otherCombos,
    });

  const commanders = score?.cards.filter((card) => card.isCommander) ?? [];
  const colors =
    commanders.length > 0
      ? colorsOf(commanders.flatMap((card) => card.colors))
      : COLORS;

  return (
    <Page
      colors={colors}
      title="MtG Deck"
      paintedTitle="Tiers"
      intro="Every card costs 1 point unless it is on the price list. The commander counts double. The total sets the tier."
    >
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
            description="Adds 15 points each. Leave out the pairs on the Combos page, which are counted for you."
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
    </Page>
  );
}
