import type { ComponentType } from "react";
import { Text, type StyleProp, type TextProps, type ViewStyle } from "react-native";
import MaskedViewBase, { type MaskedViewProps } from "@react-native-masked-view/masked-view";
import {
  LinearGradient as LinearGradientBase,
  type LinearGradientProps,
} from "expo-linear-gradient";

const MaskedView = MaskedViewBase as unknown as ComponentType<MaskedViewProps>;
const LinearGradient = LinearGradientBase as unknown as ComponentType<LinearGradientProps>;

const { streak } = require("@/theme/colors");

type Props = TextProps & {
  className?: string;
  containerStyle?: StyleProp<ViewStyle>; // outer box: margins, alignment
  colors?: readonly [string, string, ...string[]];
  start?: { x: number; y: number };
  end?: { x: number; y: number };
};

export default function GradientText({
  className = "",
  containerStyle,
  colors = [streak.from, streak.to],
  start = { x: 0, y: 0 },
  end = { x: 1, y: 0 },
  children,
  ...rest
}: Props) {
  return (
    <MaskedView
      style={containerStyle}
      maskElement={
        <Text className={className} {...rest}>
          {children}
        </Text>
      }
    >
      <LinearGradient colors={colors} start={start} end={end}>
        <Text className={`${className} opacity-0`} {...rest}>
          {children}
        </Text>
      </LinearGradient>
    </MaskedView>
  );
}