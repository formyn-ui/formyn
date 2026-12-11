import { fileURLToPath } from "node:url"
import { createMDX } from "fumadocs-mdx/next"

const monorepoRoot = fileURLToPath(new URL("../..", import.meta.url))

/** @type {import('next').NextConfig} */
const config = {
  reactStrictMode: true,
  // Demos and components are imported straight from /registry.
  turbopack: { root: monorepoRoot },
  outputFileTracingRoot: monorepoRoot,
  async rewrites() {
    return [{ source: "/docs/:path*.md", destination: "/llms.mdx/docs/:path*.md" }]
  },
  async headers() {
    // The shadcn CLI fetches registry JSON cross-origin.
    return [{ source: "/r/:path*", headers: [{ key: "Access-Control-Allow-Origin", value: "*" }] }]
  },
}

export default createMDX()(config)
