import { View, Text, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import TagChip from "./TagChip";

type Props = {
  name: string;
  tags: string[];
  count: number;
  onPress?: () => void;
};

// Dark card with light "cards" stacked behind it on the right
export default function FilterStack({ name, tags, count, onPress }: Props) {
  return (
    <Pressable onPress={onPress} className="active:opacity-90">
      <View className="absolute top-0 bottom-0 left-0 right-0 rounded-[28px] bg-[#C9C9C9]" />
      <View className="absolute top-0 bottom-0 left-0 right-2.5 rounded-[28px] bg-[#DCDCDC]" />
      <View className="absolute top-0 bottom-0 left-0 right-5 rounded-[28px] bg-[#EDEDED]" />

      <LinearGradient
        colors={["#1F1F1F", "#2B2B2B"]}
        start={{ x: 0, y: 0 }}
        end={{ x: 1, y: 1 }}
        style={{ borderRadius: 28, padding: 24, marginRight: 46, gap: 22 }}
      >
        <Text className="text-text text-[30px] font-bold">{name}</Text>
        <View className="w-11 h-11 rounded-full bg-[#E6E6E6] border-[4px] border-[#151515]" />
        <View className="flex-row items-end justify-between">
          <View className="flex-row flex-wrap gap-1 flex-1">
            {tags.map((tag) => (
              <TagChip key={tag} label={tag} />
            ))}
          </View>
          <View className="flex-row items-center gap-1.5">
            <Text className="text-text text-[28px] font-bold">{count}</Text>
            <CardsGlyph />
          </View>
        </View>
      </LinearGradient>
    </Pressable>
  );
}

function CardsGlyph() {
  return (
    <View className="w-6 h-6">
      <View className="absolute left-2 top-0 w-4 h-5 rounded-[3px] bg-text" style={{ transform: [{ rotate: "15deg" }] }} />
      <View className="absolute left-0 top-1 w-4 h-5 rounded-[3px] border-2 border-text bg-bg" style={{ transform: [{ rotate: "-10deg" }] }} />
    </View>
  );
}
