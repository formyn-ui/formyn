import { HoverCard, HoverCardContent, HoverCardTrigger } from "@/components/ui/hover-card"

export default function HoverCardDemo() {
  return (
    <HoverCard>
      <HoverCardTrigger asChild>
        <a href="#formyn" className="text-sm font-medium underline-offset-4 hover:underline">
          @formyn
        </a>
      </HoverCardTrigger>
      <HoverCardContent>
        <p className="text-sm font-semibold">Formyn UI</p>
        <p className="mt-1 text-sm text-muted-foreground">
          Interfaces with intention. Open-source and AI-native.
        </p>
      </HoverCardContent>
    </HoverCard>
  )
}
