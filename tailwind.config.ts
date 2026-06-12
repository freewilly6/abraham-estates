import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#0A192F",    // deep navy — main background
        coal: "#112240",   // lighter navy panels/cards
        cream: "#FFFFFF",  // white text
        sand: "#8DA2BD",   // muted blue-grey secondary text
        bronze: "#C7DFC5", // soft sage accent
      },
      fontFamily: {
        serif: [
          "Fragment Serif",
          "var(--font-serif)",
          "Georgia",
          "serif",
        ],
        sans: ["var(--font-sans)", "system-ui", "sans-serif"],
        script: ["var(--font-script)", "cursive"],
      },
      letterSpacing: {
        widest2: "0.25em",
      },
    },
  },
  plugins: [],
};

export default config;
