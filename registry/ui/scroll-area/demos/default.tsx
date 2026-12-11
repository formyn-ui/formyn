import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"

const tags = Array.from({ length: 30 }, (_, i) => `v0.${30 - i}.0`)

export default function ScrollAreaDemo() {
  return (
    <ScrollArea className="h-56 w-48 rounded-xl border" aria-label="Releases">
      <div className="p-4">
        <p className="mb-3 text-sm font-medium">Releases</p>
        {tags.map((t) => (
          <div key={t}>
            <div className="text-sm tabular-nums">{t}</div>
            <Separator className="my-2" />
          </div>
        ))}
      </div>
    </ScrollArea>
  )
}
