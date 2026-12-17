import { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Pressable,
  ScrollView,
  KeyboardAvoidingView,
  Platform,
} from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Icon from "@/components/Icon";
import { useDecks } from "@/features/deck/context/DecksContext";
import type { CardType } from "@/features/deck/types/deck";

const CARD_TYPES: CardType[] = ["Basic"];

export default function CreateCardScreen() {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { deckId: deckIdParam } = useLocalSearchParams<{ deckId?: string }>();
  const { decks, addCard } = useDecks();

  // Temporary form state (lives only while this page is open)
  const [type, setType] = useState<CardType>("Basic");
  const [deckId, setDeckId] = useState<string | undefined>(deckIdParam ?? decks[0]?.id);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");
  const [tags, setTags] = useState<string[]>([]);
  const [tagDraft, setTagDraft] = useState("");
  const [addingTag, setAddingTag] = useState(false);
  const [openPicker, setOpenPicker] = useState<"type" | "deck" | null>(null);

  const selectedDeck = decks.find((d) => d.id === deckId);
  const canCreate = !!deckId && front.trim() !== "";

  const close = () => (router.canGoBack() ? router.back() : router.replace("/"));

  const commitTag = () => {
    const t = tagDraft.trim();
    if (t && !tags.includes(t)) setTags((prev) => [...prev, t]);
    setTagDraft("");
    setAddingTag(false);
  };

  const handleCreate = () => {
    if (!canCreate) return;
    addCard(deckId!, { type, front: front.trim(), back: back.trim(), tags });
    close();
  };

  return (
    <KeyboardAvoidingView
      behavior={Platform.OS === "ios" ? "padding" : undefined}
      className="flex-1 bg-[#111111]"
    >
      <View
        className="flex-1 px-2 gap-3"
        style={{ paddingTop: insets.top + 40, paddingBottom: insets.bottom + 16 }}
      >
        {/* Type pill */}
        <Pill
          label="Type:"
          value={type}
          onPress={() => setOpenPicker(openPicker === "type" ? null : "type")}
        />
        {openPicker === "type" && (
          <Options
            options={CARD_TYPES.map((t) => ({ id: t, label: t }))}
            selectedId={type}
            onSelect={(id) => {
              setType(id as CardType);
              setOpenPicker(null);
            }}
          />
        )}

        {/* Deck pill */}
        <Pill
          label="Deck"
          value={selectedDeck?.name ?? "Choose deck"}
          onPress={() => setOpenPicker(openPicker === "deck" ? null : "deck")}
        />
        {openPicker === "deck" && (
          <Options
            options={decks.map((d) => ({ id: d.id, label: d.name }))}
            selectedId={deckId}
            onSelect={(id) => {
              setDeckId(id);
              setOpenPicker(null);
            }}
          />
        )}

        {/* Card */}
        <View className="flex-1 bg-white rounded-[24px] p-6">
          <ScrollView className="flex-1" keyboardShouldPersistTaps="handled">
            <TextInput
              value={front}
              onChangeText={setFront}
              placeholder="Front"
              placeholderTextColor="#9a9a9a"
              multiline
              className="text-black text-[32px] font-bold"
            />
            <View className="h-[1px] bg-black/10 my-4" />
            <TextInput
              value={back}
              onChangeText={setBack}
              placeholder="Back"
              placeholderTextColor="#9a9a9a"
              multiline
              className="text-black text-xl"
            />
          </ScrollView>

          {/* Tags */}
          <View className="flex-row flex-wrap gap-2 mt-4">
            {tags.map((tag) => (
              <Pressable
                key={tag}
                onPress={() => setTags((prev) => prev.filter((t) => t !== tag))}
                className="rounded-full bg-black px-4 py-2"
              >
                <Text className="text-white text-base">{tag} ×</Text>
              </Pressable>
            ))}

            {addingTag ? (
              <TextInput
                autoFocus
                value={tagDraft}
                onChangeText={setTagDraft}
                onSubmitEditing={commitTag}
                onBlur={commitTag}
                placeholder="Tag"
                placeholderTextColor="#9a9a9a"
                className="rounded-full border-[1px] border-black px-4 py-2 min-w-[100px] text-black text-base"
              />
            ) : (
              <Pressable
                onPress={() => setAddingTag(true)}
                className="rounded-full border-[1px] border-black px-6 py-2"
              >
                <Text className="text-black text-base">Add Tag +</Text>
              </Pressable>
            )}
          </View>
        </View>

        {/* Actions */}
        <View className="flex-row items-center justify-between">
          <Pressable
            onPress={handleCreate}
            disabled={!canCreate}
            className={`flex-row items-center gap-3 bg-white rounded-full px-9 py-5 active:opacity-80 ${
              canCreate ? "" : "opacity-50"
            }`}
          >
            <Text className="text-black text-xl font-bold">Create</Text>
            <Icon name="create" size={18} />
          </Pressable>

          <Pressable onPress={close} className="px-8 py-5">
            <Text className="text-white text-xl font-bold underline">Discard</Text>
          </Pressable>
        </View>
      </View>
    </KeyboardAvoidingView>
  );
}

function Pill({ label, value, onPress }: { label: string; value: string; onPress: () => void }) {
  return (
    <Pressable
      onPress={onPress}
      className="self-start flex-row items-center bg-white rounded-full pl-9 pr-1.5 py-1.5 gap-4 active:opacity-90"
    >
      <Text className="text-black text-xl font-bold">{label}</Text>
      <View className="bg-black rounded-full px-6 py-2.5">
        <Text className="text-white text-xl font-bold">{value}</Text>
      </View>
    </Pressable>
  );
}

function Options({
  options,
  selectedId,
  onSelect,
}: {
  options: { id: string; label: string }[];
  selectedId?: string;
  onSelect: (id: string) => void;
}) {
  return (
    <View className="flex-row flex-wrap gap-2">
      {options.map((o) => {
        const selected = o.id === selectedId;
        return (
          <Pressable
            key={o.id}
            onPress={() => onSelect(o.id)}
            className={`rounded-full px-5 py-2.5 border-[1px] border-white ${
              selected ? "bg-white" : ""
            }`}
          >
            <Text className={`text-base font-semibold ${selected ? "text-black" : "text-white"}`}>
              {o.label}
            </Text>
          </Pressable>
        );
      })}
    </View>
  );
}
