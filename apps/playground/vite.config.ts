import { fileURLToPath } from "node:url"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig } from "vite"

const registry = (p: string) => fileURLToPath(new URL(`../../registry/${p}`, import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    // The same aliases a user's shadcn project has, so registry files run unchanged.
    alias: [
      { find: /^@\/components\/ui\/(.*)$/, replacement: registry("ui/$1") },
      { find: /^@\/hooks\/(.*)$/, replacement: registry("hooks/$1") },
      { find: /^@\/lib\/(.*)$/, replacement: registry("lib/$1") },
    ],
    // Registry files resolve react from here, not from registry/node_modules.
    dedupe: ["react", "react-dom"],
  },
  server: { port: 4500, fs: { allow: ["../.."] } },
})
