/** Comparison key: front face only, ignoring case and accents. */
export function cardKey(name: string): string {
  return (name.split('/')[0] ?? '')
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .replaceAll('’', "'")
    .trim()
    .toLowerCase();
}
