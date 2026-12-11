import * as React from "react"

import { cn } from "@/lib/utils"

/** A placeholder with a gentle shimmer. Under reduced motion it stays still. */
function Skeleton({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="skeleton"
      aria-hidden="true"
      className={cn(
        "relative overflow-hidden rounded-md bg-muted",
        "after:absolute after:inset-0 after:-translate-x-full after:bg-linear-to-r after:from-transparent after:via-foreground/[0.06] after:to-transparent",
        "after:animate-[formyn-shimmer_1.6s_ease-in-out_infinite] motion-reduce:after:hidden",
        className,
      )}
      {...props}
    >
      <style>{"@keyframes formyn-shimmer{to{transform:translateX(100%)}}"}</style>
    </div>
  )
}

export { Skeleton }
