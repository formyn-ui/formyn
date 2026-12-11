import { Badge } from "@/components/ui/badge"

export default function BadgeDemo() {
  return (
    <div className="flex flex-wrap gap-2">
      <Badge>New</Badge>
      <Badge variant="secondary">Beta</Badge>
      <Badge variant="outline">v0.1</Badge>
      <Badge variant="success">Passing</Badge>
      <Badge variant="warning">Review</Badge>
      <Badge variant="destructive">Failed</Badge>
      <Badge variant="info">Docs</Badge>
    </div>
  )
}
