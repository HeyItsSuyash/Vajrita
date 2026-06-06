import { Text, View } from "react-native";
import { Button } from "./Button";

interface ErrorStateProps {
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function ErrorState({ title, message, actionLabel, onAction }: ErrorStateProps) {
  return (
    <View className="rounded-3xl border border-[rgba(229,9,20,0.3)] bg-panelElevated p-5">
      <Text className="text-lg font-bold text-white">{title}</Text>
      <Text className="mt-2 text-sm leading-6 text-muted">{message}</Text>
      {actionLabel && onAction ? (
        <View className="mt-4">
          <Button variant="danger" onPress={onAction}>
            {actionLabel}
          </Button>
        </View>
      ) : null}
    </View>
  );
}
