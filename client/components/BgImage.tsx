import { Image, View, type ImageSourcePropType, type ViewProps } from "react-native";

type Props = ViewProps & {
  source: ImageSourcePropType;
  className?: string;
  imageClassName?: string;
  resizeMode?: "cover" | "contain" | "stretch" | "repeat" | "center";
};

export default function BgImage({
  source,
  className = "",
  imageClassName = "",
  resizeMode = "cover",
  children,
  ...rest
}: Props) {
  return (
    <View className={`overflow-hidden ${className}`} {...rest}>
      <Image
        source={source}
        resizeMode={resizeMode}
        className={`absolute inset-0 w-full h-full ${imageClassName}`}
      />
      {children}
    </View>
  );
}