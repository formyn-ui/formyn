import { useEffect, useRef, useState, type RefObject } from "react"

export interface UseInViewOptions extends IntersectionObserverInit {
  /** Stop observing after the element first becomes visible. Default: false. */
  once?: boolean
}

/**
 * Tracks whether an element is in the viewport.
 *
 * @example
 * const [ref, inView] = useInView<HTMLDivElement>({ once: true, threshold: 0.2 })
 * return <div ref={ref} data-visible={inView} />
 */
export function useInView<T extends Element>({
  once = false,
  root = null,
  rootMargin = "0px",
  threshold = 0,
}: UseInViewOptions = {}): [RefObject<T | null>, boolean] {
  const ref = useRef<T>(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const node = ref.current
    if (!node) return
    if (typeof IntersectionObserver === "undefined") {
      setInView(true)
      return
    }
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry) return
        setInView(entry.isIntersecting)
        if (entry.isIntersecting && once) observer.disconnect()
      },
      { root, rootMargin, threshold },
    )
    observer.observe(node)
    return () => observer.disconnect()
  }, [once, root, rootMargin, threshold])

  return [ref, inView]
}
