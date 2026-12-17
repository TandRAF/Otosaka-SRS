/**
 * "2026-12-17" -> 17
 * Also works with full ISO strings like "2026-12-17T10:30:00Z" (uses the date part).
 * Returns null if the string isn't a valid date.
 */
export function getDayNumber(date: string): number | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})/.exec(date);
  if (!match) return null;

  const day = Number(match[3]);
  return day >= 1 && day <= 31 ? day : null;
}

/**
 * "2026-12-17" -> "T" (Thursday)
 */
const DAY_LETTERS = ["S", "M", "T", "W", "T", "F", "S"];

export function getDayLetter(date: string): string {
  return DAY_LETTERS[new Date(`${date.slice(0, 10)}T00:00:00Z`).getUTCDay()];
}