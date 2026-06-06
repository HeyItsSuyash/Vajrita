/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{ts,tsx}", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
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
      },
      fontFamily: {
        sans: ["Inter", "System"],
        display: ["Satoshi", "System"],
      },
      fontSize: {
        emergency: ["48px", { lineHeight: "52px", fontWeight: "800" }],
      },
    },
  },
  plugins: [],
};
