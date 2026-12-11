# Formyn UI — Research Report

_Researched 2026-12-11. Figures come from live npm/GitHub/registry data downloaded into `research/sources/`. Re-run the checks before you rely on them._

> **Name note:** the brand kit spells the name **Formyn** (`formyn UI`, `formyn.dev`). You've also been writing "Formin". These docs use **Formyn**. The `formin` npm package is already taken, which is one more reason to keep the brand spelling.

---

## 1. Name availability (checked live)

| Asset                                                           | Status                | Notes                                                                                                                 |
| --------------------------------------------------------------- | --------------------- | --------------------------------------------------------------------------------------------------------------------- |
| npm `formyn`                                                    | ✅ Free               | Registry returns 404                                                                                                  |
| npm `formyn-ui`, `formynui`                                     | ✅ Free               |                                                                                                                       |
| npm `@formyn/ui`, `@formyn/cli`, `@formyn/mcp`, `create-formyn` | ✅ Free               | The `@formyn` scope has no packages. The org name itself can only be confirmed by creating it at npmjs.com/org/create |
| npm `formin`                                                    | ❌ Taken              | "Primitive for building forms in React", v0.11.1, last changed 2022 (abandoned)                                       |
| npm `formin-ui`, `@formin/ui`                                   | Free                  | Not recommended, because it doesn't match the brand                                                                   |
| Domain `formyn.dev`                                             | ✅ Looks unregistered | RDAP 404 and no DNS. **Register it now**                                                                              |
| Domain `formyn.com`                                             | ❌ Registered         | Resolves to 31.43.161.6                                                                                               |
| `formyn.io`, `formynui.com`                                     | Look unregistered     | Good defensive buys                                                                                                   |
| GitHub `formyn`                                                 | ❌ Taken              | Empty user account from 2017 (0 repos)                                                                                |
| GitHub `formyn-ui`                                              | ⚠️ Exists             | **Organization created 2026-12-06**, 0 public repos. Is this yours? If it is, use it.                                 |
| shadcn registry directory `@formyn`                             | ✅ Free               | 653 registries listed. Nearby names: `@formcn`, `@formscn`, `@formdef`, `@formetry`, `@buzzform`                      |

**Do this today:** create the npm org `formyn`, register `formyn.dev`, and confirm you own GitHub `formyn-ui`. Then publish a placeholder `formyn` package (0.0.1, README only) to hold the unscoped name.

---

## 2. The market (quantitative)

### 2.1 Reference libraries

| Library                         |                                   Stars | License                               |                            Items | What it is                                                                                                            | AI tooling                                                                                        |
| ------------------------------- | --------------------------------------: | ------------------------------------- | -------------------------------: | --------------------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| **shadcn/ui**                   |                                  130.4k | MIT                                   |                    65 primitives | Copy-paste primitives on Radix/Base UI and Tailwind v4. Defines the **registry standard**                             | Official MCP (`npx shadcn mcp init`), official Skill, works with any registry                     |
| **React Bits**                  |                                   54.0k | **MIT + Commons Clause**              |                              223 | Animated/creative components: 68 backgrounds, 48 components, 39 animations, 35 micro-interactions, 33 text animations | Registry via shadcn CLI                                                                           |
| **HeroUI v3**                   |                                   31.4k | Apache-2.0                            |                               85 | Full design system on React Aria + Tailwind v4, rewritten in 2026 (web + native)                                      | `@heroui/react-mcp`, agent skills, llms.txt                                                       |
| **Magic UI**                    |                                   24.2k | MIT                                   |             79 UI + 177 examples | Animated marketing components (marquee, beams, globe, text effects)                                                   | `@magicuidesign/mcp` (`listRegistryItems`, `getRegistryItem`)                                     |
| **Aceternity UI**               |                       n/a (closed repo) | **Custom license, no redistribution** |   322 (133 effects + 189 blocks) | Showy effects plus full landing **blocks** and 5 full landing pages                                                   | Registry via shadcn CLI                                                                           |
| **Origin UI → coss.com/origin** |               (moved into `cosscom/ui`) | MIT                                   | 40 primitives + **600 variants** | Many variants per primitive (59 inputs, 54 buttons, 70 labels)                                                        | Registry                                                                                          |
| **21st.dev**                    | 5.6k (OSS part, inactive since 2025-05) | MIT (site code)                       |            Community marketplace | Community-published shadcn components with live previews                                                              | **21st MCP** (formerly Magic MCP): search, inspiration and hosted AI generation. API key required |

### 2.2 The shadcn registry ecosystem is crowded

- **653 registries** in the official directory, with **~191,900 items** between them.
- The largest: `@keyline` 20.2k items, `@iconaut` 7.2k, `@shadcnblocks` 6.9k, `@shadcn-ui-blocks` 4.0k.
- Takeaway: **another component dump will not stand out.** Being the biggest is not a realistic goal. Coherence, quality and AI-native workflows are.

