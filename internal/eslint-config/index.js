// Shared ESLint flat config for the Formyn monorepo.
// Includes the folder boundary rules from plan/ARCHITECTURE.md §4.
import js from "@eslint/js"
import tseslint from "typescript-eslint"

const restrict = (patterns) => ({
  "no-restricted-imports": ["error", { patterns }],
})

export default tseslint.config(
  {
    ignores: ["**/dist/**", "**/.next/**", "**/.turbo/**", "**/node_modules/**", "research/**"],
  },
  js.configs.recommended,
  ...tseslint.configs.recommended,
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        "error",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_", destructuredArrayIgnorePattern: "^_" },
      ],
    },
  },

  // registry/: copy-paste items must never depend on Formyn packages or app code.
  {
    files: ["registry/**/*.{ts,tsx}"],
    // Only shipped files are restricted. Meta, demos, tests and config are never installed.
    ignores: [
      "registry/**/*.meta.ts",
      "registry/**/*.test.tsx",
      "registry/**/*.test.ts",
      "registry/**/demos/**",
      "registry/test/**",
      "registry/vitest.config.ts",
    ],
    rules: restrict([
      {
        group: ["@formyn/*", "formyn", "create-formyn"],
        message: "Registry items must not depend on Formyn npm packages (zero lock-in).",
      },
      {
        group: ["**/apps/**", "**/tooling/**", "**/ai/**", "**/packages/**"],
        message: "Registry items may only import third-party libs and other registry items.",
      },
    ]),
  },
  // tooling/ and ai/ never import each other: shared logic goes to @formyn/registry-kit.
  {
    files: ["tooling/**/*.{ts,tsx}"],
    rules: restrict([
      {
        group: ["@formyn/mcp", "**/ai/**"],
        message: "tooling/ must not import ai/. Move shared code to @formyn/registry-kit.",
      },
    ]),
  },
  {
    files: ["ai/**/*.{ts,tsx}"],
    rules: restrict([
      {
        group: ["formyn", "create-formyn", "**/tooling/**"],
        message: "ai/ must not import tooling/. Move shared code to @formyn/registry-kit.",
      },
    ]),
  },
  // Nothing imports the website.
  {
    files: [
      "packages/**/*.{ts,tsx}",
      "tooling/**/*.{ts,tsx}",
      "ai/**/*.{ts,tsx}",
      "templates/**/*.{ts,tsx}",
    ],
    rules: restrict([{ group: ["**/apps/**"], message: "Nothing may import from apps/." }]),
  },
)
