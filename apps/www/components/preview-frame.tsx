"use client"

import * as React from "react"
import { RotateCcw } from "lucide-react"

import { demos } from "~/.generated/demos"

const presets = ["neutral", "stone", "zinc", "gray", "slate"] as const

/** The live stage for one registry demo. Neutral component tokens, never the site brand. */
export function PreviewFrame({
  name,
  align = "center",
}: {
  name: string
  align?: "center" | "start"
}) {
  const entry = demos[name]
  const [preset, setPreset] = React.useState<(typeof presets)[number]>("neutral")
  const [key, setKey] = React.useState(0)

  if (!entry) return <p className="text-fd-muted-foreground">Missing demo: {name}</p>
  const { Component } = entry

  return (
    <div className="not-prose overflow-hidden rounded-xl bg-fd-card">
      <div
        data-preview
        data-preset={preset}
        className={`flex min-h-[320px] w-full justify-center p-8 sm:p-12 ${align === "center" ? "items-center" : "items-start"}`}
      >
        <React.Suspense fallback={<span className="text-sm text-muted-foreground">Loading…</span>}>
          <Component key={key} />
        </React.Suspense>
      </div>
      <div className="flex items-center justify-end gap-1 bg-fd-muted/60 px-2 py-1.5 text-xs text-fd-muted-foreground">
        <label className="flex items-center gap-1.5 rounded-md px-2 py-1">
          <span>Base</span>
          <select
            value={preset}
            onChange={(e) => setPreset(e.target.value as (typeof presets)[number])}
            className="cursor-pointer bg-transparent font-medium text-fd-foreground capitalize outline-none focus-visible:ring-2 focus-visible:ring-fd-ring"
          >
            {presets.map((p) => (
              <option key={p} value={p}>
                {p}
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          onClick={() => setKey((k) => k + 1)}
          aria-label="Replay preview"
          className="grid size-7 place-items-center rounded-md transition-[background-color,color,scale] duration-150 hover:bg-fd-accent hover:text-fd-foreground active:scale-[0.96] focus-visible:ring-2 focus-visible:ring-fd-ring outline-none"
        >
          <RotateCcw className="size-3.5" aria-hidden="true" />
        </button>
      </div>
    </div>
  )
}
