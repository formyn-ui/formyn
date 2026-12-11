import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"

export default function CheckboxDemo() {
  return (
    <div className="grid gap-3">
      <div className="flex items-center gap-2.5">
        <Checkbox id="cb-terms" defaultChecked />
        <Label htmlFor="cb-terms">Accept terms and conditions</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Checkbox id="cb-all" checked="indeterminate" />
        <Label htmlFor="cb-all">Select all (some selected)</Label>
      </div>
      <div className="flex items-center gap-2.5">
        <Checkbox id="cb-off" disabled />
        <Label htmlFor="cb-off">Disabled</Label>
      </div>
    </div>
  )
}
