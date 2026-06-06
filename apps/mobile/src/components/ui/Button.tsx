import type { PropsWithChildren } from "react";
import { ActivityIndicator, Pressable, Text } from "react-native";

interface ButtonProps extends PropsWithChildren {
  onPress?: () => void;
  loading?: boolean;
  disabled?: boolean;
  variant?: "primary" | "secondary" | "danger" | "ghost";
}

const variants = {
  primary: "bg-accent",
  secondary: "bg-panelElevated border border-[rgba(255,255,255,0.05)]",
  danger: "bg-accentMuted",
  ghost: "bg-transparent border border-[rgba(255,255,255,0.04)]",
};

const textVariants = {
  primary: "text-white",
  secondary: "text-text",
  danger: "text-white",
  ghost: "text-text",
};

const spinnerColors = {
  primary: "#ffffff",
  secondary: "#ffffff",
  danger: "#ffffff",
  ghost: "#ffffff",
};

export function Button({
  children,
  onPress,
  loading = false,
  disabled = false,
  variant = "primary",
}: ButtonProps) {
  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      className={`h-14 items-center justify-center rounded-2xl px-5 ${variants[variant]} ${
        disabled ? "opacity-50" : ""
      }`}
    >
      {loading ? (
        <ActivityIndicator color={spinnerColors[variant]} />
      ) : (
        <Text className={`text-base font-bold ${textVariants[variant]}`}>{children}</Text>
      )}
    </Pressable>
  );
}
