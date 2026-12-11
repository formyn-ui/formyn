# Formyn UI — Phase Plan

## Can Claude do all of this?

**Most of it, yes.** I can write all the code, docs, tests, configs, CI, the CLI, the MCP server, the skills and the templates, and check them in the browser. **You** need to do the things that require your identity, money, accounts or taste:

| You (only you can)                                                                                                            | Claude                                                       |
| ----------------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------ |
| Create the npm org `formyn`, buy `formyn.dev`, own the GitHub org `formyn-ui` (doing today ✅)                                | Monorepo, configs, every package, every component            |
| Create a Vercel (or Cloudflare) account and connect the repo and domain                                                       | Docs site, landing page, previews                            |
| Do the one-time npm placeholder publish and trusted-publisher setup in `plan/PUBLISHING.md` (no npm token is stored anywhere) | Release pipeline (GitHub Actions + npm trusted publishing)   |
| Review and approve designs at each phase gate (taste is yours)                                                                | Unit, a11y and visual tests, and screenshots for your review |
| Decide open questions (accent color, scope)                                                                                   | Recommendations with trade-offs                              |
| Trademark search and a short legal look at the license policy                                                                 | Provenance tracking, NOTICES, clean-room specs               |
| Post the launch (Product Hunt, X, Reddit, HN)                                                                                 | Draft every post, the demo script and OG images              |

**How we'll work:** one phase at a time. Each phase ends with a **gate**: you review the result (site preview and checklist), approve, and we move on. Big phases run over several sessions.

Size key: **S** = 1–2 sessions · **M** = 3–5 · **L** = 6–10.

---

## Phase 0: Accounts & repo foundation · S

**You:** npm org, domain, GitHub org, Vercel account, one-time placeholder publish and trusted publishers (`plan/PUBLISHING.md`).
**Claude:**

- `git init`, pnpm workspaces, Turborepo, the folder skeleton from `ARCHITECTURE.md` (`apps/ registry/ packages/ tooling/ ai/ templates/ internal/`)
- Move `Formyn-UI-Brand-Kit/` → `brand/`
- `internal/tsconfig`, `internal/eslint-config` (with boundary rules), Prettier
- `LICENSE` (MIT), `brand/LICENSE.md`, `THIRD_PARTY_NOTICES.md`, `CONTRIBUTING.md` (DCO), PR/issue templates, `CODE_OF_CONDUCT.md`
- CI skeleton (lint + typecheck), Changesets
- Publish placeholder packages `formyn` and `@formyn/tokens@0.0.0` to hold the names (you run the publish, or CI does once the token is set)

**Gate:** repo on GitHub, CI green, names held.

---

## Phase 1: Core system & build pipeline · M

- `@formyn/tokens`: neutral component theme (light/dark) plus presets (zinc, slate, stone…). **No brand colors.**
- `apps/www/styles/brand.css`: the Formyn brand theme (Graphite + Ember), used by the site only
- `@formyn/registry-kit`: item schema (zod), including `provenance`, `a11y`, `useWhen`/`avoidWhen`
- `internal/scripts`: `build-registry`, `new-item` generator, `check-provenance`
- `registry/lib` (`cn`, motion presets) and `registry/hooks` (`use-reduced-motion`, `use-in-view`, `use-media-query`, `use-copy`, `use-mounted`)
- `apps/playground` and the test harness (Vitest, Testing Library, axe, Playwright visual snapshots)
- A first item end to end (Button) through registry → JSON → `npx shadcn add` works

**Gate:** `pnpm new ui badge` creates a full item. `npx shadcn add http://localhost/r/button.json` installs into a fresh app.

**Status (2026-12-11): built, gate passed locally.** `pnpm new ui badge` generated a full item that passed tests and checks. In a fresh `shadcn init` Vite app, `shadcn add` from the local registry installed Button, use-reduced-motion (with its use-media-query dependency), utils and the slate theme, and the app built. Waiting for review.

---

## Phase 2: Primitives · L

