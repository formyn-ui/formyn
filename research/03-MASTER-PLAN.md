# Formyn UI — Master Plan

**Positioning:** _The open-source, AI-native design system. Primitives, motion, blocks and full sites in one token system, available from the web, npm, an MCP server and an agent skill._
Tagline from the brand kit: **"Interfaces with intention."**

---

## 1. Product shape: one source, five outputs

```
               ┌──────────────── packages/registry (single source of truth: .tsx + meta) ───────────────┐
               │                                                                                     │
   formyn.dev (docs + live preview)   /r/*.json (shadcn registry)   formyn CLI   @formyn/mcp   skills/ + llms.txt
        humans browse & copy           npx shadcn add @formyn/x      npx @formyn/cli    AI agents     AI agents
```

Every item is written once and appears automatically in all five channels.

### Per-item metadata (extends the shadcn `registry-item.json`)

```jsonc
{
  "name": "marquee",
  "type": "registry:component",
  "title": "Marquee",
  "description": "Infinite scrolling row of content; pauses on hover.",
  "categories": ["motion", "scroll"],
  "meta": {
    "provenance": "adapted-from:magicui@<sha> (MIT)", // or "original" / "concept-only"
    "a11y": { "reducedMotion": "static", "keyboard": true },
    "perf": { "js_kb": 2.1, "webgl": false },
    "useWhen": "logo clouds, testimonial walls", // fed to MCP / skill for composition
    "avoidWhen": "critical content users must read",
  },
}
```

---

## 2. Repository architecture

```
formyn-ui/                      (pnpm workspaces + Turborepo)
├─ apps/
│  └─ www/                      Next.js 15/16 + Fumadocs → formyn.dev (landing, docs, previews, /r, /mcp, llms.txt)
├─ packages/
│  ├─ registry/                 all components, blocks, templates (.tsx) + registry.json
│  ├─ tokens/                   @formyn/tokens: CSS vars, Tailwind v4 @theme, JSON (Figma-ready)
│  ├─ motion/                   @formyn/motion: shared hooks, spring/ease presets, reduced-motion helpers
│  ├─ cli/                      formyn: init | add | list | template | theme | mcp init
│  └─ mcp/                      @formyn/mcp: stdio + HTTP MCP server reading /r/registry.json
├─ skills/
│  ├─ formyn/SKILL.md           how to install/use components correctly
│  ├─ formyn-landing/SKILL.md   compose landing pages from blocks (taste rules, section order)
│  └─ formyn-theme/SKILL.md     retheme via tokens
├─ templates/                   full-site templates (also mirrored as GitHub template repos)
├─ brand/                       ← existing Formyn-UI-Brand-Kit (logo only for now)
└─ THIRD_PARTY_NOTICES.md
```

### Tech choices

| Concern         | Choice                                                                                     | Why                                                                          |
| --------------- | ------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------- |
| Framework       | React 19 + TypeScript                                                                      | Covers ~95% of this market                                                   |
| Styling         | Tailwind CSS v4 (CSS-first `@theme`) + CSS variables                                       | Same base as shadcn and HeroUI v3                                            |
| Primitives base | Radix UI, with a Base UI variant later (shadcn now supports both)                          | Accessibility comes built in                                                 |
| Motion          | `motion` (motion/react) by default. GSAP only for scroll-heavy blocks                      | Small and declarative. GSAP is now free                                      |
| WebGL           | `ogl` (light) by default, `three` only when needed. Always lazy-loaded                     | Keeps the perf budget                                                        |
| Docs            | Fumadocs (MDX)                                                                             | The same stack as the shadcn site, with built-in search and llms.txt support |
| Tests           | Vitest + Testing Library, Playwright visual snapshots (light/dark × 3 viewports), axe a11y | Quality gates                                                                |
| Release         | Changesets → npm. Registry deploys with the site                                           |                                                                              |
| Hosting         | Vercel (or Cloudflare)                                                                     | Free for OSS                                                                 |
| License         | **MIT**                                                                                    | Maximum adoption                                                             |

### Quality gate (CI blocks a merge unless all of these pass)

1. axe: zero violations. Full keyboard path.
2. `prefers-reduced-motion` gives a static or crossfade fallback.
3. Light and dark both correct (visual snapshot).
4. Bundle budget: effect components ≤ 8 kB gzip (WebGL ones are lazy-loaded with a poster fallback).
5. `provenance` field present. Clean-room items include their spec link.

---

## 3. Color scheme

