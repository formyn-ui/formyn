# Formyn UI — Licensing & Attribution Policy

_Not legal advice. This is a working policy based on the public license texts. Get a short legal review before v1.0._

## 1. The worry, answered

> "If we copy code and open-source it, users will say it's copied. And since we're open-sourcing it, we can't credit them."

**The second half is a misunderstanding.** Open-sourcing and crediting go together:

- **MIT and Apache-2.0 _require_ you to keep the original copyright notice** when you redistribute their code, open source or not. Removing the credit is what breaks the license.
- Crediting is normal in open source. shadcn/ui credits Radix. Hundreds of libraries say "built on shadcn/ui", and Magic UI credits its inspirations.
- **What causes the "they copied it" backlash is hiding the copying**, not crediting. When a library is caught with someone else's code and no credit, the community calls it out. An honest "based on X (MIT)" line almost never draws complaints.

So there are two safe options: **write it ourselves**, or **copy it openly with credit**. Copying quietly is the one thing we never do.

---

## 2. Policy: "Original-first, attribute always"

Every registry item declares exactly one **provenance tier** in its `*.meta.ts`. CI fails if the tier is missing.

| Tier           | Meaning                                                                                                     | Allowed for                                                                                                                                                                                                              | Attribution required                                                                                        |
| -------------- | ----------------------------------------------------------------------------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------- |
| **`original`** | Written from scratch by Formyn contributors                                                                 | **Default for everything**: motion, effects, blocks, templates                                                                                                                                                           | None (our MIT)                                                                                              |
| **`built-on`** | Uses a library as an npm **dependency**, with no code copied (Radix, Base UI, motion, embla, cmdk, sonner…) | Primitives                                                                                                                                                                                                               | Listed in the docs "Dependencies" and in package.json. No notice needed                                     |
| **`adapted`**  | Starts from MIT/Apache source code and is modified                                                          | **Only primitives** whose structure is the industry standard (shadcn-style Button, Dialog…)                                                                                                                              | File header, `THIRD_PARTY_NOTICES.md` entry, and a visible "Based on shadcn/ui (MIT)" line on the docs page |
| **`concept`**  | Inspired by an idea seen elsewhere, built clean-room (§4)                                                   | Effects whose _idea_ is common (marquee, shimmer, spotlight, aurora)                                                                                                                                                     | None legally. Optional "inspired by" note, our choice                                                       |
| **forbidden**  | —                                                                                                           | Code from React Bits (Commons Clause: no redistribution, even "ported"), Aceternity (license forbids distributing items or derivatives), paid "Pro" kits, items with no license, anything from a screenshot of paid work | —                                                                                                           |

### What this changes from the earlier research

`research/02-COMPONENT-CATALOG.md` said about 85% of v0.1 could be _forked_. With this policy:

- **Primitives (~50):** `built-on` Radix plus `adapted` from shadcn, **openly credited**. This is how most libraries in the ecosystem do it, so no one will object.
- **Motion, effects, blocks and templates:** all `original` or `concept`. Magic UI's MIT effects _could_ legally be forked, but they are small (50–150 lines). Rewriting them gives Formyn its own API and look, and a clean "this is ours" story.
- Result: everything that makes Formyn _distinctive_ is original. The only adapted code is the accessible plumbing everyone shares, and that is credited.

---

## 3. How attribution looks in practice

**File header (adapted items only)**

```tsx
/**
 * Portions adapted from shadcn/ui (https://github.com/shadcn-ui/ui)
 * Copyright (c) 2023 shadcn — MIT License
 * Modified by Formyn UI contributors.
 */
```

This header ships inside the copy-paste file, so the user's copy stays compliant too.

> **Put the header after the imports, never at the very top of the file.** Tested on 2026-12-11: the shadcn CLI drops a comment that sits above the first import when it installs a file, which would strip the notice from users' copies. Placed directly after the imports, it survives. `pnpm registry:check` verifies the header appears in the first 600 characters.

**`THIRD_PARTY_NOTICES.md` (repo root)**

```md
## shadcn/ui — MIT

Used in: registry/ui/button, registry/ui/dialog, …
Copyright (c) 2023 shadcn
<full MIT text>
```

**Docs page footer:** "Based on shadcn/ui (MIT) · Built on Radix UI."

**Credits page** at `formyn.dev/docs/credits`: every library we build on or adapt from, with thanks. It reads as generous rather than defensive.

---

## 4. Clean-room process for `concept` items

Use this whenever an effect resembles something in React Bits, Aceternity or another library:

1. **Write a behavior spec**, with no code: "Card with a soft radial glow under the cursor. Glow color is a prop. Fades out on leave. Static under reduced motion."
2. **Implement without opening the other library's source.** Seeing a live demo for the idea is fine. Reading or pasting their code is not.
3. **Use our own name, our own props API, and our own visual defaults** (timing, colors, shapes). Never reuse their component names (`SplashCursor`, `BackgroundBeams` and so on).
4. **Similarity check before merge:** a reviewer compares the result to the reference. If it looks like a 1:1 replica of a signature effect, change it.
5. Record it in meta: `provenance: { tier: "concept", spec: "specs/spotlight-card.md" }`.

When I write the code, I follow this process too: I build from the spec and never reproduce the source of restricted libraries.

---

## 5. Contributor rules

- **DCO sign-off** (`git commit -s`) on every commit: the contributor certifies they have the right to submit the code.
- The PR template includes a **provenance checkbox and source link**.
- Anything with an unclear origin is rejected.
- Never use other projects' names or logos to market Formyn. Comparison pages are factual only.

---

## 6. Our own license

- **Code:** MIT (repo root `LICENSE`).
- **Brand (logo, name):** _not_ MIT. Add `brand/LICENSE.md`: "The Formyn name and logo are trademarks. Do not use them to imply endorsement." This lets forks use the code without impersonating the project.
- Before launch: run a trademark search for "Formyn" in your target countries, and the logo similarity check GUIDELINES.md already asks for.
