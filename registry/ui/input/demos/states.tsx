import { Input } from "@/components/ui/input"

export default function InputStates() {
  return (
    <div className="grid w-72 gap-3">
      <Input aria-label="Default" placeholder="Default" />
      <Input aria-label="Invalid" aria-invalid defaultValue="not-an-email" />
      <Input aria-label="Disabled" disabled placeholder="Disabled" />
      <Input aria-label="File" type="file" />
    </div>
  )
}
