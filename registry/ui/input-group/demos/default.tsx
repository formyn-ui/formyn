import { Search } from "lucide-react"
import { Button } from "@/components/ui/button"
import { InputGroup, InputGroupAddon, InputGroupInput } from "@/components/ui/input-group"
import { Kbd } from "@/components/ui/kbd"

export default function InputGroupDemo() {
  return (
    <div className="grid w-80 gap-3">
      <InputGroup>
        <InputGroupAddon>
          <Search aria-hidden="true" />
        </InputGroupAddon>
        <InputGroupInput aria-label="Search components" placeholder="Search components" />
        <InputGroupAddon align="end">
          <Kbd>⌘K</Kbd>
        </InputGroupAddon>
      </InputGroup>
      <InputGroup>
        <InputGroupAddon>https://</InputGroupAddon>
        <InputGroupInput aria-label="Website" placeholder="formyn.dev" />
        <InputGroupAddon align="end">
          <Button size="sm" variant="secondary" className="h-6 px-2">
            Check
          </Button>
        </InputGroupAddon>
      </InputGroup>
    </div>
  )
}
