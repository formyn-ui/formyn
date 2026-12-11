"use client"

import * as React from "react"
import { Slider as SliderPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Portions adapted from shadcn/ui (https://github.com/shadcn-ui/ui)
 * Copyright (c) 2023 shadcn. MIT License. Modified by Formyn UI contributors.
 */
function Slider({
  className,
  defaultValue,
  value,
  min = 0,
  max = 100,
  thumbLabels,
  ...props
}: React.ComponentProps<typeof SliderPrimitive.Root> & {
  /** Accessible names for each thumb, e.g. ["Minimum price", "Maximum price"]. */
  thumbLabels?: string[]
}) {
  const values = React.useMemo(
    () => (Array.isArray(value) ? value : Array.isArray(defaultValue) ? defaultValue : [min]),
    [value, defaultValue, min],
  )
  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "group/slider relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50",
        "data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          "relative grow overflow-hidden rounded-full bg-muted",
          "data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
          "transition-[height,width] duration-150 group-hover/slider:data-[orientation=horizontal]:h-2 group-hover/slider:data-[orientation=vertical]:w-2",
        )}
      >
        <SliderPrimitive.Range
          data-slot="slider-range"
          className="absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full"
        />
      </SliderPrimitive.Track>
      {values.map((_, i) => (
        <SliderPrimitive.Thumb
          key={i}
          data-slot="slider-thumb"
          aria-label={
            thumbLabels?.[i] ??
            (values.length > 1
              ? `${props["aria-label"] ?? "Value"} ${i + 1}`
              : (props["aria-label"] ?? "Value"))
          }
          className={cn(
            "relative block size-4 shrink-0 rounded-full border border-primary bg-background shadow-sm",
            "transition-[box-shadow,scale] duration-150 ease-out hover:ring-4 hover:ring-ring/30 active:scale-110",
            "outline-none focus-visible:ring-4 focus-visible:ring-ring/50 disabled:pointer-events-none",
            "after:absolute after:-inset-2 after:content-[''] motion-reduce:active:scale-100",
          )}
        />
      ))}
    </SliderPrimitive.Root>
  )
}

export { Slider }