About 50 components (`built-on` Radix, `adapted` from shadcn and credited), each with demos, docs.mdx, tests and the a11y gate:

- **2a** Actions and forms: Button, ButtonGroup, Toggle(Group), Input, InputGroup, Textarea, Label, Field, Checkbox, Radio, Switch, Slider, Select, Combobox, InputOTP, NumberField…
- **2b** Overlays and navigation: Dialog, AlertDialog, Sheet, Drawer, Popover, HoverCard, Tooltip, DropdownMenu, ContextMenu, Command, Tabs, Breadcrumb, Pagination, NavigationMenu, Sidebar, Stepper
- **2c** Display and feedback: Card, Table, DataTable, Avatar, Badge, Kbd, Accordion, Collapsible, Timeline, Carousel, Alert, Toast, Progress, Skeleton, Spinner, EmptyState, ScrollArea, Separator, CodeBlock

**Gate:** all primitives pass CI. You review them in the playground.

**Status (2026-12-11): built.** 45 UI items plus hooks and libs (52 registry items, 100 tests, axe on every demo, 100 visual baselines). Dropped for now: Drawer, NavigationMenu, Sidebar, Stepper, NumberField, DataTable, Timeline, Carousel, CodeBlock (move to Phase 5 blocks or later). `pnpm registry:fix` keeps THIRD_PARTY_NOTICES "Used in" lines in sync.

---

## Phase 3: Docs site v1 (formyn.dev) · M

- Next.js + Fumadocs, docs layout, sidebar and ⌘K search
- `<Preview>` (live render), code tabs, install tabs (formyn / shadcn / manual), auto props tables, a11y notes, "Copy prompt for AI"
- Docs pages: Introduction, Installation, Theming, Dark mode, Motion & a11y, Credits, Contributing
- `/r/*` registry served, `llms.txt` and `llms-full.txt`, a `.md` version of each page
- Temporary simple landing page. Deploy to formyn.dev

**Gate:** live at formyn.dev with all primitives documented.

**Status (2026-12-11): built locally, not deployed.** `apps/www` is Next.js 16 + Fumadocs 16. `pnpm --filter www dev` (port 4600). `internal/scripts/sync-docs.ts` copies each item's docs.mdx into the site and writes the lazy demo map and scoped base presets. Every component page has a live `<Preview>` (with a Base switcher), highlighted code, and `<InstallTabs>` (pnpm/npm/bun/manual). Pages: Introduction, Installation, For AI agents, Theming, Dark mode, Motion & accessibility, Credits. `/llms.txt`, `/llms-full.txt`, `.md` per page, ⌘K search and `/r/*` are served. The landing page follows the design-taste "one motif" direction: the F's slanted piece shapes the hero stage, buttons and footer; the hero's live panel is re-themed by Base, brand color and corners. The taste-skill inspector passes with 0 FAIL at 1440/768/390. Still to do: deploy (waits for the domain), auto props tables, "Copy prompt for AI" button, OG images.

---

## Phase 4: Motion & effects (original) · L

About 35 `original`/`concept` items, each with a clean-room spec in `specs/`:

- **Text:** TextReveal, TextScramble, TextRotator, Typewriter, NumberFlow, ShimmerText
- **Backgrounds:** GridPattern, DotPattern, StripePattern, FlickerGrid, Aurora, Noise
- **Surfaces:** SpotlightCard, BorderBeam, GlowBorder, BentoGrid
- **Buttons:** ShimmerButton, GlowButton, PulseButton, HoverRevealButton, CopyButton, ThemeToggle
- **Scroll & layout:** Marquee, Reveal, AnimatedList, ScrollProgress, FloatingNav
- **Showcase:** BrowserFrame, PhoneFrame, TerminalWindow, FileTree

Every item has a reduced-motion fallback and stays within the perf budget.
**Gate:** you review each category in the docs.

---

## Phase 5: Blocks · L

