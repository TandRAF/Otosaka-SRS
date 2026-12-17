import { View, Pressable } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useRouter, usePathname, useGlobalSearchParams } from "expo-router";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import Icon from "@/components/Icon";

export default function BottomNav() {
  const router = useRouter();
  const pathname = usePathname();
  const params = useGlobalSearchParams<{ tab?: string }>();
  const insets = useSafeAreaInsets();

  const deckId = pathname.match(/^\/deck\/([^/]+)/)?.[1];
  const onDecks = pathname === "/" || !!deckId;
  const showPlay = !!deckId && params.tab !== "exam";

  return (
    <LinearGradient
      colors={["rgba(17,17,17,0)", "rgba(17,17,17,0.9)", "#111111"]}
      locations={[0, 0.5, 1]}
      className="absolute bottom-0 left-0 right-0"
    >
      <View
        className="flex-row justify-between items-center px-6 pt-4"
        style={{ paddingBottom: insets.bottom + 12 }}
      >
        <View className="flex-row gap-2">
          <Pressable
            onPress={() => router.push(deckId ? `/create?deckId=${deckId}` : "/create")}
            className="w-16 h-16 rounded-full bg-white items-center justify-center active:opacity-80"
          >
            <Icon name="create" />
          </Pressable>

          {showPlay && (
            <Pressable
              onPress={() => router.setParams({ tab: "exam" })}
              className="w-16 h-16 rounded-full bg-white items-center justify-center active:opacity-80"
            >
              <Icon name="play" />
            </Pressable>
          )}
        </View>

        <View className="flex-row items-center bg-black rounded-full p-1.5">
          <Pressable
            onPress={() => router.navigate("/profile")}
            className="px-5 py-3 items-center justify-center"
          >
            <Icon name="profile" />
          </Pressable>

          <Pressable
            onPress={() => router.navigate("/")}
            className={`w-16 h-16 rounded-full items-center justify-center ${onDecks ? "bg-white" : ""}`}
          >
            <Icon name="decks" />
          </Pressable>
        </View>
      </View>
    </LinearGradient>
  );
}
