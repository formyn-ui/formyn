import type { ComponentType } from "react"

const modules = import.meta.glob<{ default: ComponentType }>("../../../registry/**/demos/*.tsx", {
  eager: true,
})

export interface Demo {
  /** "button/default" */
  id: string
  item: string
  name: string
  /** "ui", "motion/text", … */
  group: string
  Component: ComponentType
}

export const demos: Demo[] = Object.entries(modules)
  .map(([path, mod]) => {
    const parts = path.split("/registry/")[1]!.split("/")
    const name = parts.at(-1)!.replace(/\.tsx$/, "")
    const item = parts.at(-3)!
    const group = parts.slice(0, -3).join("/")
    return { id: `${item}/${name}`, item, name, group, Component: mod.default }
  })
  .sort((a, b) => a.id.localeCompare(b.id))
