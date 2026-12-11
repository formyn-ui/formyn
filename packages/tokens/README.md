# @formyn/tokens

Neutral, themeable design tokens for [Formyn UI](https://formyn.dev), as CSS variables for Tailwind CSS v4.

Components only read semantic variables (`--background`, `--primary`, `--ring`…), so they follow your theme. Formyn's own brand colors are not included.

```css
@import "tailwindcss";
@import "@formyn/tokens/css"; /* Tailwind mapping + the neutral preset */
```

Use another preset instead of neutral:

```css
@import "tailwindcss";
@import "@formyn/tokens/css/theme.css";
@import "@formyn/tokens/css/themes/slate.css"; /* neutral | stone | zinc | gray | slate */
```

Dark mode is class-based: add `class="dark"` to `<html>`.

The same values are available as JSON (`@formyn/tokens/tokens.json`) and from JavaScript:

```ts
import { cssVars } from "@formyn/tokens"
cssVars("zinc") // { theme: { radius }, light: {...}, dark: {...} }
```

MIT licensed.
