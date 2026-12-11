import { Plus } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Kbd } from "@/components/ui/kbd"
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip"

export default function TooltipDemo() {
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Button variant="outline" size="icon" aria-label="New item">
          <Plus />
        </Button>
      </TooltipTrigger>
      <TooltipContent>
        New item <Kbd>N</Kbd>
      </TooltipContent>
    </Tooltip>
  )
}
