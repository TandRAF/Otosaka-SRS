import { useEffect, useState } from "react";
import { View, Text, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import type { Card } from "../types/deck";

type Props = {
  cards: Card[];
  title: string;
};

// Simple study session: tap the card to flip, then "Again" (card goes to the back of the queue) or "Got it"
export default function ExamView({ cards, title }: Props) {
  const [queue, setQueue] = useState<Card[]>(cards);
  const [flipped, setFlipped] = useState(false);
  const [known, setKnown] = useState(0);
  const [again, setAgain] = useState(0);

  const restart = () => {
    setQueue(cards);
    setFlipped(false);
    setKnown(0);
    setAgain(0);
  };

  // restart when the card set changes (e.g. another filter)
  useEffect(restart, [cards]);

  if (cards.length === 0) {
    return <Text className="text-text text-base">No cards to study here yet.</Text>;
  }

  const current = queue[0];

  if (!current) {
    return (
      <View className="items-center gap-4 mt-10">
        <Text className="text-text text-[32px] font-bold">Done!</Text>
        <Text className="text-text text-base">
          {cards.length} cards · {again} repeats
        </Text>
        <Pressable onPress={restart} className="bg-white rounded-full px-8 py-4 mt-2">
          <Text className="text-black text-xl font-bold">Study again</Text>
        </Pressable>
      </View>
    );
  }

  const next = (gotIt: boolean) => {
    setFlipped(false);
    if (gotIt) {
      setKnown((k) => k + 1);
      setQueue((q) => q.slice(1));
    } else {
      setAgain((a) => a + 1);
      setQueue((q) => [...q.slice(1), q[0]]);
    }
  };

  return (
    <View className="gap-4">
      <View className="flex-row justify-between">
        <Text className="text-text text-base">{title}</Text>
        <Text className="text-text text-base">
          {known}/{cards.length}
        </Text>
      </View>

      <View className="h-1.5 bg-deck rounded-full overflow-hidden">
        <View className="h-full bg-white" style={{ width: `${(known / cards.length) * 100}%` }} />
      </View>

      <Pressable onPress={() => setFlipped((f) => !f)}>
        <LinearGradient
          colors={["#FFFFFF", "#E4E3E1"]}
          style={{ borderRadius: 28, padding: 24, minHeight: 320, justifyContent: "space-between" }}
        >
          <Text className="text-black text-sm">{flipped ? "Answer" : current.type}</Text>
          <Text className="text-black text-[34px] font-bold leading-[40px]">
            {flipped ? current.back || "—" : current.front}
          </Text>
          <Text className="text-black/50 text-sm">{flipped ? "" : "Tap to reveal"}</Text>
        </LinearGradient>
      </Pressable>

      {flipped && (
        <View className="flex-row gap-3">
          <Pressable
            onPress={() => next(false)}
            className="flex-1 items-center rounded-full py-4 border-[1.5px] border-text"
          >
            <Text className="text-text text-xl font-bold">Again</Text>
          </Pressable>
          <Pressable onPress={() => next(true)} className="flex-1 items-center rounded-full py-4 bg-white">
            <Text className="text-black text-xl font-bold">Got it</Text>
          </Pressable>
        </View>
      )}
    </View>
  );
}
