# Formyn UI — Architecture & Folder Structure

_Status: proposed, 2026-12-11. Supersedes §1–2 of `research/03-MASTER-PLAN.md`._

## 1. Principles

1. **One source of truth.** Every component, block and template is written once in `registry/`. The website, the registry JSON, the CLI, the MCP server, the skills and llms.txt are all **generated** from it. Nothing is maintained twice.
2. **Separate npm packages by purpose.** No single folder holds every SDK. Runtime libraries, developer tooling and AI tooling each get their **own top-level folder**. Every npm package has its own folder, `package.json`, build, changelog and version.
3. **Copy-paste items have no lock-in.** A component a user installs from the registry never requires a `@formyn/*` runtime package. It depends only on well-known libraries (Radix/Base UI, `motion`, `clsx`) and on other registry items.
4. **Components are unbranded.** Components use semantic CSS variables with a neutral default theme. Formyn brand colors live **only** in the website (see §6).
5. **Colocate everything per item.** Code, metadata, demos, tests and docs for one component sit in one folder. Adding a component never means touching five places.
6. **Enforced boundaries.** Lint rules and Turborepo's task graph block wrong-direction imports.

---

## 2. Top-level layout

```
formyn-ui/
├─ apps/                 Deployable apps. Private, never published to npm
├─ registry/             Component SOURCE (copy-paste content). Not an npm package
├─ packages/             npm: runtime libraries that end users install into their apps
├─ tooling/              npm: developer tools (CLI, project scaffolder)
├─ ai/                   npm + files: AI distribution (MCP server, agent skills)
├─ templates/            Full standalone starter sites (mirrored to GitHub template repos)
├─ internal/             Private shared config and build scripts. Never published
├─ brand/                Logo assets (moved from Formyn-UI-Brand-Kit/)
├─ research/             What we have now
├─ plan/                 These planning docs
├─ .changeset/           Independent versioning per npm package
├─ .github/              CI, release, template sync, issue/PR templates
├─ pnpm-workspace.yaml
├─ turbo.json
├─ LICENSE               MIT
├─ THIRD_PARTY_NOTICES.md
├─ CONTRIBUTING.md
└─ README.md
```

### npm packages and where each one lives

| npm name               | Folder                   | Group          | Purpose                                                                                        | When    |
| ---------------------- | ------------------------ | -------------- | ---------------------------------------------------------------------------------------------- | ------- |
| `@formyn/tokens`       | `packages/tokens/`       | Runtime        | Neutral theme CSS variables, Tailwind v4 `@theme`, theme presets, JSON                         | Phase 1 |
| `@formyn/react`        | `packages/react/`        | Runtime        | Optional "import instead of copy" bundle, **built from `registry/`**                           | Phase 9 |
| `@formyn/registry-kit` | `packages/registry-kit/` | Runtime/shared | Item schema (zod), fetch/resolve registry JSON, search index. Used by the CLI, MCP and website | Phase 1 |
| `formyn`               | `tooling/cli/`           | Tooling        | `formyn init / add / list / template / theme / mcp init`                                       | Phase 7 |
| `create-formyn`        | `tooling/create-formyn/` | Tooling        | `npm create formyn@latest`, scaffolds a project from a template                                | Phase 7 |
| `@formyn/mcp`          | `ai/mcp/`                | AI             | MCP server (stdio and HTTP)                                                                    | Phase 7 |
| _(not npm)_            | `ai/skills/`             | AI             | `SKILL.md` folders, mirrored to the `formyn-ui/skills` repo for `npx skills add`               | Phase 7 |

Each one is its own independent unit. A bug fix in the MCP server releases only `@formyn/mcp`.

---

## 3. Full tree

