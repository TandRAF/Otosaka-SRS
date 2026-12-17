import type { Card, Deck, DeckFilter } from "../types/deck";

/** Every tag used by the cards of a deck, in first-seen order. */
export function getDeckTags(deck: Deck): string[] {
  const seen = new Set<string>();
  deck.cards.forEach((c) => c.tags.forEach((t) => seen.add(t)));
  return [...seen];
}

/** Cards that have ALL the given tags. */
export function cardsWithTags(cards: Card[], tags: string[]): Card[] {
  return cards.filter((c) => tags.every((t) => c.tags.includes(t)));
}

export function cardsForFilter(deck: Deck, filter: DeckFilter): Card[] {
  return cardsWithTags(deck.cards, filter.tags);
}