### 2.3 Feature matrix: the gap Formyn can take

| Capability                        |  shadcn  |  Magic UI  | Aceternity | React Bits |  HeroUI   |     21st      | **Formyn (target)** |
| --------------------------------- | :------: | :--------: | :--------: | :--------: | :-------: | :-----------: | :-----------------: |
| Accessible primitives             |    ✅    |     –      |     –      |     –      |    ✅     |     mixed     |         ✅          |
| Motion/effects                    |    –     |     ✅     |     ✅     |     ✅     |     –     |     mixed     |         ✅          |
| Section blocks                    |   some   |    Pro     |     ✅     |     –      |    Pro    |     mixed     |         ✅          |
| Full site templates               |    –     | Pro (paid) |  5 + Pro   |     –      |    Pro    |       –       |     ✅ **free**     |
| One token system across all of it |    ✅    |  partial   |     –      |     –      |    ✅     |       –       |         ✅          |
| Live preview + copy               |    ✅    |     ✅     |     ✅     |     ✅     |    ✅     |      ✅       |         ✅          |
| npm package                       | CLI only |     –      |     –      |     –      |    ✅     |       –       |         ✅          |
| Own MCP server                    |    ✅    |     ✅     |     –      |     –      |    ✅     | ✅ (paid key) |   ✅ free, no key   |
| Agent Skill (SKILL.md)            |    ✅    |     –      |     –      |     –      |    ✅     |       –       |         ✅          |
| llms.txt                          |    ✅    |  partial   |     –      |     –      |    ✅     |       –       |         ✅          |
| Fully free / open source          |    ✅    | core only  | free tier  | restricted | core only |       –       |         ✅          |

**Your claim that "they don't have MCP or skills" is partly out of date.** shadcn, HeroUI, Magic UI and 21st all ship MCP servers now. What no one offers is all of these together:

1. **Primitives, motion, blocks and full templates in one coherent token system.** Today you mix shadcn with Magic UI, Aceternity and React Bits, and the styles clash.
2. **Free full-site templates.** Elsewhere they sit behind Pro paywalls.
3. **An AI-native _composition_ layer.** The MCP and skill should do more than install a component. They should help an agent assemble a whole page with taste: which hero fits which product, spacing rhythm, motion budget.
4. **Quality gates on every item:** a11y, `prefers-reduced-motion`, a performance budget, and correct light/dark.

---

## 3. Licensing: what you can and can't "clone"

_This is a reading of public license texts, not legal advice._

| Source                                | Copy code?                                                                                                      | Copy look/concept?       | Required                                                               |
| ------------------------------------- | --------------------------------------------------------------------------------------------------------------- | ------------------------ | ---------------------------------------------------------------------- |
| shadcn/ui (MIT)                       | ✅ Yes                                                                                                          | ✅                       | Keep the MIT notice. Credit in `THIRD_PARTY_NOTICES.md`                |
| Magic UI (MIT)                        | ✅ Yes                                                                                                          | ✅                       | Same                                                                   |
| Origin UI / coss (MIT)                | ✅ Yes                                                                                                          | ✅                       | Same                                                                   |
| HeroUI (Apache-2.0)                   | ✅ Yes                                                                                                          | ✅                       | Keep the notice, state changes, include NOTICE if one exists           |
| **React Bits (MIT + Commons Clause)** | ❌ **No.** It explicitly forbids redistributing the components "alone, in a bundle, **or as a ported version**" | ⚠️ Generic concepts only | Rewrite from scratch, use different names, avoid its signature visuals |
| **Aceternity (custom)**               | ❌ **No.** Its license forbids distributing items or derivative works                                           | ⚠️ Generic concepts only | Same                                                                   |
| 21st.dev community items              | Per item. Each author's license varies                                                                          | –                        | Check each one                                                         |

**What this means for the "clone first, then add our own" strategy:**

- **Phase 1 is legal and fast** for MIT/Apache sources. You can fork shadcn primitives, Magic UI effects and Origin variants directly, restyle them to Formyn tokens, and credit them.
- **For React Bits and Aceternity, use a clean-room process.** Write a one-line _behavior spec_ ("text that blurs in word by word on scroll"), then build it without opening their source. Use Formyn names, not theirs (for example, not `SplashCursor` or `BackgroundBeams`). Generic ideas like a marquee, shimmer, spotlight or aurora are not ownable. Exact signature effects and their names are where the risk lies.
- Keep a `provenance` field on every registry item: `original | adapted-from:<lib>@<commit> (MIT) | concept-only`.

---

## 4. How the delivery channels work (technical research)

### 4.1 shadcn registry (the core distribution format)