```
formyn-ui/
│
├─ apps/
│  ├─ www/                                 formyn.dev: Next.js (App Router) + Fumadocs
│  │  ├─ app/
│  │  │  ├─ (marketing)/page.tsx           brand landing page (uses Formyn brand theme)
│  │  │  ├─ docs/[[...slug]]/              docs pages (MDX pulled from registry/*/docs.mdx + content/)
│  │  │  ├─ blocks/  templates/  themes/   galleries
│  │  │  ├─ view/[name]/                   isolated full-screen preview route (used in iframes)
│  │  │  ├─ r/[name]/route.ts              serves registry JSON (or static files in public/r)
│  │  │  ├─ mcp/route.ts                   remote MCP endpoint (wraps ai/mcp core)
│  │  │  └─ llms.txt/  llms-full.txt/      AI-readable docs
│  │  ├─ content/docs/                     non-component docs (install, theming, AI, contributing)
│  │  ├─ components/site/                  website-only UI (nav, preview frame, code tabs)
│  │  ├─ styles/
│  │  │  ├─ brand.css                      ★ Formyn brand colors (Graphite + Ember). SITE ONLY
│  │  │  └─ globals.css
│  │  └─ public/r/                         ← generated registry JSON (git-ignored)
│  │
│  └─ playground/                          Vite sandbox: develop and visually test items in isolation
│
├─ registry/                               ★ single source of truth (copy-paste content)
│  ├─ ui/                                  primitives
│  │  └─ button/
│  │     ├─ button.tsx                     the component users receive
│  │     ├─ button.meta.ts                 name, type, deps, categories, provenance, a11y, useWhen
│  │     ├─ docs.mdx                       docs page (props, usage, a11y notes)
│  │     ├─ demos/                         default.tsx, variants.tsx, sizes.tsx… (shown in docs)
│  │     └─ button.test.tsx                unit + a11y test
│  ├─ motion/
│  │  ├─ text/        (text-reveal/, text-scramble/, number-flow/ …)
│  │  ├─ backgrounds/ (grid-pattern/, aurora/, noise/ …)
│  │  ├─ surfaces/    (spotlight-card/, border-beam/ …)
│  │  ├─ buttons/     (shimmer-button/ …)
│  │  ├─ scroll/      (marquee/, reveal/, scroll-progress/ …)
│  │  └─ cursor/
│  ├─ blocks/
│  │  ├─ hero/        (hero-centered/, hero-split/, hero-prompt/ …)
│  │  ├─ pricing/  features/  testimonials/  cta/  faq/  footer/  navbar/ …
│  │  └─ app/         (dashboard-shell/, settings-page/, chat-app/ …)
│  ├─ pages/                               registry:page items (installable whole pages)
│  ├─ hooks/                               use-reduced-motion/, use-in-view/, use-media-query/ …
│  ├─ lib/                                 utils (cn), motion presets
│  └─ themes/                              neutral (default) + optional presets: zinc, slate, stone…
│
├─ packages/                               ── RUNTIME npm packages ──
│  ├─ tokens/            → @formyn/tokens
│  │  ├─ src/  (neutral.css, presets/*.css, theme.css for Tailwind v4, tokens.json)
│  │  ├─ package.json  CHANGELOG.md  README.md
│  ├─ registry-kit/      → @formyn/registry-kit
│  │  ├─ src/  (schema.ts, resolve.ts, search.ts, types.ts)
│  │  └─ package.json …
│  └─ react/             → @formyn/react   (Phase 9: tsup bundle generated from registry/)
│
├─ tooling/                                ── DEVELOPER TOOLING npm packages ──
│  ├─ cli/               → formyn
│  │  ├─ src/commands/  (init.ts, add.ts, list.ts, template.ts, theme.ts, mcp.ts)
│  │  └─ package.json …
│  └─ create-formyn/     → create-formyn
│
├─ ai/                                     ── AI DISTRIBUTION ──
│  ├─ mcp/               → @formyn/mcp
│  │  ├─ src/
│  │  │  ├─ core/       (tools: search, get-component, compose-page, get-theme, guidelines)
│  │  │  ├─ stdio.ts     (npx -y @formyn/mcp)
│  │  │  └─ http.ts      (reused by apps/www/app/mcp)
│  │  └─ package.json …
│  └─ skills/            (not npm. Mirrored to github.com/formyn-ui/skills)
│     ├─ formyn/SKILL.md
│     ├─ formyn-landing/SKILL.md  (+ references/section-recipes.md)
│     └─ formyn-theme/SKILL.md    (+ scripts/contrast-check)
│
├─ templates/                              full sites, each one a standalone Next.js app
│  ├─ waitlist/  saas/  ai-product/  portfolio/ …
│  │  ├─ app/  theme.css (the template's OWN palette)  template.meta.ts  README.md
│  │  └─ (imports registry items via the @registry alias during dev, then "ejected" on export)
│
├─ internal/                               ── PRIVATE, never published ──
│  ├─ tsconfig/          base.json, react-library.json, nextjs.json
│  ├─ eslint-config/     incl. boundary rules
│  ├─ scripts/
│  │  ├─ build-registry.ts       registry/**/meta → apps/www/public/r/*.json + index.json
│  │  ├─ build-llms.ts           → llms.txt, llms-full.txt, /docs/*.md
│  │  ├─ build-mcp-index.ts      → enriched search index bundled into @formyn/mcp
│  │  ├─ eject-template.ts       copies registry files into a template for its export repo
│  │  ├─ new-item.ts             `pnpm new ui dialog` generator (folder + meta + demo + test + docs)
│  │  └─ check-provenance.ts     fails CI if meta.provenance is missing or invalid
│  └─ test-utils/        render helpers, axe, visual snapshot config
│
└─ .github/workflows/
   ├─ ci.yml               lint · typecheck · unit · a11y · visual · provenance · registry validate
   ├─ release.yml          changesets → npm publish (with provenance)
   ├─ deploy-www.yml       (or Vercel Git integration)
   ├─ sync-templates.yml   pushes each templates/* to formyn-ui/template-<name>
   └─ sync-skills.yml      pushes ai/skills → formyn-ui/skills
```

---

## 4. Dependency rules (enforced by ESLint and the Turborepo graph)

