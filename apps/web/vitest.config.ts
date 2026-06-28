import { fileURLToPath } from "node:url";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],
  test: {
    environment: "jsdom",
    env: {
      API_BASE_URL: "http://localhost:3000/api",
      AUTH_SECRET: "replace-with-at-least-32-characters",
      NEXT_PUBLIC_API_BASE_URL: "/api",
      NEXT_PUBLIC_APP_NAME: "bulletproof-nextjs-monorepo",
      NEXT_PUBLIC_APP_URL: "http://localhost:3000",
    },
    setupFiles: ["./src/test/setup.ts"],
    globals: false,
    exclude: ["e2e/**", "node_modules/**", ".next/**"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: [
        ".next/**",
        "coverage/**",
        "node_modules/**",
        "src/app/**",
        "**/*.config.*",
        "**/*.d.ts",
      ],
    },
  },
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
