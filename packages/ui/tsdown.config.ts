import { defineConfig } from "tsdown";

export default defineConfig({
  entry: ["./src/index.ts"],
  format: ["esm"], // 'esm' is standard for modern UI libs; add 'cjs' if you need legacy support
  target: "esnext",
  clean: true, // Wipes the dist folder before building
  dts: true, // Generates .d.ts type definitions
  skipNodeModulesBundle: true, // Prevents bundling dependencies (like React) into your output
});
