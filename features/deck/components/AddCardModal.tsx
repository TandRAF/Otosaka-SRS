import { useEffect, useState } from "react";
import { Modal, View, Text, TextInput, Pressable, ScrollView, KeyboardAvoidingView, Platform } from "react-native";
import { useDecks } from "../context/DecksContext";

type Props = {
  visible: boolean;
  onClose: () => void;
  defaultDeckId?: string;
};

export default function AddCardModal({ visible, onClose, defaultDeckId }: Props) {
  const { decks, addCard } = useDecks();

  // Temporary form state, only lives while the modal is open
  const [deckId, setDeckId] = useState<string | undefined>(defaultDeckId ?? decks[0]?.id);
  const [front, setFront] = useState("");
  const [back, setBack] = useState("");

  useEffect(() => {
    if (visible) {
      setDeckId(defaultDeckId ?? decks[0]?.id);
      setFront("");
      setBack("");
    }
  }, [visible]);

  const canSave = !!deckId && front.trim() !== "" && back.trim() !== "";

  const handleSave = () => {
    if (!canSave) return;
    addCard(deckId!, { type: "Basic", front: front.trim(), back: back.trim(), tags: [] });
    onClose();
  };

  return (
    <Modal visible={visible} transparent animationType="slide" onRequestClose={onClose}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        className="flex-1 justify-end bg-black/60"
      >
        <Pressable className="flex-1" onPress={onClose} />

        <View className="bg-deck rounded-t-[32px] p-6 pb-10 gap-4">
          <Text className="text-text text-md font-bold">New card</Text>

          <Text className="text-text text-sm">Deck</Text>
          <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerClassName="gap-2">
            {decks.map((deck) => {
              const selected = deck.id === deckId;
              return (
                <Pressable
                  key={deck.id}
                  onPress={() => setDeckId(deck.id)}
                  className={`rounded-full px-4 py-2 border-[1px] ${
                    selected ? "bg-primary border-primary" : "border-text"
                  }`}
                >
                  <Text className="text-text text-sm">{deck.name}</Text>
                </Pressable>
              );
            })}
          </ScrollView>

          <TextInput
            value={front}
            onChangeText={setFront}
            placeholder="Front (question)"
            placeholderTextColor="#9a9a9a"
            className="bg-bg text-text rounded-2xl px-4 py-3"
          />
          <TextInput
            value={back}
            onChangeText={setBack}
            placeholder="Back (answer)"
            placeholderTextColor="#9a9a9a"
            multiline
            className="bg-bg text-text rounded-2xl px-4 py-3 min-h-[80px]"
          />

          <View className="flex-row gap-3 mt-2">
            <Pressable onPress={onClose} className="flex-1 rounded-full py-4 items-center border-[1px] border-text">
              <Text className="text-text font-semibold">Cancel</Text>
            </Pressable>
            <Pressable
              onPress={handleSave}
              disabled={!canSave}
              className={`flex-1 rounded-full py-4 items-center bg-white ${canSave ? "" : "opacity-40"}`}
            >
              <Text className="text-black font-semibold">Add card</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
    </Modal>
  );
}
