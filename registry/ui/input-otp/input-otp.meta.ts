import { defineItem } from "@formyn/registry-kit"

export default defineItem({
  name: "input-otp",
  kind: "ui",
  title: "Input OTP",
  description: "A one-time code input with separate slots. Characters rise in as you type.",
  categories: ["forms"],
  files: [{ path: "input-otp.tsx" }],
  dependencies: ["input-otp"],
  registryDependencies: ["utils"],
  provenance: {
    tier: "adapted",
    source: "https://github.com/shadcn-ui/ui",
    license: "MIT",
    notes: "Animated character entry.",
  },
  a11y: {
    reducedMotion: "crossfade",
    keyboard: true,
    notes: "Paste fills every slot. Give it an aria-label.",
  },
  useWhen: "Verification codes, PINs.",
  avoidWhen: "",
})
