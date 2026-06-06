import { useEffect, useRef } from "react";
import { Animated, Text, View, Image } from "react-native";

export function Loader({ label = "Loading..." }: { label?: string }) {
  const pulseAnim = useRef(new Animated.Value(1)).current;

  useEffect(() => {
    Animated.loop(
      Animated.sequence([
        Animated.timing(pulseAnim, {
          toValue: 1.2,
          duration: 800,
          useNativeDriver: true,
        }),
        Animated.timing(pulseAnim, {
          toValue: 1,
          duration: 800,
          useNativeDriver: true,
        }),
      ])
    ).start();
  }, [pulseAnim]);

  return (
    <View className="flex-1 items-center justify-center gap-6 bg-background">
      <Animated.View style={{ transform: [{ scale: pulseAnim }] }}>
        <Image
          source={require("../../../assets/logo.png")}
          style={{ width: 80, height: 80 }}
          resizeMode="contain"
        />
      </Animated.View>
      <Text className="text-base text-muted font-semibold tracking-wider">{label}</Text>
    </View>
  );
}
