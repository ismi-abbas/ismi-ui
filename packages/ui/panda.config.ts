import { defineConfig } from "@pandacss/dev";

export default defineConfig({
  outdir: "./src/styled-system",
  importMap: "@repo/ui/styled-system",
  prefix: "panda",
  outExtension: "js",
  theme: {
    tokens: {
      colors: {
        gray50: { value: "#F9FAFB" },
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
  utilities: {
    display: { values: "inline-flex" },
    alignItems: { values: "center" },
    justifyContent: { values: "center" },
    borderRadius: { values: "md" },
    fontWeight: { values: "medium" },
    cursor: { values: "pointer" },
    transition: { values: "all 0.2s" },
    bg: { values: "colors" },
    color: { values: "colors" },
    px: { values: "spacing" },
    py: { values: "spacing" },
    fontSize: { values: "fontSizes" },
    border: { values: "1px solid" },
    borderColor: { values: "colors" },
    _hover: { values: "pseudo" },
  },
});
