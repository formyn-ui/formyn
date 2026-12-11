"use client"

import * as React from "react"

import { useCopy } from "@/hooks/use-copy"

const names = [
  "accordion",
  "alert-dialog",
  "badge",
  "button",
  "card",
  "checkbox",
  "combobox",
  "command",
  "dialog",
  "dropdown-menu",
  "input-otp",
  "popover",
  "select",
  "sheet",
  "slider",
  "sonner",
  "switch",
  "tabs",
  "tooltip",
]

/** The closing sentence has a blank: type a component and the last word copies its install command. */
export function InstallSentence({ registryUrl }: { registryUrl: string }) {
  const [name, setName] = React.useState("dialog")
  const { copied, copy } = useCopy()
  const command = `pnpm dlx shadcn@latest add ${registryUrl}/${name.trim() || "dialog"}.json`

  return (
    <section
      aria-labelledby="install-title"
      className="frame grid items-end gap-12 py-[clamp(96px,12vh,160px)] lg:grid-cols-12"
    >
      <h2 id="install-title" className="sr-only">
        Install a component
      </h2>
      <form
        onSubmit={(e) => {
          e.preventDefault()
          void copy(command)
        }}
        className="text-[length:var(--step-display)] leading-[1.12] font-medium tracking-[-0.045em] lg:col-span-7"
        data-reveal
      >
        <p className="max-w-[11em]">
          Put a{" "}
          <label className="sr-only" htmlFor="install-name">
            Component name
          </label>
          <input
            id="install-name"
            list="install-names"
            value={name}
            onChange={(e) => setName(e.target.value.toLowerCase().replace(/[^a-z-]/g, ""))}
            spellCheck={false}
            autoComplete="off"
            className="slant inline-block h-[1.12em] w-[6.4em] bg-[var(--site-step-2)] px-[0.45em] align-bottom text-[var(--site-ink)] outline-none placeholder:text-[var(--site-soft)] focus-visible:bg-[var(--color-ember-100)]"
          />{" "}
          <span className="whitespace-nowrap">
            in my{" "}
            <button
              type="submit"
              className="slant inline-block h-[1.12em] bg-[var(--site-accent)] px-[0.5em] align-bottom text-[var(--site-accent-ink)] transition-[scale,background-color] duration-150 hover:bg-[var(--color-ember-400)] active:scale-[0.97] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--site-ink)] motion-reduce:active:scale-100"
            >
              app.
            </button>
          </span>
        </p>
        <datalist id="install-names">
          {names.map((n) => (
            <option key={n} value={n} />
          ))}
        </datalist>
      </form>
      <div
        data-ui
        className="grid gap-3 bg-[var(--color-graphite-900)] p-6 text-[var(--color-graphite-200)] lg:col-span-5"
      >
        <p className="text-[15px] text-[var(--color-graphite-400)]" aria-live="polite">
          {copied ? "Copied. Paste it in your terminal." : "Press the last word to copy this."}
        </p>
        <pre className="overflow-hidden text-[14px] leading-[1.6] break-all whitespace-pre-wrap">
          <code>{`$ ${command}`}</code>
        </pre>
        <p className="text-[15px] text-[var(--color-graphite-400)]">
          Creates{" "}
          <span className="text-[var(--color-graphite-100)]">
            components/ui/{name.trim() || "dialog"}.tsx
          </span>{" "}
          and installs what it needs.
        </p>
      </div>
    </section>
  )
}
