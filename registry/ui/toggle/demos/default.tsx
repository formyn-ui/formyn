import { Bold, Italic } from "lucide-react"
import { Toggle } from "@/components/ui/toggle"

export default function ToggleDemo() {
  return (
    <div className="flex gap-2">
      <Toggle aria-label="Bold" defaultPressed>
        <Bold />
      </Toggle>
      <Toggle aria-label="Italic" variant="outline">
        <Italic />
      </Toggle>
    </div>
  )
}
