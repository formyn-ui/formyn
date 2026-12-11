import { useState } from "react"
import { Button } from "@/components/ui/button"

export default function ButtonLoading() {
  const [loading, setLoading] = useState(false)
  return (
    <Button
      loading={loading}
      onClick={() => {
        setLoading(true)
        setTimeout(() => setLoading(false), 1600)
      }}
    >
      {loading ? "Saving…" : "Save changes"}
    </Button>
  )
}
