"use client"

import * as React from "react"
import { Toaster as Sonner, type ToasterProps } from "sonner"
import { CircleCheck, Info, LoaderCircle, OctagonX, TriangleAlert } from "lucide-react"

/**
 * Toasts powered by sonner, styled with Formyn tokens. Pass `theme` from your theme provider
 * ("light" | "dark" | "system"). Call toast() from "sonner" anywhere.
 */
function Toaster({ theme = "system", ...props }: ToasterProps) {
  return (
    <Sonner
      data-slot="toaster"
      theme={theme}
      className="toaster group"
      icons={{
        success: <CircleCheck className="size-4 text-success" />,
        info: <Info className="size-4 text-info" />,
        warning: <TriangleAlert className="size-4 text-warning" />,
        error: <OctagonX className="size-4 text-destructive" />,
        loading: <LoaderCircle className="size-4 animate-spin" />,
      }}
      toastOptions={{
        classNames: {
          toast: "rounded-xl! shadow-lg! backdrop-blur-md! motion-reduce:backdrop-blur-none!",
          description: "text-muted-foreground!",
        },
      }}
      style={
        {
          "--normal-bg": "color-mix(in oklab, var(--popover) 92%, transparent)",
          "--normal-text": "var(--popover-foreground)",
          "--normal-border": "var(--border)",
          "--border-radius": "0.75rem",
        } as React.CSSProperties
      }
      {...props}
    />
  )
}

export { Toaster }
