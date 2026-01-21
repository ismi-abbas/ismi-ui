import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  include: ["./src/**/*.{js,jsx,ts,tsx}"],
  outdir: "./src/styled-system",
  importMap: "@repo/ui/styled-system",
  theme: {
    extend: {
      tokens: {
        colors: {
          gray50: { value: "#2c4a69" },
          gray100: { value: "#F3F4F6" },
          gray200: { value: "#E5E7EB" },
          gray300: { value: "#D1D5DB" },
          gray900: { value: "#111827" },
          green200: { value: "#86EFAC" },
          green500: { value: "#22C55E" },
        },
      },
      semanticTokens: {
        colors: {
          primary: { value: "{colors.gray50}" },
          success: {
            value: { _light: "{colors.green500}", _dark: "{colors.green200}" },
          },
        },
      },
    },
  },
});
