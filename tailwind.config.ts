import type { Config } from "tailwindcss"

const withAlpha = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        cream: withAlpha("--cream"),
        ink: withAlpha("--ink"),
        terracotta: withAlpha("--terracotta"),
        teal: withAlpha("--teal"),
        plum: withAlpha("--plum"),
        gold: withAlpha("--gold"),
        clay: withAlpha("--clay"),
      },
    },
  },
  plugins: [],
}
export default config
