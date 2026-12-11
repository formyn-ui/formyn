import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"

export default function PopoverDemo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="outline">Dimensions</Button>
      </PopoverTrigger>
      <PopoverContent className="grid gap-3">
        <p className="text-sm font-medium">Dimensions</p>
        <div className="grid grid-cols-3 items-center gap-2">
          <Label htmlFor="pop-w">Width</Label>
          <Input id="pop-w" defaultValue="100%" className="col-span-2 h-8" />
        </div>
      </PopoverContent>
    </Popover>
  )
}
