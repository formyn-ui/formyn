import { Label } from "@/components/ui/label"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"

export default function RadioGroupDemo() {
  return (
    <RadioGroup defaultValue="comfortable" aria-label="Density">
      {["compact", "comfortable", "spacious"].map((v) => (
        <div key={v} className="flex items-center gap-2.5">
          <RadioGroupItem value={v} id={`density-${v}`} />
          <Label htmlFor={`density-${v}`} className="capitalize">
            {v}
          </Label>
        </div>
      ))}
    </RadioGroup>
  )
}
