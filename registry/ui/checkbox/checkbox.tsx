"use client"

import * as React from "react"
import { Checkbox as CheckboxPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Portions adapted from shadcn/ui (https://github.com/shadcn-ui/ui)
 * Copyright (c) 2023 shadcn. MIT License. Modified by Formyn UI contributors.
 */
function Checkbox({ className, ...props }: React.ComponentProps<typeof CheckboxPrimitive.Root>) {
  return (
    <CheckboxPrimitive.Root
      data-slot="checkbox"
      className={cn(
        "peer group/checkbox relative size-4 shrink-0 rounded-[5px] border border-input shadow-xs outline-none dark:bg-input/20",
        "transition-[background-color,border-color,box-shadow,scale] duration-150 ease-out enabled:active:scale-[0.92]",
        "data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:text-primary-foreground",
        "data-[state=indeterminate]:border-primary data-[state=indeterminate]:bg-primary data-[state=indeterminate]:text-primary-foreground",
        "focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "aria-invalid:border-destructive aria-invalid:ring-destructive/20",
        "disabled:cursor-not-allowed disabled:opacity-50 motion-reduce:enabled:active:scale-100",
        // A larger invisible hit area (24px) without changing the layout.
        "after:absolute after:-inset-1 after:content-['']",
        className,
      )}
      {...props}
    >
      <CheckboxPrimitive.Indicator forceMount className="grid place-content-center text-current">
        <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-3.5">
          {/* The check draws itself in; under reduced motion it simply fades. */}
          <path
            d="M3.5 8.5l3 3 6-7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            className={cn(
              "[stroke-dasharray:1] transition-[stroke-dashoffset,opacity] duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
              "[stroke-dashoffset:1] opacity-0 group-data-[state=checked]/checkbox:[stroke-dashoffset:0] group-data-[state=checked]/checkbox:opacity-100",
              "motion-reduce:[stroke-dashoffset:0]",
            )}
          />
          <path
            d="M4 8h8"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            className="opacity-0 transition-opacity duration-150 group-data-[state=indeterminate]/checkbox:opacity-100"
          />
        </svg>
      </CheckboxPrimitive.Indicator>
    </CheckboxPrimitive.Root>
  )
}

export { Checkbox }
