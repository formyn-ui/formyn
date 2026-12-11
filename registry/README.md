# registry/

The single source of truth for every copy-paste item. **Not an npm package.** See `plan/ARCHITECTURE.md` §3.

Each item is one folder: `<name>.tsx`, `<name>.meta.ts`, `docs.mdx`, `demos/`, `<name>.test.tsx`.

Rules (enforced by ESLint):

- Never import `@formyn/*` packages or anything in `apps/`, `tooling/`, `ai/`, `packages/`.
- Never hardcode Formyn brand colors. Use semantic tokens (`bg-background`, `text-foreground`, `ring`…).
- Every item declares `provenance` (see `plan/LICENSING-AND-ATTRIBUTION.md`).