- You publish JSON at `https://formyn.dev/r/{name}.json`, plus an index at `/r/registry.json`.
- You author `registry.json` (items with `type`: `registry:ui | component | block | hook | lib | page | style | theme | file`) and run `shadcn build`, which emits the `/r/*.json` files.
- Users install with `npx shadcn@latest add @formyn/marquee` after adding `"@formyn": "https://formyn.dev/r/{name}.json"` to `components.json`. **Listing in the official directory** makes `@formyn/x` work with no config.
- **MCP comes free:** the official shadcn MCP works with any registry that serves `/r/registry.json`. Schemas are saved in `research/reference-docs/`.

### 4.2 Own CLI (`npx @formyn/cli add …`)

- A thin wrapper over the same registry JSON: `formyn init`, `add`, `list`, `theme`, `template <name>`, `mcp init`. This gives you brand recall and template scaffolding that shadcn lacks.

### 4.3 Own MCP server (`@formyn/mcp`)

- Pattern: Magic UI's server is around 2 tools (`listRegistryItems`, `getRegistryItem`). 21st offers search, inspiration and paid generation.
- Formyn should offer more, with **no API key**: `search_components`, `get_component` (source, props, usage, dependencies), `list_blocks`, `get_block`, `list_templates`, `scaffold_template`, `get_theme_tokens`, `compose_page` (returns a block plan for a brief), and `get_guidelines` (taste and accessibility rules).
- Ship two transports: **stdio** via `npx -y @formyn/mcp` and **remote HTTP** at `https://formyn.dev/mcp`.

### 4.4 Agent Skills (`SKILL.md`)

- An open format: YAML frontmatter (`name`, `description`) plus markdown, with optional scripts and references.
- Installed with `npx skills add formyn-ui/skills` (Vercel `skills` CLI, listed on skills.sh). It also works as a Claude Code plugin marketplace repo.
- Ship `formyn` (how to use the library), `formyn-landing` (how to compose landing pages from blocks) and `formyn-theme` (how to retheme with tokens).

### 4.5 npm packages

- Copy-paste stays primary, which is what users of this kind of library expect. npm carries the shared runtime parts: `@formyn/tokens` (CSS variables, Tailwind v4 `@theme`), `@formyn/motion` (shared hooks: `useReducedMotion`, `useInView`, spring presets), `@formyn/mcp`, and `formyn` (CLI).
- Optional later: `@formyn/react` for people who prefer `import { Button } from "@formyn/react"` (the HeroUI model).

### 4.6 llms.txt

- Serve `/llms.txt` (index) and `/llms-full.txt` (all docs as markdown), plus `.md` versions of every docs page. shadcn and HeroUI do this.

### 4.7 Docs site stack

- **Next.js plus Fumadocs** is what shadcn's own site and Plate use. Use MDX, a `<ComponentPreview>` that renders the real registry component, and code tabs that read the same source files, so the docs can't drift from the code.
- Use static light/dark screenshots for block and template thumbnails, and an isolated iframe route (`/view/[name]`) for full-page previews at desktop, tablet and mobile sizes.

---

## 5. Risks

| Risk                                                          | Likelihood | Mitigation                                                      |
| ------------------------------------------------------------- | ---------- | --------------------------------------------------------------- |
| Being "just another registry" among 653                       | High       | Coherent tokens, free templates and the composition MCP         |
| License violation from React Bits or Aceternity "inspiration" | Medium     | Clean-room specs, provenance field, rename everything           |
| Scope explosion (900+ items)                                  | High       | Ship 60–80 excellent items in v0.1 rather than 300 average ones |
| Logo similarity (GUIDELINES.md flags it)                      | Low–Med    | Run a trademark/logo similarity search before launch            |
| Maintenance load (React 19/Tailwind v4/Radix↔Base UI churn)   | Medium     | Track the shadcn base, automate visual regression tests         |
| Heavy WebGL effects hurting performance                       | Medium     | Lazy-load, enforce a perf budget, provide a static fallback     |

---

## Sources

- shadcn MCP and registry: https://ui.shadcn.com/docs/mcp · https://ui.shadcn.com/docs/registry/mcp · https://ui.shadcn.com/skills
- 21st MCP: https://cdn.jsdelivr.net/gh/21st-dev/magic-mcp@main/README.md · https://mcp.directory/blog/21st-dev-magic-mcp-complete-guide-2026
- Aceternity license: https://ui.aceternity.com/licence
- HeroUI v3: https://heroui.com/docs/react/releases/v3-0-0 · https://infoq.com/news/2026/07/heroui-v3-rewrite
- Agent skills: https://vercel.com/blog/introducing-skills · https://cdn.jsdelivr.net/gh/vercel-labs/skills@main/README.md
- Fumadocs registry: https://www.pkgstats.com/pkg:fumadocs-registry · https://vgarmes.github.io/writing/how-shadcn-documentation-is-built
- Free templates: https://github.com/shadcnstudio/shadcn-studio · https://github.com/leoMirandaa/shadcn-landing-page
- Raw data: `research/sources/*.json`, React Bits license text in `research/sources/reactbits-LICENSE.md`
