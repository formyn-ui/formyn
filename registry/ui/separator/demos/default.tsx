import { Separator } from "@/components/ui/separator"

export default function SeparatorDemo() {
  return (
    <div className="w-72">
      <p className="text-sm font-medium">Formyn UI</p>
      <p className="text-sm text-muted-foreground">Interfaces with intention.</p>
      <Separator className="my-4" />
      <div className="flex h-5 items-center gap-4 text-sm">
        <span>Docs</span>
        <Separator orientation="vertical" />
        <span>Blocks</span>
        <Separator orientation="vertical" />
        <span>Themes</span>
      </div>
    </div>
  )
}
