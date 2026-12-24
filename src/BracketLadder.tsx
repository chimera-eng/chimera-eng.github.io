import type { CSSProperties } from 'react';
import { stripes } from './colors';
import { BRACKETS, type DeckScore } from './score';

/** Every bracket with its limit, each filled as far as the score reaches into it. */
export function BracketLadder({
  score,
  colors,
}: {
  score?: DeckScore;
  colors: string[];
}) {
  return (
    <ol className="ladder" aria-label="Tiers and their point limits">
      {BRACKETS.map(({ name, max }, index) => {
        const min = BRACKETS[index - 1]?.max ?? 0;
        const isCurrent = name === score?.bracket;
        const total = score?.total ?? 0;
        const filled = Number.isFinite(max)
          ? Math.min(Math.max((total - min) / (max - min), 0), 1)
          : Number(isCurrent);
        return (
          <li key={name} aria-current={isCurrent || undefined}>
            <span>{name}</span>
            <div className="meter">
              {filled > 0 && (
                <div
                  style={
                    {
                      '--row': index,
                      width: `${filled * 100}%`,
                      background: stripes(colors),
                    } as CSSProperties
                  }
                />
              )}
            </div>
            <span>{Number.isFinite(max) ? `up to ${max}` : 'no limit'}</span>
          </li>
        );
      })}
    </ol>
  );
}
