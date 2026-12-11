# Contributing to Formyn UI

Thanks for helping. Please read this before you open a pull request.

## Setup

```bash
pnpm install
pnpm build
pnpm lint && pnpm typecheck
```

Requires Node 22 or newer and pnpm 10.

## Repository layout

See [`plan/ARCHITECTURE.md`](plan/ARCHITECTURE.md). In short: components live in `registry/`, npm packages in `packages/` (runtime), `tooling/` (CLI) and `ai/` (MCP), and the website in `apps/www`.

## Where code may come from (important)

Every registry item declares a **provenance** tier. Read [`plan/LICENSING-AND-ATTRIBUTION.md`](plan/LICENSING-AND-ATTRIBUTION.md).

- ✅ Code you wrote yourself.
- ✅ Code adapted from MIT/Apache-2.0 projects, **with** the original notice kept in the file header and an entry in `THIRD_PARTY_NOTICES.md`.
- ❌ Code from React Bits, Aceternity UI, paid "Pro" kits, or anything without a clear open-source license, including "ported" or "rewritten" versions of it.
- ❌ Other projects' component names, brand names or logos.

Pull requests with unclear origin will be closed.

## Sign your commits (DCO)

Every commit needs a `Signed-off-by` line, certifying the [Developer Certificate of Origin](https://developercertificate.org/):

```bash
git commit -s -m "feat(ui): add switch"
```

## Commit and PR style

- Conventional commits: `feat(scope):`, `fix(scope):`, `docs:`, `chore:`.
- If you change a published npm package, add a changeset: `pnpm changeset`.
- Components must pass a11y checks, support `prefers-reduced-motion`, and look right in light and dark.

## Working on registry items

```bash
pnpm new ui badge          # scaffold an item (also: hook, lib, motion <category>, block <category>)
pnpm test                  # unit + accessibility tests
pnpm registry:check        # provenance, notices, no raw colors, required files
pnpm registry:build        # → apps/www/public/r/*.json
pnpm --filter @formyn-internal/playground dev   # http://localhost:4500
```

Try an item in another project:

```bash
FORMYN_REGISTRY_URL=http://localhost:4400/r pnpm registry:build
pnpm registry:serve
npx shadcn@latest add http://localhost:4400/r/button.json   # run inside the other project
```

Adapted files keep their license header **directly after the imports**, not above them. The shadcn CLI drops comments above the first import.
