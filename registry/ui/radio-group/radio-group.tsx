"use client"

import * as React from "react"
import { RadioGroup as RadioGroupPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Portions adapted from shadcn/ui (https://github.com/shadcn-ui/ui)
 * Copyright (c) 2023 shadcn. MIT License. Modified by Formyn UI contributors.
 */
function RadioGroup({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Root>) {
  return (
    <RadioGroupPrimitive.Root
      data-slot="radio-group"
      className={cn("grid gap-3", className)}
      {...props}
    />
  )
}

function RadioGroupItem({
  className,
  ...props
}: React.ComponentProps<typeof RadioGroupPrimitive.Item>) {
  return (
    <RadioGroupPrimitive.Item
      data-slot="radio-group-item"
      className={cn(
        "group/radio relative aspect-square size-4 shrink-0 rounded-full border border-input shadow-xs outline-none dark:bg-input/20",
        "transition-[border-color,box-shadow,scale] duration-150 ease-out enabled:active:scale-[0.92]",
        "data-[state=checked]:border-primary",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:enabled:active:scale-100",
        "after:absolute after:-inset-1 after:content-['']",
        className,
      )}
      {...props}
    >
      <RadioGroupPrimitive.Indicator forceMount className="grid place-content-center">
        {/* Scales in from 0.25 with a blur, per the icon cross-fade recipe. Opacity only under reduced motion. */}
        <span
          className={cn(
            "size-2 rounded-full bg-primary transition-[scale,opacity,filter] duration-300 ease-[cubic-bezier(0.2,0,0,1)]",
            "scale-25 opacity-0 blur-[2px] group-data-[state=checked]/radio:scale-100 group-data-[state=checked]/radio:opacity-100 group-data-[state=checked]/radio:blur-none",
            "motion-reduce:scale-100 motion-reduce:blur-none",
          )}
        />
      </RadioGroupPrimitive.Indicator>
    </RadioGroupPrimitive.Item>
  )
}

export { RadioGroup, RadioGroupItem }
