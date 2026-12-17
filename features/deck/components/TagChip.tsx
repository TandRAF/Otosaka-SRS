import { Pressable, Text } from "react-native";

type Props = {
  label: string;
  selected?: boolean;
  dark?: boolean; // black outline + black text, for use on white cards
  onPress?: () => void;
};

export default function TagChip({ label, selected, dark, onPress }: Props) {
  const color = dark ? "border-black" : "border-text";
  const bg = selected ? (dark ? "bg-black" : "bg-white") : "";
  const text = selected ? (dark ? "text-white" : "text-black") : dark ? "text-black" : "text-text";

  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      className={`rounded-full border-[1.5px] px-3 py-1 ${color} ${bg}`}
    >
      <Text className={`text-base ${text}`}>{label}</Text>
    </Pressable>
  );
}
