import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * Field: label, control, description and error as one accessible unit.
 * Wire the ids yourself (htmlFor, aria-describedby) or use useFieldIds().
 */
function Field({
  className,
  orientation = "vertical",
  invalid,
  ...props
}: React.ComponentProps<"div"> & { orientation?: "vertical" | "horizontal"; invalid?: boolean }) {
  return (
    <div
      role="group"
      data-slot="field"
      data-orientation={orientation}
      data-invalid={invalid || undefined}
      className={cn(
        "group/field flex w-full gap-2",
        "data-[orientation=vertical]:flex-col data-[orientation=horizontal]:items-center",
        "data-[invalid]:text-destructive",
        className,
      )}
      {...props}
    />
  )
}

function FieldDescription({ className, ...props }: React.ComponentProps<"p">) {
  return (
    <p
      data-slot="field-description"
      className={cn("text-[13px] leading-snug text-muted-foreground", className)}
      {...props}
    />
  )
}

function FieldError({ className, children, ...props }: React.ComponentProps<"p">) {
  if (!children) return null
  return (
    <p
      role="alert"
      data-slot="field-error"
      className={cn(
        "text-[13px] leading-snug font-medium text-destructive",
        "animate-in fade-in-0 slide-in-from-top-1 duration-200 motion-reduce:slide-in-from-top-0",
        className,
      )}
      {...props}
    >
      {children}
    </p>
  )
}

/** Stable ids for a field's control, description and error. */
function useFieldIds(name?: string) {
  const id = React.useId()
  const base = name ? `${name}-${id}` : id
  return {
    controlId: `${base}-control`,
    descriptionId: `${base}-description`,
    errorId: `${base}-error`,
  }
}

export { Field, FieldDescription, FieldError, useFieldIds }
