import { View, Text } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import TagChip from "./TagChip";
import type { Card } from "../types/deck";

export default function CardItem({ card }: { card: Card }) {
  return (
    <LinearGradient
      colors={["#FFFFFF", "#E4E3E1"]}
      style={{ borderRadius: 28, padding: 24, gap: 14 }}
    >
      <Text className="text-black text-sm">{card.type}</Text>
      <Text className="text-black text-[28px] font-bold leading-[34px]">
        {card.back ? `${card.front} – ${card.back}` : card.front}
      </Text>
      <View className="w-11 h-11 rounded-full bg-black" />
      {card.tags.length > 0 && (
        <View className="flex-row flex-wrap gap-1 mt-6">
          {card.tags.map((tag) => (
            <TagChip key={tag} label={tag} dark />
          ))}
        </View>
      )}
    </LinearGradient>
  );
}
