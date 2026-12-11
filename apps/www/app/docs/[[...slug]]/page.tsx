import type { Metadata } from "next"
import { notFound } from "next/navigation"
import {
  DocsBody,
  DocsDescription,
  DocsPage,
  DocsTitle,
  MarkdownCopyButton,
  ViewOptionsPopover,
} from "fumadocs-ui/layouts/docs/page"
import { createRelativeLink } from "fumadocs-ui/mdx"

import { getMDXComponents } from "~/components/mdx"
import { gitConfig } from "~/lib/shared"
import { source } from "~/lib/source"

export default async function Page(props: PageProps<"/docs/[[...slug]]">) {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()

  const { body: MDX, toc } = await page.data.load()
  const markdownUrl = `${page.url}.md`
  const isComponent = page.slugs[0] === "components"
  const githubPath = isComponent
    ? `registry/ui/${page.slugs[1]}/docs.mdx`
    : `apps/www/content/docs/${encodeURI(page.path)}`

  return (
    <DocsPage toc={toc} full={page.data.full}>
      <DocsTitle className="tracking-[-0.03em]">{page.data.title}</DocsTitle>
      <DocsDescription className="mb-0 text-pretty">{page.data.description}</DocsDescription>
      <div className="flex flex-row items-center gap-2 pb-6">
        <MarkdownCopyButton markdownUrl={markdownUrl} />
        <ViewOptionsPopover
          markdownUrl={markdownUrl}
          githubUrl={`https://github.com/${gitConfig.user}/${gitConfig.repo}/blob/${gitConfig.branch}/${githubPath}`}
        />
      </div>
      <DocsBody>
        <MDX components={getMDXComponents({ a: createRelativeLink(source, page) })} />
      </DocsBody>
    </DocsPage>
  )
}

export async function generateStaticParams() {
  return source.generateParams()
}

export async function generateMetadata(props: PageProps<"/docs/[[...slug]]">): Promise<Metadata> {
  const params = await props.params
  const page = source.getPage(params.slug)
  if (!page) notFound()
  return { title: page.data.title, description: page.data.description }
}
