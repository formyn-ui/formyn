"use client"

import * as React from "react"

import CommandDemo from "@registry/ui/command/demos/default"
import DialogDemo from "@registry/ui/dialog/demos/default"
import DropdownDemo from "@registry/ui/dropdown-menu/demos/default"
import OtpDemo from "@registry/ui/input-otp/demos/default"
import SonnerDemo from "@registry/ui/sonner/demos/default"
import TabsDemo from "@registry/ui/tabs/demos/default"

const parts = [
  {
    id: "command",
    name: "Command",
    Demo: CommandDemo,
    shape: "var(--color-graphite-900)",
    fact: "The list height follows the results as you type, so nothing jumps.",
  },
  {
    id: "dialog",
    name: "Dialog",
    Demo: DialogDemo,
    shape: "var(--site-accent)",
    fact: "Grows from 96% in 250ms, leaves in 150ms, and hands focus back to its trigger.",
  },
  {
    id: "dropdown",
    name: "Dropdown",
    Demo: DropdownDemo,
    shape: "var(--color-graphite-300)",
    fact: "Opens from the button that called it. Rows highlight instantly, with no lag.",
  },
  {
    id: "tabs",
    name: "Tabs",
    Demo: TabsDemo,
    shape: "var(--color-ember-200)",
    fact: "The pill glides to the tab you pick and changes course if you pick again.",
  },
  {
    id: "toast",
    name: "Toast",
    Demo: SonnerDemo,
    shape: "var(--color-graphite-700)",
    fact: "Frosted, stacked and announced politely to screen readers.",
  },
  {
    id: "otp",
    name: "One-time code",
    Demo: OtpDemo,
    shape: "var(--color-ember-400)",
    fact: "Each digit slides into its slot. Paste a whole code and it fills at once.",
  },
] as const

/** Pick a part: the live component stands on the F's slanted piece, which changes color with it. */
export function Showcase() {
  const [active, setActive] = React.useState<(typeof parts)[number]["id"]>("dialog")
  const part = parts.find((p) => p.id === active)!
  const { Demo } = part

  return (
    <section
      aria-labelledby="showcase-title"
      className="frame relative grid lg:min-h-[100svh] overflow-x-clip items-end gap-10 py-[clamp(64px,12vh,200px)] lg:grid-cols-12"
    >
      {/* Stage: the F's lower piece, huge, behind the live object. */}
      <div className="relative order-1 grid min-w-0 min-h-[56vh] place-items-center lg:order-2 lg:col-span-7 lg:col-start-6">
        <svg
          viewBox="0 0 56 44"
          aria-hidden="true"
          className="drift absolute inset-x-0 top-0 bottom-32 m-auto h-[64vh] lg:bottom-0 max-h-full w-auto max-w-full transition-[fill] duration-500"
          style={{ fill: part.shape }}
        >
          <path d="M 0.5,36 Q 1.5,23 9.5,13 L 18.5,4 Q 22.5,0 29.5,0 H 45.5 Q 51.5,0 47.5,6 L 32.5,27 Q 24.5,38 12.5,39 H 0.5 Z" />
        </svg>
        <div
          key={part.id}
          data-ui
          data-preview
          data-preset="neutral"
          className="swap-in relative grid min-h-[280px] min-w-[min(380px,90vw)] place-items-center rounded-2xl bg-background p-8"
        >
          <Demo />
        </div>
        <p className="relative mt-6 max-w-[34ch] text-[length:var(--step-lead)] leading-[1.5] lg:absolute lg:end-0 lg:bottom-[6%] lg:mt-0 lg:max-w-[24ch]">
          {part.fact}
        </p>
      </div>

      <div className="order-2 min-w-0 lg:order-1 lg:col-span-5" data-reveal>
        <h2
          id="showcase-title"
          className="text-[length:var(--step-h2)] leading-[1.15] font-medium tracking-[-0.035em] text-[var(--site-soft)]"
        >
          Try a part
        </h2>
        <ul className="mt-1 flex flex-wrap gap-x-6 lg:block" role="list">
          {parts.map((p) => (
            <li key={p.id} className="shrink-0">
              <button
                type="button"
                aria-pressed={p.id === active}
                onClick={() => setActive(p.id)}
                className={`text-start text-[length:var(--step-h2)] leading-[1.15] font-medium tracking-[-0.035em] whitespace-nowrap transition-[color] duration-200 outline-none focus-visible:underline focus-visible:decoration-2 focus-visible:underline-offset-8 ${
                  p.id === active
                    ? "text-[var(--site-ink)]"
                    : "text-[var(--site-soft)] hover:text-[var(--site-ink)]"
                }`}
              >
                {p.name}
                {p.id === active && (
                  <span
                    aria-hidden="true"
                    className="slant ms-3 inline-block h-[0.42em] w-[0.9em] bg-[var(--site-accent)] align-middle"
                  />
                )}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
