import type { Config } from "tailwindcss";

// Blue is the accent, with yellow for the download button only; the paintings carry the rest of the colour. Shared with the app.
const config: Config = {
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/site/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#14284B",
        body: "#46536B",
        muted: "#64708A",
        brand: { DEFAULT: "#1F4E8C", dark: "#14284B", bright: "#2F6BBF" },
        // Only for the download button.
        sun: { DEFAULT: "#F9C75F", dark: "#F2B93F" },
        sky: { DEFAULT: "#A9CBF1", soft: "#EDF2F9" },
        page: { DEFAULT: "#F6F7F9", deep: "#ECEFF4" },
        line: "#E3E6EC",
        good: "#1E6B45",
      },
      fontFamily: { sans: ["var(--font-sans)", "system-ui", "sans-serif"] },
      boxShadow: {
        paper: "0 1px 0 rgba(255,255,255,.7) inset, 0 0 0 1px rgba(20,40,75,.07), 0 18px 36px -16px rgba(20,40,75,.35)",
        window: "0 40px 80px -36px rgba(20,40,75,.45)",
      },
    },
  },
  plugins: [],
};

export default config;
