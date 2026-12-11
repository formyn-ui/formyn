import * as React from "react"

import { cn } from "@/lib/utils"

/** Joins buttons into one control. Inner corners and borders are merged. */
function ButtonGroup({
  className,
  orientation = "horizontal",
  ...props
}: React.ComponentProps<"div"> & { orientation?: "horizontal" | "vertical" }) {
  return (
    <div
      role="group"
      data-slot="button-group"
      data-orientation={orientation}
      className={cn(
        "flex w-fit items-stretch [&>*]:focus-visible:relative [&>*]:focus-visible:z-10",
        "data-[orientation=horizontal]:[&>*:not(:first-child)]:rounded-s-none data-[orientation=horizontal]:[&>*:not(:last-child)]:rounded-e-none data-[orientation=horizontal]:[&>*:not(:first-child)]:border-s-0",
        "data-[orientation=vertical]:flex-col data-[orientation=vertical]:[&>*:not(:first-child)]:rounded-t-none data-[orientation=vertical]:[&>*:not(:last-child)]:rounded-b-none data-[orientation=vertical]:[&>*:not(:first-child)]:border-t-0",
        // Joined buttons should not scale individually on press: it breaks the seam.
        "[&>[data-slot=button]]:enabled:active:scale-100",
        className,
      )}
      {...props}
    />
  )
}

export { ButtonGroup }
