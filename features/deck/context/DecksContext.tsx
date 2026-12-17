import { createContext, useContext, useState, type ReactNode } from "react";
import { mockDecks } from "../data/mockDecks";
import type { Deck, DeckFilter, NewCard } from "../types/deck";

type DecksContextValue = {
  decks: Deck[];
  getDeck: (id: string) => Deck | undefined;
  addCard: (deckId: string, card: NewCard) => void;
  addFilter: (deckId: string, tags: string[], name?: string) => DeckFilter | undefined;
};

const DecksContext = createContext<DecksContextValue | null>(null);

// Temporary local state: everything resets on reload.
// Swap this for React Query + the API later.
export function DecksProvider({ children }: { children: ReactNode }) {
  const [decks, setDecks] = useState<Deck[]>(mockDecks);

  const getDeck = (id: string) => decks.find((d) => d.id === id);

  const updateDeck = (deckId: string, update: (deck: Deck) => Deck) =>
    setDecks((prev) => prev.map((d) => (d.id === deckId ? update(d) : d)));

  const addCard = (deckId: string, card: NewCard) =>
    updateDeck(deckId, (deck) => ({
      ...deck,
      cards: [...deck.cards, { ...card, id: Date.now().toString() }],
    }));

  const addFilter = (deckId: string, tags: string[], name?: string) => {
    if (tags.length === 0) return undefined;
    const filter: DeckFilter = {
      id: `f-${Date.now()}`,
      name: name?.trim() || tags.join(" "),
      tags,
    };
    updateDeck(deckId, (deck) => ({ ...deck, filters: [...deck.filters, filter] }));
    return filter;
  };

  return (
    <DecksContext.Provider value={{ decks, getDeck, addCard, addFilter }}>
      {children}
    </DecksContext.Provider>
  );
}

export function useDecks() {
  const ctx = useContext(DecksContext);
  if (!ctx) throw new Error("useDecks must be used inside <DecksProvider>");
  return ctx;
}
