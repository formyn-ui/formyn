import { fileURLToPath } from "node:url"
import { defineConfig } from "vitest/config"

const here = (p: string) => fileURLToPath(new URL(p, import.meta.url))

export default defineConfig({
  resolve: {
    // Same aliases a user's shadcn project has, so files ship unchanged.
    alias: [
      { find: /^@\/components\/ui\/(.*)$/, replacement: here("./ui/$1") },
      { find: /^@\/hooks\/(.*)$/, replacement: here("./hooks/$1") },
      { find: /^@\/lib\/(.*)$/, replacement: here("./lib/$1") },
    ],
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./test/setup.ts"],
    include: ["**/*.test.{ts,tsx}"],
  },
})
