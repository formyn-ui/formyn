import { Label } from "@/components/ui/label"
import { Switch } from "@/components/ui/switch"

export default function SwitchDemo() {
  return (
    <div className="grid gap-4">
      <div className="flex items-center gap-3">
        <Switch id="sw-airplane" defaultChecked />
        <Label htmlFor="sw-airplane">Airplane mode</Label>
      </div>
      <div className="flex items-center gap-3">
        <Switch id="sw-small" size="sm" />
        <Label htmlFor="sw-small">Small</Label>
      </div>
    </div>
  )
}