```
          internal/*  (config, scripts; used by everything at build time)
               │
 registry/  ──►  third-party only (radix, motion, clsx…) + other registry items
    │
    ├──► packages/tokens        (registry themes are generated from tokens)
    │
 packages/registry-kit ◄──── tooling/cli
          ▲          ◄──── ai/mcp
          └──────────────── apps/www
 packages/react  ◄── built from registry/ (one-way)
 templates/*     ◄── consume registry/ (one-way, ejected on export)
```

- `registry/` must **never** import from `apps/`, `tooling/`, `ai/` or `@formyn/*` runtime packages. That keeps copy-paste zero lock-in.
- `tooling/` and `ai/` never import each other. Shared logic goes into `@formyn/registry-kit`.
- `apps/www` may import anything, and nothing imports `apps/www`.

---

## 5. Build pipeline (generated, not hand-written)

```
registry/**/*.meta.ts + *.tsx + docs.mdx
        │  internal/scripts/build-registry.ts
        ▼
apps/www/public/r/{name}.json  +  r/registry.json       ← shadcn CLI and the official shadcn MCP read these
        │
        ├─► build-mcp-index.ts  → ai/mcp/dist/index.json (offline search, useWhen/avoidWhen)
        ├─► build-llms.ts       → llms.txt, llms-full.txt, per-page .md
        └─► Fumadocs            → docs pages with live <Preview name="button/default" />
```

Turborepo caches each step, so a change to one component rebuilds only what depends on it.

---

## 6. Theming: components unbranded, site branded

| Layer                                                           | Colors                                                                                                                                                                                                                                                                                        | Where defined                                  |
| --------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| **Components & effects**                                        | Semantic variables only (`--background`, `--foreground`, `--primary`, `--muted`, `--border`, `--ring` …) with a **neutral default**. They follow the user's theme automatically. Effects that need color take props (`colors`, `glowColor`), defaulting to `currentColor` or `var(--primary)` | `registry/themes/neutral` and `@formyn/tokens` |
| **Demos in the docs**                                           | Can use expressive per-demo colors to show possibilities                                                                                                                                                                                                                                      | inside each `demos/*.tsx`                      |
| **Templates**                                                   | Each template has **its own palette and look** (`templates/<name>/theme.css`), independent of the Formyn brand                                                                                                                                                                                | per template                                   |
| **Formyn brand** (landing page, docs chrome, social, OG images) | Graphite + Ember (from `research/03-MASTER-PLAN.md` §3)                                                                                                                                                                                                                                       | `apps/www/styles/brand.css` **only**           |

Rule: no hex/oklch literal for a brand color may appear in `registry/`. A lint rule enforces this.

---

## 7. Conventions

| Thing                      | Convention                                                                                                         |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| Item folder and file names | `kebab-case` (`spotlight-card/spotlight-card.tsx`)                                                                 |
| Exported component         | `PascalCase` (`SpotlightCard`)                                                                                     |
| Registry name              | the folder name (`@formyn/spotlight-card`)                                                                         |
| Props                      | `className` on every component, `asChild` where it makes sense, data-attributes for state (`data-state="open"`)    |
| Motion                     | every animated item reads `useReducedMotion()` and has a static fallback                                           |
| Client boundaries          | `"use client"` only on items that need it                                                                          |
| Versions                   | npm packages: Changesets, independent semver. Registry: versioned with the site (`registry@0.x` shown in the docs) |
| Repos                      | `formyn-ui/formyn` (monorepo), `formyn-ui/skills` (mirror), `formyn-ui/template-*` (mirrors)                       |

---

## 8. Scaling path

| Scale                         | What changes                                                                                                             |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------------------ |
| 0–200 items                   | Exactly as above                                                                                                         |
| 200–1,000 items               | Split the docs build per category. Generate preview screenshots in CI. The search index moves to Orama/Algolia           |
| Community submissions         | `registry/community/<author>/…` (or a separate repo) with the same meta schema and an automated provenance/license check |
| Other frameworks (Vue/Svelte) | `registry-vue/`, `registry-svelte/` beside `registry/`, sharing `@formyn/tokens` and `registry-kit`                      |
| Paid tier (if ever)           | A separate private repo that consumes the public registry-kit. The open core stays MIT                                   |

---

## 9. Implementation notes (Phase 1)

- **Served paths are flat.** Source lives in folders (`registry/ui/button/button.tsx`), but the registry JSON serves `registry/formyn/ui/button.tsx`. The shadcn CLI keeps any folders after the type segment, so a nested path would install as `components/ui/button/button.tsx`. Blocks and pages keep their own folder on purpose.
- **Imports use the standard shadcn aliases** (`@/components/ui/*`, `@/hooks/*`, `@/lib/*`). The CLI rewrites them to each user's aliases. The registry package, Vitest and the playground map the same aliases to `registry/`, and each item folder has an `index.ts` barrel (never shipped) so `@/components/ui/button` resolves.
- **Registry dependencies are written as bare names** (`"utils"`) in meta files and become full URLs at build time (`FORMYN_REGISTRY_URL`, default `https://formyn.dev/r`).
- **Theme items** (`theme-neutral`, `theme-slate`, …) are generated from `@formyn/tokens`, so color values have one source.
