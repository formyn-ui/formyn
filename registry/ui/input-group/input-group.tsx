import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * InputGroup: an input with leading or trailing add-ons (icons, text, buttons).
 * Focus and invalid states are drawn on the whole group, so add-ons feel part of the field.
 */
function InputGroup({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="input-group"
      role="group"
      className={cn(
        "group/input-group relative flex h-9 w-full min-w-0 items-center rounded-md border border-input shadow-xs dark:bg-input/20",
        "transition-[color,border-color,box-shadow] duration-150",
        "has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-[3px] has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50",
        "has-[[aria-invalid=true]]:border-destructive has-[[aria-invalid=true]]:ring-destructive/20",
        "has-[:disabled]:opacity-50",
        className,
      )}
      {...props}
    />
  )
}

function InputGroupInput({ className, ...props }: React.ComponentProps<"input">) {
  return (
    <input
      data-slot="input-group-control"
      className={cn(
        "h-full min-w-0 flex-1 bg-transparent px-3 text-base outline-none placeholder:text-muted-foreground disabled:cursor-not-allowed md:text-sm",
        className,
      )}
      {...props}
    />
  )
}

function InputGroupAddon({
  className,
  align = "start",
  ...props
}: React.ComponentProps<"div"> & { align?: "start" | "end" }) {
  return (
    <div
      data-slot="input-group-addon"
      data-align={align}
      className={cn(
        "flex h-full shrink-0 items-center gap-1.5 text-sm text-muted-foreground select-none",
        "data-[align=start]:order-first data-[align=start]:ps-3 data-[align=end]:order-last data-[align=end]:pe-1.5",
        "[&>svg:not([class*='size-'])]:size-4",
        // A plain text or icon add-on next to the input needs less padding on the input side.
        "data-[align=start]:[&+input]:ps-2",
        className,
      )}
      {...props}
    />
  )
}

export { InputGroup, InputGroupInput, InputGroupAddon }