> **Decision (2026-12-11):** these brand colors apply **only to the Formyn website, landing page and brand assets** (`apps/www/styles/brand.css`). Components stay unbranded: they use neutral semantic tokens and follow the user's theme. Each template carries its own palette. See `plan/ARCHITECTURE.md` §6. Architecture (§1–2 here) is superseded by `plan/ARCHITECTURE.md`. The "fork" approach is superseded by `plan/LICENSING-AND-ATTRIBUTION.md`.

Constraint from you: use **only the logo** from the brand kit. The brand kit's monochrome palette is treated as a draft. The logo is a solid black/white geometric F, so the system has to **frame a monochrome mark** and add **one signal color** that no competitor owns:

| Library               | Signature color                                     |
| --------------------- | --------------------------------------------------- |
| shadcn                | pure neutral (zinc/black)                           |
| Magic UI              | purple/violet                                       |
| Aceternity            | dark + indigo/cyan glows                            |
| React Bits            | electric purple                                     |
| HeroUI                | blue                                                |
| **Formyn (proposed)** | **warm graphite + "Ember" orange** (open territory) |

### Recommended: **Graphite + Ember** (option A)

The base is warm-neutral graphite (hue 85, nearly achromatic, so the black logo sits naturally on it). **Ember** (a vivid red-orange) is used sparingly: focus rings, the primary CTA, active nav, links, code highlights, and the cursor accent in demos. It reads as "intentional" (a precise single accent) and keeps the docs as quiet as the brand mood board.

#### Neutral, "Graphite" (OKLCH, with sRGB hex)

| Step | OKLCH                   | Hex       |
| ---- | ----------------------- | --------- |
| 50   | `oklch(0.985 0.004 85)` | `#FBFAF7` |
| 100  | `oklch(0.968 0.004 85)` | `#F6F4F1` |
| 200  | `oklch(0.922 0.004 85)` | `#E6E5E2` |
| 300  | `oklch(0.870 0.004 85)` | `#D5D4D1` |
| 400  | `oklch(0.708 0.004 85)` | `#A2A19E` |
| 500  | `oklch(0.556 0.004 85)` | `#747371` |
| 600  | `oklch(0.442 0.004 85)` | `#545351` |
| 700  | `oklch(0.372 0.004 85)` | `#41403E` |
| 800  | `oklch(0.274 0.004 85)` | `#282725` |
| 900  | `oklch(0.208 0.004 85)` | `#191816` |
| 950  | `oklch(0.150 0.004 85)` | `#0C0B09` |

#### Accent, "Ember" (gamut-safe, chroma tapered at the ends)

| Step    | OKLCH                   | Hex           | Contrast on white / on Graphite-950                          |
| ------- | ----------------------- | ------------- | ------------------------------------------------------------ |
| 50      | `oklch(0.975 0.018 38)` | `#FFF3EE`     | –                                                            |
| 100     | `oklch(0.95 0.04 38)`   | `#FFE6DC`     | –                                                            |
| 200     | `oklch(0.90 0.08 38)`   | `#FFCCB8`     | –                                                            |
| 300     | `oklch(0.83 0.13 38)`   | `#FFA889`     | – / 10.5                                                     |
| 400     | `oklch(0.75 0.17 38)`   | `#FF8259`     | 2.5 / **8.0** ← text/links in dark mode                      |
| **500** | `oklch(0.68 0.195 38)`  | **`#F8612E`** | 3.1 / **6.3** ← **brand accent, button fill with dark text** |
| 600     | `oklch(0.61 0.19 38)`   | `#DC4C15`     | 4.1 / 4.8 ← hover state                                      |
| 700     | `oklch(0.53 0.165 38)`  | `#B73D10`     | **5.7** ← text/links in light mode                           |
| 800     | `oklch(0.45 0.135 38)`  | `#903210`     | 7.9                                                          |
| 900     | `oklch(0.38 0.105 38)`  | `#6F2912`     | 10.5                                                         |
| 950     | `oklch(0.27 0.07 38)`   | `#42170A`     | 15.4                                                         |

> Contrast rule (calculated): the primary button is Ember-500 with **Graphite-950 text** (6.3:1, passes AA). White text on Ember-500 fails (3.1:1), so it is never used. Links use Ember-700 on light and Ember-400 on dark.

#### Semantic tokens (shadcn-compatible names, so every forked component works unchanged)

