import "../global.css";
import { View } from "react-native";
import { Stack, usePathname } from "expo-router";
import BottomNav from "@/layouts/BottomNav";
import { QueryProvider } from "@/lib/query-provider";
import { DecksProvider } from "@/features/deck/context/DecksContext";

export default function RootLayout() {
  const pathname = usePathname();
  const hideNav = pathname.startsWith("/create");

  return (
    <QueryProvider>
      <DecksProvider>
      <View className="flex-1 bg-[#111111]">
        <Stack
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: "#111111" },
          }}
        >
          <Stack.Screen name="index" />
          <Stack.Screen name="profile" />
          <Stack.Screen name="deck/[id]" />
          <Stack.Screen name="create" options={{ animation: "slide_from_bottom" }} />
        </Stack>

        {!hideNav && (
          <View className="absolute bottom-0 left-0 right-0">
            <BottomNav />
          </View>
        )}
      </View>
      </DecksProvider>
    </QueryProvider>
  );
}