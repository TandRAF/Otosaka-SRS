import { useMemo, useState } from "react";
import { View, Text, ScrollView, Pressable } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useDecks } from "@/features/deck/context/DecksContext";
import SegmentedTabs from "@/features/deck/components/SegmentedTabs";
import TagChip from "@/features/deck/components/TagChip";
import CardItem from "@/features/deck/components/CardItem";
import FilterStack from "@/features/deck/components/FilterStack";
import ExamView from "@/features/deck/components/ExamView";
import { cardsForFilter, cardsWithTags, getDeckTags } from "@/features/deck/utils/cards";

type Tab = "cards" | "filters" | "exam";

const TABS: { id: Tab; label: string }[] = [
  { id: "cards", label: "Cards" },
  { id: "filters", label: "Filters" },
  { id: "exam", label: "Exam" },
];

export default function DeckScreen() {
  // tab + filter live in the URL so the nav bar's play button can switch to exam mode
  const { id, tab: tabParam, filter: filterId } = useLocalSearchParams<{
    id: string;
    tab?: string;
    filter?: string;
  }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { getDeck, addFilter } = useDecks();
  const deck = getDeck(id);

  // temporary UI state
  const [selectedTags, setSelectedTags] = useState<string[]>([]);
  const [showHint, setShowHint] = useState(false);

  const tab: Tab = tabParam === "filters" || tabParam === "exam" ? tabParam : "cards";
  const activeFilter = filterId ? deck?.filters.find((f) => f.id === filterId) : undefined;

  const examCards = useMemo(
    () => (deck ? (activeFilter ? cardsForFilter(deck, activeFilter) : deck.cards) : []),
    [deck, activeFilter]
  );

  if (!deck) {
    return (
      <View className="flex-1 items-center justify-center bg-bg">
        <Text className="text-white">Deck not found</Text>
      </View>
    );
  }

  const allTags = getDeckTags(deck);
  const visibleFilters = deck.filters.filter((f) => selectedTags.every((t) => f.tags.includes(t)));

  const changeTab = (next: Tab) => {
    // Cards / Filters leave the opened filter; Exam keeps it (studies only those cards)
    router.setParams({ tab: next, filter: next === "exam" ? filterId ?? "" : "" });
  };

  const toggleTag = (tag: string) => {
    setShowHint(false);
    setSelectedTags((prev) => (prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]));
  };

  const saveFilter = () => {
    if (selectedTags.length === 0) {
      setShowHint(true);
      return;
    }
    const created = addFilter(deck.id, selectedTags);
    setSelectedTags([]);
    if (created) router.setParams({ tab: "filters", filter: created.id });
  };

  return (
    <ScrollView
      className="flex-1 bg-[#111111]"
      contentContainerClassName="px-4 gap-4"
      contentContainerStyle={{ paddingTop: insets.top + 40, paddingBottom: insets.bottom + 140 }}
    >
      <Text className="text-text text-[44px] font-bold leading-[48px]">{deck.name}</Text>

      <SegmentedTabs tabs={TABS} active={tab} onChange={changeTab} />

      {/* ---- Cards: everything in the deck ---- */}
      {tab === "cards" && (
        <>
          {deck.cards.length === 0 && (
            <Text className="text-text text-base">No cards yet — tap + to add one.</Text>
          )}
          {deck.cards.map((card) => (
            <CardItem key={card.id} card={card} />
          ))}
        </>
      )}

      {/* ---- Filters: tag chips + saved filters ---- */}
      {tab === "filters" && !activeFilter && (
        <>
          <View className="flex-row flex-wrap gap-1">
            {allTags.map((tag) => (
              <TagChip
                key={tag}
                label={tag}
                selected={selectedTags.includes(tag)}
                onPress={() => toggleTag(tag)}
              />
            ))}
            <TagChip label="+" onPress={saveFilter} />
          </View>

          {showHint && (
            <Text className="text-calendar-muted text-sm">
              Select tags first, then tap + to save them as a filter.
            </Text>
          )}

          {selectedTags.length > 0 && (
            <Text className="text-calendar-muted text-sm">
              {cardsWithTags(deck.cards, selectedTags).length} cards match · tap + to save
            </Text>
          )}

          {visibleFilters.map((filter) => (
            <FilterStack
              key={filter.id}
              name={filter.name}
              tags={filter.tags}
              count={cardsForFilter(deck, filter).length}
              onPress={() => router.setParams({ tab: "filters", filter: filter.id })}
            />
          ))}
        </>
      )}

      {/* ---- Filters: one filter opened ---- */}
      {tab === "filters" && activeFilter && (
        <>
          <Pressable onPress={() => router.setParams({ filter: "" })}>
            <Text className="text-text text-[30px] font-bold">{activeFilter.name}</Text>
          </Pressable>
          <View className="flex-row flex-wrap gap-1">
            {activeFilter.tags.map((tag) => (
              <TagChip key={tag} label={tag} />
            ))}
          </View>
          {examCards.map((card) => (
            <CardItem key={card.id} card={card} />
          ))}
        </>
      )}

      {/* ---- Exam ---- */}
      {tab === "exam" && (
        <ExamView cards={examCards} title={activeFilter ? activeFilter.name : "All cards"} />
      )}
    </ScrollView>
  );
}
