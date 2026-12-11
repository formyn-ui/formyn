import { useCallback, useEffect, useRef, useState } from "react"

/**
 * Copies text to the clipboard. `copied` stays true for `resetAfter` ms so the UI can
 * show feedback (for example a check icon).
 *
 * @example
 * const { copy, copied } = useCopy()
 * <button onClick={() => copy("npm i formyn")}>{copied ? "Copied" : "Copy"}</button>
 */
export function useCopy(resetAfter = 1500) {
  const [copied, setCopied] = useState(false)
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined)

  useEffect(() => () => clearTimeout(timer.current), [])

  const copy = useCallback(
    async (text: string) => {
      try {
        await navigator.clipboard.writeText(text)
      } catch {
        setCopied(false)
        return false
      }
      setCopied(true)
      clearTimeout(timer.current)
      timer.current = setTimeout(() => setCopied(false), resetAfter)
      return true
    },
    [resetAfter],
  )

  return { copy, copied }
}
