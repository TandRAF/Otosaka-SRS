import { View, Text, Pressable } from "react-native";

type Props<T extends string> = {
  tabs: { id: T; label: string }[];
  active: T;
  onChange: (id: T) => void;
};

export default function SegmentedTabs<T extends string>({ tabs, active, onChange }: Props<T>) {
  return (
    <View className="flex-row bg-deck rounded-full p-1.5">
      {tabs.map((tab) => {
        const isActive = tab.id === active;
        return (
          <Pressable
            key={tab.id}
            onPress={() => onChange(tab.id)}
            className={`flex-1 items-center py-2.5 rounded-full ${isActive ? "bg-white" : ""}`}
          >
            <Text className={`text-xl ${isActive ? "text-black" : "text-text"}`}>{tab.label}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}
