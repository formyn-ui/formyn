import { StrictMode, useEffect, useState } from "react"
import { createRoot } from "react-dom/client"
import { demos, type Demo } from "./demos"
import { themeCss, type PresetName } from "./themes"
import "./index.css"

type Mode = "light" | "dark"

function readHash() {
  // #/view/button/default?mode=dark&preset=zinc  → isolated view (visual tests)
  // #/button                                     → all demos of one item
  const [path = "", query = ""] = window.location.hash.slice(1).split("?")
  const params = new URLSearchParams(query)
  return {
    path,
    mode: (params.get("mode") as Mode) || null,
    preset: (params.get("preset") as PresetName) || null,
  }
}

function useHash() {
  const [hash, setHash] = useState(readHash)
  useEffect(() => {
    const on = () => setHash(readHash())
    window.addEventListener("hashchange", on)
    return () => window.removeEventListener("hashchange", on)
  }, [])
  return hash
}

function useTheme(preset: PresetName, mode: Mode) {
  useEffect(() => {
    let style = document.getElementById("formyn-theme") as HTMLStyleElement | null
    if (!style) {
      style = document.createElement("style")
      style.id = "formyn-theme"
      document.head.append(style)
    }
    style.textContent = themeCss[preset]
    document.documentElement.classList.toggle("dark", mode === "dark")
  }, [preset, mode])
}

function DemoCard({ demo }: { demo: Demo }) {
  return (
    <section className="overflow-hidden rounded-xl border">
      <header className="flex items-center justify-between border-b px-4 py-2 text-xs text-muted-foreground">
        <span>{demo.name}</span>
        <a className="hover:text-foreground" href={`#/view/${demo.id}`}>
          isolate ↗
        </a>
      </header>
      <div className="flex min-h-40 items-center justify-center p-8">
        <demo.Component />
      </div>
    </section>
  )
}

function App() {
  const hash = useHash()
  const [preset, setPreset] = useState<PresetName>(hash.preset ?? "neutral")
  const [mode, setMode] = useState<Mode>(hash.mode ?? "light")
  useTheme(hash.preset ?? preset, hash.mode ?? mode)

  if (hash.path.startsWith("/view/")) {
    const demo = demos.find((d) => d.id === hash.path.slice("/view/".length))
    return (
      <main
        data-testid="isolated"
        className="flex min-h-screen items-center justify-center bg-background p-10"
      >
        {demo ? <demo.Component /> : <p>Unknown demo</p>}
      </main>
    )
  }

  const items = [...new Set(demos.map((d) => d.item))]
  const selected = hash.path.slice(1) || items[0]
  const visible = demos.filter((d) => d.item === selected)

  return (
    <div className="flex min-h-screen bg-background text-foreground">
      <aside className="w-56 shrink-0 border-r p-4">
        <div className="mb-6 flex items-center gap-2 font-semibold">
          <img src="/favicon.svg" alt="" className="size-5 dark:invert" />
          playground
        </div>
        <nav className="flex flex-col gap-1 text-sm">
          {items.map((item) => (
            <a
              key={item}
              href={`#/${item}`}
              className="rounded-md px-2 py-1 hover:bg-accent aria-[current=page]:bg-accent aria-[current=page]:font-medium"
              aria-current={item === selected ? "page" : undefined}
            >
              {item}
            </a>
          ))}
        </nav>
      </aside>
      <main className="flex-1 p-8">
        <div className="mb-6 flex items-center justify-between">
          <h1 className="text-2xl font-semibold">{selected}</h1>
          <div className="flex items-center gap-2 text-sm">
            <label className="flex items-center gap-2">
              Preset
              <select
                className="rounded-md border border-input bg-background px-2 py-1"
                value={preset}
                onChange={(e) => setPreset(e.target.value as PresetName)}
              >
                {Object.keys(themeCss).map((p) => (
                  <option key={p}>{p}</option>
                ))}
              </select>
            </label>
            <button
              className="rounded-md border border-input px-3 py-1 hover:bg-accent"
              onClick={() => setMode(mode === "light" ? "dark" : "light")}
            >
              {mode === "light" ? "Dark" : "Light"} mode
            </button>
          </div>
        </div>
        <div className="grid gap-4 lg:grid-cols-2">
          {visible.map((d) => (
            <DemoCard key={d.id} demo={d} />
          ))}
        </div>
      </main>
    </div>
  )
}

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
