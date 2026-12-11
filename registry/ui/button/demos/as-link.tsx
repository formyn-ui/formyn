import { Button } from "@/components/ui/button"

export default function ButtonAsLink() {
  return (
    <Button asChild variant="outline">
      <a href="#docs">Read the docs</a>
    </Button>
  )
}
