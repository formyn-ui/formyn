import { Slider } from "@/components/ui/slider"

export default function SliderDemo() {
  return (
    <div className="grid w-72 gap-8">
      <Slider aria-label="Volume" defaultValue={[60]} />
      <Slider
        aria-label="Price range"
        thumbLabels={["Minimum price", "Maximum price"]}
        defaultValue={[20, 75]}
      />
    </div>
  )
}
