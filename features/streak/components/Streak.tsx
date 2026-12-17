import React from "react";
import { View, Text, StyleSheet } from "react-native";
import { LinearGradient } from "expo-linear-gradient";
import { useStreak } from "../hooks/useStreak";
import { getDayNumber } from "@/lib/date";
import Icon from "@/components/Icon";
import BgImage from "@/components/BgImage";
import GradientText from "@/components/GradientText";

const { streak: streakColors } = require("@/theme/colors");
const { streakText } = require("@/theme/colors");

export default function Streak() {
  const { data } = useStreak();

  return (
    <View className="gap-3">
      <View className="flex-row w-full justify-between">
        {data?.week.map((day) =>
          day.completed ? (
            <View
              key={day.day}
              className="size-12 rounded-full overflow-hidden items-center justify-center"
            >
              <LinearGradient
                colors={[streakColors.from, streakColors.to]}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                style={StyleSheet.absoluteFill}
              />
              <Icon name="check" />
            </View>
          ) : (
            <View
              key={day.day}
              className={`size-12 rounded-full items-center justify-center ${
                day.isToday ? "border-2 border-streak" : ""
              }`}
            >
              <Text className="text-white">{getDayNumber(day.day)}</Text>
            </View>
          ),
        )}
      </View>

        <BgImage source={require("@/assets/images/streak-bg.jpg")} className="h-[353px] rounded-block">
            <View className="w-full justify-center">
                <GradientText 
                className="text-[120px] text-center w-fit leading-[100%] font-bold"
                style={{ lineHeight: 120, includeFontPadding: false }}
                colors={[streakText.from, streakText.to]}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
                >
                {data?.currentStreak ?? 0}
                </GradientText>
               <GradientText 
                className="text-[24px w-fit text-center leading-[100%] font-bold"
                containerStyle={{ marginTop: -20 }}
                colors={[streakText.from, streakText.to]}
                start={{ x: 0.5, y: 0 }}
                end={{ x: 0.5, y: 1 }}
               >
                Days Streak
                </GradientText>
            </View>
        </BgImage>
    </View>
  );
}