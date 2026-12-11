import * as React from "react"

import { cn } from "@/lib/utils"

/** An empty state: icon, title, description and actions, centered with a staggered entrance. */
function Empty({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="empty"
      className={cn(
        "flex min-w-0 flex-1 flex-col items-center justify-center gap-5 rounded-2xl border border-dashed p-8 text-center text-balance md:p-12",
        // Infrequent moment: stagger children 100ms (opacity, 4px blur, 12px rise). Opacity only under reduced motion.
        "*:animate-in *:fade-in-0 *:fill-mode-both *:duration-300 *:ease-out motion-safe:*:slide-in-from-bottom-3 motion-safe:*:blur-in-sm",
        "*:nth-2:delay-100 *:nth-3:delay-200 *:nth-4:delay-300",
        className,
      )}
      {...props}
    />
  )
}

const EmptyMedia = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="empty-media"
    className={cn(
      "grid size-11 place-items-center rounded-xl bg-muted text-foreground [&_svg:not([class*='size-'])]:size-5",
      className,
    )}
    {...props}
  />
)
const EmptyHeader = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="empty-header"
    className={cn("flex max-w-sm flex-col items-center gap-1.5", className)}
    {...props}
  />
)
const EmptyTitle = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="empty-title"
    className={cn("text-lg font-semibold tracking-[-0.01em]", className)}
    {...props}
  />
)
const EmptyDescription = ({ className, ...props }: React.ComponentProps<"p">) => (
  <p
    data-slot="empty-description"
    className={cn("text-sm text-muted-foreground", className)}
    {...props}
  />
)
const EmptyContent = ({ className, ...props }: React.ComponentProps<"div">) => (
  <div
    data-slot="empty-content"
    className={cn("flex flex-wrap items-center justify-center gap-2", className)}
    {...props}
  />
)

export { Empty, EmptyContent, EmptyDescription, EmptyHeader, EmptyMedia, EmptyTitle }
