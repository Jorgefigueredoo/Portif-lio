import type { Config } from "tailwindcss"

const config: Config = {
  content: ["./components/**/*.{ts,tsx}", "./app/**/*.{ts,tsx}"],
  theme: {
    extend: {
      /* Os valores ficam em app/globals.css. */
      colors: {
        page: "rgb(var(--bg) / <alpha-value>)",
        panel: "rgb(var(--panel) / <alpha-value>)",
        "panel-2": "rgb(var(--panel-2) / <alpha-value>)",
        line: "rgb(var(--line) / <alpha-value>)",
        ink: "rgb(var(--txt) / <alpha-value>)",
        "ink-soft": "rgb(var(--txt-soft) / <alpha-value>)",
        "ink-dim": "rgb(var(--txt-dim) / <alpha-value>)",
        accent: "rgb(var(--accent) / <alpha-value>)",
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
      },
    },
  },
}

export default config
