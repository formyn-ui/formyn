import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion"

export default function AccordionDemo() {
  return (
    <Accordion type="single" collapsible defaultValue="a" className="w-80">
      <AccordionItem value="a">
        <AccordionTrigger>Is it accessible?</AccordionTrigger>
        <AccordionContent>Yes. It follows the WAI-ARIA accordion pattern.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="b">
        <AccordionTrigger>Can I change the styles?</AccordionTrigger>
        <AccordionContent>You own the code. Edit anything.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="c">
        <AccordionTrigger>Does it respect reduced motion?</AccordionTrigger>
        <AccordionContent>Yes. It opens without animating.</AccordionContent>
      </AccordionItem>
    </Accordion>
  )
}
