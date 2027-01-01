import { defineConfig } from "@playwright/test";
export default defineConfig({
  outputDir: "test-results",
  timeout: 40000,
});
