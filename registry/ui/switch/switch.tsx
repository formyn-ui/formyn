"use client"

import * as React from "react"
import { Switch as SwitchPrimitive } from "radix-ui"

import { cn } from "@/lib/utils"

/**
 * Switch. The thumb stretches while pressed and settles on release, like a physical toggle.
 */
function Switch({
  className,
  size = "default",
  ...props
}: React.ComponentProps<typeof SwitchPrimitive.Root> & { size?: "sm" | "default" }) {
  return (
    <SwitchPrimitive.Root
      data-slot="switch"
      data-size={size}
      className={cn(
        "peer group/switch relative inline-flex shrink-0 items-center rounded-full border border-transparent p-0.5 shadow-xs outline-none",
        "h-5 w-9 data-[size=sm]:h-4 data-[size=sm]:w-7",
        "bg-input transition-[background-color,box-shadow] duration-200 data-[state=checked]:bg-primary dark:data-[state=unchecked]:bg-input/80",
        "focus-visible:ring-[3px] focus-visible:ring-ring/50",
        "disabled:cursor-not-allowed disabled:opacity-50",
        "after:absolute after:-inset-1 after:content-['']",
        className,
      )}
      {...props}
    >
      <SwitchPrimitive.Thumb
        data-slot="switch-thumb"
        className={cn(
          "pointer-events-none block h-full aspect-square rounded-full bg-background shadow-[0_1px_2px_oklch(0_0_0/0.2),0_0_0_0.5px_oklch(0_0_0/0.06)] dark:data-[state=checked]:bg-primary-foreground",
          "transition-[translate,width] duration-200 ease-[cubic-bezier(0.2,0,0,1)]",
          // Stretch toward the travel direction while pressed.
          "group-enabled/switch:group-active/switch:w-[calc(var(--thumb-w)+4px)] [--thumb-w:1rem] group-data-[size=sm]/switch:[--thumb-w:0.75rem]",
          "translate-x-0 data-[state=checked]:translate-x-[calc(var(--track-w)-100%-2px)] [--track-w:2.25rem] group-data-[size=sm]/switch:[--track-w:1.75rem]",
          "rtl:data-[state=checked]:-translate-x-[calc(var(--track-w)-100%-2px)]",
          "motion-reduce:transition-none",
        )}
      />
    </SwitchPrimitive.Root>
  )
}

export { Switch }
