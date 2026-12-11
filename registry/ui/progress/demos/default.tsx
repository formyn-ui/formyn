import { Progress } from "@/components/ui/progress"

export default function ProgressDemo() {
  return (
    <div className="grid w-72 gap-4">
      <Progress value={62} aria-label="Upload progress" />
      <Progress aria-label="Loading" />
    </div>
  )
}
