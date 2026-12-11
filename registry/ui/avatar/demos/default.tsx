import { Avatar, AvatarFallback, AvatarGroup } from "@/components/ui/avatar"

export default function AvatarDemo() {
  return (
    <AvatarGroup>
      {["AL", "GH", "KJ", "MR"].map((i) => (
        <Avatar key={i}>
          <AvatarFallback>{i}</AvatarFallback>
        </Avatar>
      ))}
    </AvatarGroup>
  )
}
