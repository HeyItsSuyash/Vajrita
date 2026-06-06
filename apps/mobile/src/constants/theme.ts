export const theme = {
  colors: {
    background: "#0D0D0D",
    panel: "#1A1A1A",
    panelElevated: "#232323",
    accent: "#E50914",
    accentMuted: "#B20610",
    text: "#FFFFFF",
    muted: "#A1A1A1",
    border: "rgba(255,255,255,0.04)",
    success: "#00C853",
    warning: "#f59e0b",
  },
  emergencyDurations: [
    { label: "15 mins", value: "15m" },
    { label: "1 hour", value: "1h" },
    { label: "Until stopped", value: "until_stopped" },
  ] as const,
};

export const DEFAULT_RINGTONE_URL =
  "https://actions.google.com/sounds/v1/alarms/phone_alerts_and_rings.ogg";

export const surfaceShadow = {
  shadowColor: "#000000",
  shadowOpacity: 0.12,
  shadowRadius: 20,
  shadowOffset: { width: 0, height: 8 },
  elevation: 4,
} as const;
