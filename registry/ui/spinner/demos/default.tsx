import { Spinner } from "@/components/ui/spinner"

export default function SpinnerDemo() {
  return (
    <div className="flex items-center gap-4 text-muted-foreground">
      <Spinner />
      <Spinner className="size-6" />
      <Spinner className="size-8 text-foreground" />
    </div>
  )
}
