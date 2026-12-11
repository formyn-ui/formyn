import * as React from "react"

import { cn } from "@/lib/utils"

/**
 * An iOS-style spinner: eight bars fading in sequence. It reads as "working" even under
 * reduced motion, where it slows down instead of stopping.
 */
function Spinner({
  className,
  label = "Loading",
  ...props
}: React.ComponentProps<"span"> & { label?: string }) {
  return (
    <span
      data-slot="spinner"
      role="status"
      aria-label={label}
      className={cn("relative inline-block size-4 text-current", className)}
      {...props}
    >
      {Array.from({ length: 8 }, (_, i) => (
        <span
          key={i}
          aria-hidden="true"
          className="absolute top-0 left-[calc(50%-0.0625em)] h-[30%] w-[12.5%] origin-[50%_166%] rounded-full bg-current animate-[formyn-spinner_0.8s_linear_infinite] motion-reduce:[animation-duration:1.6s]"
          style={{ rotate: `${i * 45}deg`, animationDelay: `${-0.8 + i * 0.1}s` }}
        />
      ))}
      <style>{"@keyframes formyn-spinner{from{opacity:1}to{opacity:.15}}"}</style>
    </span>
  )
}

export { Spinner }
