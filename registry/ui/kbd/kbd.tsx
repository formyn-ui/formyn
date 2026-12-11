import * as React from "react"

import { cn } from "@/lib/utils"

/** A keyboard key. Group several with KbdGroup: <KbdGroup><Kbd>⌘</Kbd><Kbd>K</Kbd></KbdGroup> */
function Kbd({ className, ...props }: React.ComponentProps<"kbd">) {
  return (
    <kbd
      data-slot="kbd"
      className={cn(
        "pointer-events-none inline-flex h-5 min-w-5 items-center justify-center gap-1 rounded-[5px] px-1",
        "border border-border bg-muted font-sans text-[11px] font-medium text-muted-foreground select-none",
        "shadow-[inset_0_-1px_0_0_var(--border)]",
        "[&_svg:not([class*='size-'])]:size-3",
        className,
      )}
      {...props}
    />
  )
}

function KbdGroup({ className, ...props }: React.ComponentProps<"span">) {
  return (
    <span
      data-slot="kbd-group"
      className={cn("inline-flex items-center gap-1", className)}
      {...props}
    />
  )
}

export { Kbd, KbdGroup }