About 60 blocks built **only** from Formyn primitives and motion:
navbar (5), hero (10), logo cloud (4), features (8), stats (3), testimonials (6), pricing (5), CTA (4), FAQ (3), footer (4), backgrounds (8).
Plus `/blocks` gallery with category filters, a responsive iframe preview (desktop/tablet/mobile) and one-click copy.
**Gate:** you review the gallery. We cut or redo anything that feels generic.

---

## Phase 6: Templates · M–L

- Templates **Waitlist → SaaS → AI product → Portfolio**, each a standalone Next.js app with its **own palette**
- `eject-template` script, `sync-templates.yml` → `formyn-ui/template-<name>` repos with "Use this template" and a Deploy button
- `/templates` gallery and full-screen previews
- Registry `page` items so pages can also be installed one by one

**Gate:** each template deploys in one click and scores Lighthouse ≥ 95.

---

## Phase 7: CLI, MCP & Skills · M

- `formyn` CLI: `init`, `add`, `list`, `template`, `theme`, `mcp init`
- `create-formyn`: `npm create formyn@latest`
- `@formyn/mcp`: `search_components`, `get_component`, `list_blocks`, `get_block`, `list_templates`, `scaffold_template`, `compose_page`, `get_theme_tokens`, `get_guidelines`. Over stdio and remote at formyn.dev/mcp
- Skills: `formyn`, `formyn-landing`, `formyn-theme` → `formyn-ui/skills` mirror
- Docs: an "AI" section with setup for Claude Code, Cursor, VS Code and Codex
- Submit `@formyn` to the shadcn registry directory. List on skills.sh and MCP directories (you approve each submission)

**Gate:** in a fresh project, "Claude, build me a SaaS landing page with Formyn" works end to end.

---

## Phase 8: Brand landing page & v0.1 launch · M

- The formyn.dev landing page in the brand theme (Graphite + Ember, logo), built from Formyn blocks
- OG and social images, README with GIFs, Showcase page stub
- Release `v0.1.0` of all npm packages
- Launch kit: Product Hunt copy, X thread, Reddit and HN posts, a 60-second demo video script (you post them)

**Gate:** launched 🚀

---

## Phase 9+: Growth (ongoing)

- Original Micro set (HoldToConfirm, SlideToConfirm, SquishSwitch…), WebGL backgrounds (lazy-loaded)
- 8 more templates (agency, mobile app, docs, dashboard, blog, event, store…)
- Blocks → 200. AI-app blocks (chat, prompt playground, agent trace)
- `/themes` live theme editor
- `@formyn/react` npm bundle
- Community submissions (`registry/community`) with automated license/provenance checks
- Optional Vue/Svelte ports

---

## Summary

| #   | Phase                  | Size    | Main output                                        |
| --- | ---------------------- | ------- | -------------------------------------------------- |
| 0   | Accounts & repo        | S       | Monorepo skeleton, names held                      |
| 1   | Core system            | M       | Tokens, registry pipeline, generator, test harness |
| 2   | Primitives             | L       | ~50 accessible components                          |
| 3   | Docs site v1           | M       | formyn.dev live with docs                          |
| 4   | Motion & effects       | L       | ~35 original effects                               |
| 5   | Blocks                 | L       | ~60 sections + gallery                             |
| 6   | Templates              | M–L     | 4 free full sites                                  |
| 7   | CLI · MCP · Skills     | M       | AI-native distribution                             |
| 8   | Brand landing + launch | M       | v0.1.0 public                                      |
| 9+  | Growth                 | ongoing | More of everything                                 |

Phases 4 and 5 can overlap with 3. Phase 7 can start once Phase 1's registry pipeline exists.

---

## Decisions log

- **2026-12-11:** npm scope **`@formyn`** is secured (owned by the npm account `formyn`; the old `@formyn-ui` was deleted). Unscoped `formyn` and `create-formyn` are still free and get claimed in Phase 0. GitHub org `formyn-ui` is confirmed as ours. Site accent: **Ember**. Primitive base: **Radix UI**. Domain `formyn.dev` still showed as unregistered on 2026-12-11.