```css
@theme inline {
  /* Tailwind v4 mapping lives in @formyn/tokens */
}

:root {
  --background: oklch(0.985 0.004 85); /* graphite-50 */
  --foreground: oklch(0.15 0.004 85); /* graphite-950 */
  --card: oklch(1 0 0);
  --card-foreground: var(--foreground);
  --popover: oklch(1 0 0);
  --popover-foreground: var(--foreground);
  --primary: oklch(0.208 0.004 85); /* graphite-900: default buttons stay monochrome */
  --primary-foreground: oklch(0.985 0.004 85);
  --accent-brand: oklch(0.68 0.195 38); /* ember-500: CTA, highlights */
  --accent-brand-foreground: oklch(0.15 0.004 85);
  --secondary: oklch(0.968 0.004 85);
  --secondary-foreground: oklch(0.208 0.004 85);
  --muted: oklch(0.968 0.004 85);
  --muted-foreground: oklch(0.442 0.004 85); /* 600 → 7.4:1 */
  --accent: oklch(0.968 0.004 85); /* shadcn "accent" = hover surface */
  --accent-foreground: oklch(0.208 0.004 85);
  --border: oklch(0.922 0.004 85);
  --input: oklch(0.87 0.004 85);
  --ring: oklch(0.68 0.195 38); /* ember focus ring: signature detail */
  --link: oklch(0.53 0.165 38);
  --destructive: oklch(0.577 0.215 27);
  --success: oklch(0.62 0.15 150);
  --warning: oklch(0.78 0.15 80);
  --info: oklch(0.62 0.13 240);
  --radius: 0.625rem;
}
.dark {
  --background: oklch(0.15 0.004 85);
  --foreground: oklch(0.968 0.004 85);
  --card: oklch(0.208 0.004 85);
  --popover: oklch(0.208 0.004 85);
  --primary: oklch(0.968 0.004 85);
  --primary-foreground: oklch(0.15 0.004 85);
  --secondary: oklch(0.274 0.004 85);
  --muted: oklch(0.274 0.004 85);
  --muted-foreground: oklch(0.708 0.004 85); /* 7.6:1 */
  --accent: oklch(0.274 0.004 85);
  --border: oklch(1 0 0 / 10%);
  --input: oklch(1 0 0 / 15%);
  --ring: oklch(0.75 0.17 38);
  --link: oklch(0.75 0.17 38);
}
```

**Usage ratio:** about 90% graphite, 8% neutral surfaces, ≤2% ember. Component _demos_ may use expressive color, as GUIDELINES.md allows. The chrome stays monochrome.

### Alternatives, if Ember doesn't feel right

- **B. Graphite + Indigo** `oklch(0.60 0.20 272)` ≈ `#5A70F5`. Safe and techy, but close to HeroUI and Aceternity.
- **C. Graphite + Acid Lime** `oklch(0.82 0.18 128)` ≈ `#A2D94B`. Very distinctive on dark. Only usable as a fill with dark text (1.7:1 on white).
- **D. Pure monochrome** (the brand kit draft): ink/graphite/ash/mist/porcelain. Elegant, but hard to tell apart from shadcn.

Typography (from the logo): **Inter Variable** for UI and headings, **Geist Mono** or **JetBrains Mono** for code.

---

## 4. formyn.dev website

### Information architecture

```
/                       Landing (itself built 100% from Formyn blocks: dogfooding)
/docs                   Introduction · Installation (CLI / shadcn / npm / MCP / Skills) · Theming · Tokens · Motion & a11y · Contributing
/docs/components/[x]    Live preview · Code tab · Install tabs (formyn | shadcn | manual) · Props table · Variants · A11y notes · "Ask AI" (copy prompt / open in Claude)
/blocks                 Filterable gallery by category → /blocks/[x] with full-width responsive iframe + copy
/templates              Card gallery → /templates/[x] full-screen preview, "Use template" (CLI cmd, GitHub template, Deploy)
/themes                 Live theme editor (pick accent, radius, font) → exports CSS tokens
/mcp                    Remote MCP endpoint + setup page for Claude / Cursor / VS Code / Codex
/r/*.json               Registry
/llms.txt, /llms-full.txt, /docs/*.md   AI-readable docs
/showcase               Sites built with Formyn (community)
```

### Landing page sections

