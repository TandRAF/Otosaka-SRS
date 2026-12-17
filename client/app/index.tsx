import { ScrollView, Text, Pressable, View } from "react-native";
import Streak from "@/features/streak/components/Streak";

export default function HomeScreen() {

  return (
    <ScrollView className="flex-1 pt-24 pb-16 bg-bg" contentContainerClassName="p-4 gap-4">
      <View className="flex flex-col gap-1">
        <Text className="color-text text-md font-semibold">Good Morning, The Hermit</Text>
        <Text className="color-text text-sm">i see u have a hard exam in 20 days</Text>
      </View>
      <Streak />
      <Text className="color-text text-sm mt-2">Your decks</Text>
    </ScrollView>
  );
}