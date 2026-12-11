import type { Metadata, Viewport } from "next"
import { Inter } from "next/font/google"
import { RootProvider } from "fumadocs-ui/provider/next"

import { siteName, siteUrl } from "~/lib/shared"
import "./global.css"

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" })

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${siteName}: React components you own`, template: `%s · ${siteName}` },
  description:
    "Open-source React components, motion and blocks. Install them as source with the shadcn CLI, or let your AI agent add them through the registry and MCP.",
  icons: { icon: "/favicon.svg" },
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#fafaf9" },
    { media: "(prefers-color-scheme: dark)", color: "#101010" },
  ],
}

export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable} suppressHydrationWarning>
      <body className="flex min-h-screen flex-col font-[family-name:var(--font-inter)]">
        <RootProvider theme={{ disableTransitionOnChange: true }}>{children}</RootProvider>
      </body>
    </html>
  )
}
