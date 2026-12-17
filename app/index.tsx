import { ScrollView, Text, View } from "react-native";
import { useRouter } from "expo-router";
import Streak from "@/features/streak/components/Streak";
import DeckCard from "@/features/deck/components/DeckCard";
import { useDecks } from "@/features/deck/context/DecksContext";

export default function HomeScreen() {
  const router = useRouter();
  const { decks } = useDecks();

  return (
    <ScrollView className="flex-1 pt-24 pb-16 bg-bg" contentContainerClassName="p-4 gap-4 pb-40">
      <View className="flex flex-col gap-1">
        <Text className="color-text text-md font-semibold">Good Morning, The Hermit</Text>
        <Text className="color-text text-sm">i see u have a hard exam in 20 days</Text>
      </View>
      <Streak />
      <Text className="color-text text-sm mt-2">Your decks</Text>

      {decks.map((deck) => (
        <DeckCard
          key={deck.id}
          name={deck.name}
          examDate={deck.examDate}
          tags={deck.tags}
          cardCount={deck.cards.length}
          onPress={() => router.push(`/deck/${deck.id}`)}
        />
      ))}
    </ScrollView>
  );
}
