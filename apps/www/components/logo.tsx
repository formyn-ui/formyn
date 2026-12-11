/** The two-piece geometric F. Inline so it takes currentColor. */
export function Symbol({ className, accent }: { className?: string; accent?: boolean }) {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className={className}>
      <path
        fill="currentColor"
        d="M 8,42 L 30,16 Q 36,9 47,9 H 94 Q 99,9 95,15 L 79,35 Q 73,43 63,43 H 43 Q 35,43 29,49 H 10 Q 3,49 8,42 Z"
      />
      <path
        fill={accent ? "var(--site-accent)" : "currentColor"}
        d="M 8,89 Q 9,76 17,66 L 26,57 Q 30,53 37,53 H 53 Q 59,53 55,59 L 40,80 Q 32,91 20,92 H 8 Z"
      />
    </svg>
  )
}

export function Wordmark({ className }: { className?: string }) {
  return (
    <span className={`inline-flex items-center gap-2 ${className ?? ""}`}>
      <Symbol className="size-[1.15em]" accent />
      <span className="font-semibold tracking-[-0.03em]">
        formyn<span className="font-normal text-[var(--site-soft)]"> ui</span>
      </span>
    </span>
  )
}
