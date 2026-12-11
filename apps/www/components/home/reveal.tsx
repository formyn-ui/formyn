"use client"

import { useEffect } from "react"

/** Marks [data-reveal] blocks .is-in once they enter, and numbers their children for the stagger. */
export function Reveal() {
  useEffect(() => {
    const blocks = document.querySelectorAll<HTMLElement>("[data-reveal]")
    blocks.forEach((block) =>
      [...block.children].forEach((c, i) => (c as HTMLElement).style.setProperty("--i", String(i))),
    )
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("is-in")
            io.unobserve(e.target)
          }
        }),
      { rootMargin: "0px 0px -12% 0px" },
    )
    blocks.forEach((b) => io.observe(b))
    return () => io.disconnect()
  }, [])
  return null
}
