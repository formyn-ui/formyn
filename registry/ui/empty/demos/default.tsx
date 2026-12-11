import { Inbox } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Empty,
  EmptyContent,
  EmptyDescription,
  EmptyHeader,
  EmptyMedia,
  EmptyTitle,
} from "@/components/ui/empty"

export default function EmptyDemo() {
  return (
    <Empty className="w-96">
      <EmptyMedia>
        <Inbox aria-hidden="true" />
      </EmptyMedia>
      <EmptyHeader>
        <EmptyTitle>No projects yet</EmptyTitle>
        <EmptyDescription>Create a project to start installing components.</EmptyDescription>
      </EmptyHeader>
      <EmptyContent>
        <Button>New project</Button>
        <Button variant="outline">Import</Button>
      </EmptyContent>
    </Empty>
  )
}
