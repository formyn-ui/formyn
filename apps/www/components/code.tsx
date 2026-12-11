import { CodeBlock, Pre } from "fumadocs-ui/components/codeblock"
import { highlight } from "fumadocs-core/highlight"

/** Server-highlighted code block in the Fumadocs frame, with a copy button. */
export async function Code({
  code,
  lang = "tsx",
  title,
}: {
  code: string
  lang?: string
  title?: string
}) {
  const rendered = await highlight(code.trimEnd(), {
    lang,
    themes: { light: "github-light", dark: "github-dark" },
    // Same output as Fumadocs MDX code blocks: colors as --shiki-light/--shiki-dark variables.
    defaultColor: false,
    components: {
      pre: (props) => (
        <CodeBlock title={title} className="my-0">
          <Pre {...props} />
        </CodeBlock>
      ),
    },
  })
  return <>{rendered}</>
}
