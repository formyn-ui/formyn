import { Combobox } from "@/components/ui/combobox"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "vite", label: "Vite" },
  { value: "astro", label: "Astro" },
  { value: "remix", label: "React Router" },
  { value: "start", label: "TanStack Start" },
]

export default function ComboboxDemo() {
  return (
    <Combobox
      options={frameworks}
      aria-label="Framework"
      placeholder="Select framework…"
      searchPlaceholder="Search frameworks…"
    />
  )
}
