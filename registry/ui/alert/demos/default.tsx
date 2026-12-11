import { CircleCheck, TriangleAlert } from "lucide-react"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"

export default function AlertDemo() {
  return (
    <div className="grid w-96 gap-3">
      <Alert variant="success">
        <CircleCheck aria-hidden="true" />
        <AlertTitle>Deployed</AlertTitle>
        <AlertDescription>Your registry is live.</AlertDescription>
      </Alert>
      <Alert variant="destructive">
        <TriangleAlert aria-hidden="true" />
        <AlertTitle>Build failed</AlertTitle>
        <AlertDescription>Check the provenance report.</AlertDescription>
      </Alert>
    </div>
  )
}
