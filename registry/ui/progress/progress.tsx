"use client"

import * as React from "react"
import { Progress as ProgressPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Portions adapted from shadcn/ui (https://github.com/shadcn-ui/ui)
 * Copyright (c) 2023 shadcn. MIT License. Modified by Formyn UI contributors.
 */
function Progress({
  className,
  value,
  ...props
}: React.ComponentProps<typeof ProgressPrimitive.Root>) {
  return (
    <ProgressPrimitive.Root
      data-slot="progress"
      value={value}
      className={cn("relative h-1.5 w-full overflow-hidden rounded-full bg-muted", className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        data-slot="progress-indicator"
        className={cn(
          "h-full w-full flex-1 rounded-full bg-primary transition-[translate] duration-500 ease-[cubic-bezier(0.2,0,0,1)] motion-reduce:transition-none",
          // Indeterminate: a soft bar sweeps across. Under reduced motion it pulses in place.
          value == null &&
            "w-1/3 animate-[formyn-progress_1.4s_cubic-bezier(0.65,0,0.35,1)_infinite] motion-reduce:w-full motion-reduce:animate-pulse",
        )}
        style={value == null ? undefined : { translate: `-${100 - (value || 0)}% 0` }}
      />
      <style>{"@keyframes formyn-progress{from{translate:-100% 0}to{translate:300% 0}}"}</style>
    </ProgressPrimitive.Root>
  )
}

export { Progress }
