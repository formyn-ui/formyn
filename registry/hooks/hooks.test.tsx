import { act, renderHook } from "@testing-library/react"
import { describe, expect, it, vi } from "vitest"
import { useCopy } from "@/hooks/use-copy"
import { useMediaQuery } from "@/hooks/use-media-query"
import { useMounted } from "@/hooks/use-mounted"
import { useReducedMotion } from "@/hooks/use-reduced-motion"

describe("hooks", () => {
  it("useMediaQuery follows matchMedia and its change events", () => {
    let matches = false
    const listeners = new Set<() => void>()
    vi.spyOn(window, "matchMedia").mockImplementation(
      (query) =>
        ({
          get matches() {
            return matches
          },
          media: query,
          addEventListener: (_: string, cb: () => void) => listeners.add(cb),
          removeEventListener: (_: string, cb: () => void) => listeners.delete(cb),
        }) as unknown as MediaQueryList,
    )
    const { result } = renderHook(() => useMediaQuery("(min-width: 768px)"))
    expect(result.current).toBe(false)
    act(() => {
      matches = true
      listeners.forEach((cb) => cb())
    })
    expect(result.current).toBe(true)
    vi.restoreAllMocks()
  })

  it("useReducedMotion queries prefers-reduced-motion", () => {
    const spy = vi.spyOn(window, "matchMedia")
    renderHook(() => useReducedMotion())
    expect(spy).toHaveBeenCalledWith("(prefers-reduced-motion: reduce)")
    vi.restoreAllMocks()
  })

  it("useMounted is true on the client", () => {
    const { result } = renderHook(() => useMounted())
    expect(result.current).toBe(true)
  })

  it("useCopy writes to the clipboard and resets", async () => {
    vi.useFakeTimers()
    const writeText = vi.fn().mockResolvedValue(undefined)
    Object.defineProperty(navigator, "clipboard", { value: { writeText }, configurable: true })
    const { result } = renderHook(() => useCopy(1000))
    await act(async () => {
      await result.current.copy("hello")
    })
    expect(writeText).toHaveBeenCalledWith("hello")
    expect(result.current.copied).toBe(true)
    act(() => vi.advanceTimersByTime(1000))
    expect(result.current.copied).toBe(false)
    vi.useRealTimers()
  })
})
