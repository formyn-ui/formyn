import { useState } from "react"
import { Field, FieldDescription, FieldError, useFieldIds } from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function FieldDemo() {
  const [value, setValue] = useState("formyn")
  const ids = useFieldIds("username")
  const error = value.length < 3 ? "Use at least 3 characters." : undefined
  return (
    <Field invalid={!!error} className="w-72">
      <Label htmlFor={ids.controlId}>Username</Label>
      <Input
        id={ids.controlId}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        aria-invalid={!!error}
        aria-describedby={`${ids.descriptionId} ${ids.errorId}`}
      />
      <FieldDescription id={ids.descriptionId}>This is your public handle.</FieldDescription>
      <FieldError id={ids.errorId}>{error}</FieldError>
    </Field>
  )
}
