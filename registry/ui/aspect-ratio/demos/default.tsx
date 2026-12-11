import { AspectRatio } from "@/components/ui/aspect-ratio"

export default function AspectRatioDemo() {
  return (
    <div className="w-80">
      <AspectRatio
        ratio={16 / 9}
        className="grid place-items-center rounded-xl bg-muted text-sm text-muted-foreground"
      >
        16 : 9
      </AspectRatio>
    </div>
  )
}
