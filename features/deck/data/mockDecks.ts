import type { Card, Deck } from "../types/deck";

const basic = (id: string, front: string, back: string, tags: string[]): Card => ({
  id,
  type: "Basic",
  front,
  back,
  tags,
});

// Temporary data until decks come from the API.
export const mockDecks: Deck[] = [
  {
    id: "1",
    name: "German Languages",
    examDate: "12 Jan",
    tags: ["language", "exam"],
    cards: [
      basic("1-1", "können", "can / to be able to", ["A1", "Vocabulary"]),
      basic("1-2", "machen", "to do / to make", ["A1", "Vocabulary"]),
      basic("1-3", "Guten Abend", "Good evening", ["A1", "Vocabulary"]),
      basic("1-4", "das Brot", "bread", ["A1", "Food"]),
      basic("1-5", "der Arbeitsplatz", "workplace", ["B1", "Work"]),
      basic("1-6", "die Erkältung", "a cold", ["A2", "Illnesses"]),
      basic("1-7", "Akkusativ after 'für'", "für + Akkusativ: für den Mann", ["A2", "Grammar"]),
      basic("1-8", "ü", "like 'ee' with rounded lips", ["A1", "Pronunciation"]),
    ],
    filters: [{ id: "f-1", name: "A1 Vocabulary", tags: ["A1", "Vocabulary"] }],
  },
  {
    id: "2",
    name: "Data Structures",
    examDate: "20 Jan",
    tags: ["cs", "algorithms"],
    cards: [
      basic("2-1", "Stack order", "LIFO", ["Basics"]),
      basic("2-2", "Queue order", "FIFO", ["Basics"]),
    ],
    filters: [],
  },
];
