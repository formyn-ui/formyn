import { toast } from "sonner"
import { Button } from "@/components/ui/button"
import { Toaster } from "@/components/ui/sonner"

export default function SonnerDemo() {
  return (
    <>
      <Button
        variant="outline"
        onClick={() => toast.success("Saved", { description: "Your changes are live." })}
      >
        Show toast
      </Button>
      <Toaster />
    </>
  )
}
