# internal/scripts

Build scripts for the monorepo. Private, never published. Planned (Phase 1):

| Script                | Does                                                                   |
| --------------------- | ---------------------------------------------------------------------- |
| `build-registry.ts`   | `registry/**/*.meta.ts` → `apps/www/public/r/*.json` + `registry.json` |
| `build-llms.ts`       | → `llms.txt`, `llms-full.txt`, per-page `.md`                          |
| `build-mcp-index.ts`  | → search index bundled into `@formyn/mcp`                              |
| `eject-template.ts`   | copies registry files into a template for its export repo              |
| `new-item.ts`         | `pnpm new ui dialog`: creates folder, meta, demo, test and docs        |
| `check-provenance.ts` | fails CI if an item's `provenance` is missing or invalid               |
