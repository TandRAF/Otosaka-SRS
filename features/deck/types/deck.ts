export type CardType = "Basic";

export type Card = {
  id: string;
  type: CardType;
  front: string;
  back: string;
  tags: string[];
};

// A saved tag combination inside a deck, e.g. "A1 Vocabulary" = cards tagged A1 AND Vocabulary
export type DeckFilter = {
  id: string;
  name: string;
  tags: string[];
};

export type Deck = {
  id: string;
  name: string;
  examDate?: string;
  tags: string[];
  cards: Card[];
  filters: DeckFilter[];
};

export type NewCard = Omit<Card, "id">;