1. Floating nav: logo, Docs, Components, Blocks, Templates, GitHub stars, ⌘K.
2. Hero: "Interfaces with intention." Subline: "Open-source components, blocks and full sites, ready for humans _and_ AI agents." CTAs: **Browse components** (ember) and `npx @formyn/cli init` (copy). Background: a quiet `GridPattern` with an ember spotlight that follows the cursor.
3. A live "agent demo" strip: a terminal-style animation showing _"Claude, build me a pricing page with Formyn"_ → the MCP picks blocks → the page renders.
4. Counts with `NumberFlow`: components, blocks, templates, all free and MIT.
5. Bento of the four layers: Primitives, Motion, Blocks, Templates.
6. Install channels in tabs: CLI / shadcn / npm / MCP / Skills.
7. Template showcase in a marquee.
8. Quality promises: accessible, reduced motion, light and dark, perf budget.
9. Open-source CTA (GitHub, contributors), FAQ, and a big-wordmark footer.

---

## 5. AI layer in detail (the differentiator)

### `@formyn/mcp` tools

| Tool                                           | Returns                                                                                                                                           |
| ---------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------- |
| `search_components(query, category?)`          | ranked items with `useWhen`/`avoidWhen`                                                                                                           |
| `get_component(name)`                          | source, dependencies, install command, props, usage example                                                                                       |
| `list_blocks(category?)` / `get_block(name)`   | block source and its dependencies                                                                                                                 |
| `list_templates()` / `scaffold_template(name)` | file tree and install command                                                                                                                     |
| `compose_page(brief)`                          | **an ordered section plan** (e.g. Nav → Hero/prompt → Logos/marquee → Bento → Pricing/toggle → FAQ → CTA → Footer) with item names and copy slots |
| `get_theme_tokens(accent?, radius?)`           | CSS variables block                                                                                                                               |
| `get_guidelines(topic)`                        | taste, motion and a11y rules (spacing rhythm, at most 1–2 heavy effects per page, …)                                                              |

No API key. Runs locally over stdio or remotely at `formyn.dev/mcp`. Because the registry stays shadcn-compatible, **the official shadcn MCP also works**, which covers users who never install ours.

### Skills

- `formyn`: install rules, the import alias, don't edit tokens inline, use `cn()`, check reduced motion.
- `formyn-landing`: section order by product type, a motion budget, copy patterns, and which hero goes with which audience.
- `formyn-theme`: generate an accent scale in OKLCH, validate contrast.
- Distribution: `npx skills add formyn-ui/skills`, a Claude Code plugin marketplace repo, and a download on `/docs/ai`.

---

## 6. Roadmap

| Phase                           | Weeks                  | Deliverables                                                                                                                                                                  |
| ------------------------------- | ---------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **0. Foundations**              | 1                      | Claim npm org, domain and GitHub. Monorepo scaffold. `@formyn/tokens` (Graphite + Ember). CI quality gate. MIT license and THIRD_PARTY_NOTICES                                |
| **1. Fork & restyle**           | 2–4                    | ~50 primitives forked from shadcn and restyled. ~25 MIT motion components adapted from Magic UI. Registry build. Docs site with live previews                                 |
| **2. Blocks + first templates** | 5–7                    | 60 blocks. Templates: Waitlist, SaaS, AI product, Portfolio. `/blocks` and `/templates` galleries                                                                             |
| **3. AI layer**                 | 6–8 (overlaps phase 2) | `formyn` CLI, `@formyn/mcp` (stdio + HTTP), 3 skills, llms.txt, submit to the shadcn directory, listings on skills.sh and MCP directories                                     |
| **4. Launch v0.1**              | 9                      | Landing page, Product Hunt / HN / X / Reddit r/reactjs, a demo video of the agent building a site                                                                             |
| **5. Original Formyn layer**    | 10+                    | Clean-room motion set (Spotlight, Beams, Tilt, Micro set), WebGL backgrounds, theme editor, 8 more templates, Vue/Svelte ports (optional), community submissions (21st-style) |

### Success metrics (first 6 months)

GitHub stars, weekly `formyn` and `@formyn/mcp` npm downloads, registry `/r` hits, MCP installs, templates used (GitHub "Use this template" count), contributors.

---

## 7. Decisions needed from you

1. **Spelling:** confirm **Formyn** (matches the logo and domain; `formin` is taken on npm).
2. **Accent:** Ember (recommended) / Indigo / Lime / pure mono.
3. **Primitive base:** Radix (recommended for v0.1) or Base UI.
4. **GitHub org:** is `github.com/formyn-ui` (created 2026-12-06) yours?
5. **Scope of v0.1:** the P0 list in `02-COMPONENT-CATALOG.md` (~50 primitives, ~35 effects, ~60 blocks, 4 templates). OK, or smaller?
