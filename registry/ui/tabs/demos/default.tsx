import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

export default function TabsDemo() {
  return (
    <Tabs defaultValue="preview" className="w-80">
      <TabsList>
        <TabsTrigger value="preview">Preview</TabsTrigger>
        <TabsTrigger value="code">Code</TabsTrigger>
        <TabsTrigger value="props">Props</TabsTrigger>
      </TabsList>
      <TabsContent value="preview" className="text-sm text-muted-foreground">
        The live component.
      </TabsContent>
      <TabsContent value="code" className="text-sm text-muted-foreground">
        The source you copy.
      </TabsContent>
      <TabsContent value="props" className="text-sm text-muted-foreground">
        Every prop it accepts.
      </TabsContent>
    </Tabs>
  )
}
