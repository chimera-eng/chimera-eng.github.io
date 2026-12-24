/** Magic's color order. */
export const COLORS = ['W', 'U', 'B', 'R', 'G'];

/** The distinct colors in Magic's order, or C for colorless. */
export function colorsOf(identity: string[]): string[] {
  const colors = COLORS.filter((color) => identity.includes(color));
  return colors.length > 0 ? colors : ['C'];
}

/** A CSS image with one equal hard-edged stripe per color. */
export function stripes(colors: string[]): string {
  const stops = colors.map(
    (color, index) =>
      `var(--mana-${color}) ${(index / colors.length) * 100}% ${((index + 1) / colors.length) * 100}%`,
  );
  return `linear-gradient(100deg, ${stops.join(', ')})`;
}
