import Link from "next/link"

import items from "~/.generated/items.json"

/** All components, grouped by first category. */
export function ComponentIndex() {
  const groups = new Map<string, [string, { title: string; description: string }][]>()
  for (const [name, item] of Object.entries(
    items as Record<string, { title: string; description: string; categories: string[] }>,
  )) {
    const key = item.categories[0] ?? "other"
    groups.set(key, [...(groups.get(key) ?? []), [name, item]])
  }
  return (
    <div className="not-prose my-8 grid gap-10">
      {[...groups].map(([group, list]) => (
        <section key={group}>
          <h3 className="mb-3 text-sm font-medium text-fd-muted-foreground capitalize">{group}</h3>
          <ul className="grid gap-x-6 gap-y-1 sm:grid-cols-2">
            {list.map(([name, item]) => (
              <li key={name}>
                <Link
                  href={`/docs/components/${name}`}
                  className="-mx-2 block rounded-md px-2 py-1.5 transition-[background-color] duration-150 hover:bg-fd-accent"
                >
                  <span className="font-medium">{item.title}</span>
                  <span className="mt-0.5 line-clamp-1 block text-sm text-fd-muted-foreground">
                    {item.description}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </div>
  )
}
