# @formyn/registry-kit

Schema and helpers for the [Formyn UI](https://formyn.dev) component registry. Used by the Formyn build, the `formyn` CLI and `@formyn/mcp`.

- `itemMetaSchema`: zod schema for an item's `*.meta.ts` (kind, files, dependencies, **provenance**, **a11y**, `useWhen`/`avoidWhen`)
- `defineItem()`: typed helper for meta files
- `toRegistryItem()`: converts a validated item to shadcn `registry-item.json` format

The registry output is shadcn-compatible, so `npx shadcn add` and the shadcn MCP server work with it.

MIT licensed.
