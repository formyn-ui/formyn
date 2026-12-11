import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select"

export default function NativeSelectDemo() {
  return (
    <NativeSelect aria-label="Country" defaultValue="in" className="w-48">
      <NativeSelectOption value="in">India</NativeSelectOption>
      <NativeSelectOption value="us">United States</NativeSelectOption>
      <NativeSelectOption value="de">Germany</NativeSelectOption>
      <NativeSelectOption value="jp">Japan</NativeSelectOption>
    </NativeSelect>
  )
}
