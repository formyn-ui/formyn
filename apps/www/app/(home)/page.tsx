import Link from "next/link"

import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Symbol, Wordmark } from "~/components/logo"
import { Hero } from "~/components/home/hero"
import { InlineSwitch } from "~/components/home/inline-switch"
import { InstallSentence } from "~/components/home/install-sentence"
import { Reveal } from "~/components/home/reveal"
import { Showcase } from "~/components/home/showcase"
import items from "~/.generated/items.json"
import { githubUrl, registryUrl } from "~/lib/shared"
import "~/components/home/home.css"

const count = Object.keys(items).length

function Nav() {
  return (
    <header className="frame flex h-[72px] items-center justify-between text-[15px]">
      <Link href="/" aria-label="Formyn UI home" className="text-[18px]">
        <Wordmark />
      </Link>
      <nav aria-label="Main" className="flex items-center gap-[clamp(14px,2.4vw,32px)]">
        <Link href="/docs" className="hidden hover:text-[var(--site-link)] sm:inline">
          Docs
        </Link>
        <Link href="/docs/components" className="hover:text-[var(--site-link)]">
          Components
        </Link>
        <Link href="/docs/ai" className="hidden hover:text-[var(--site-link)] sm:inline">
          For agents
        </Link>
        <a href={githubUrl} className="hover:text-[var(--site-link)]">
          GitHub
        </a>
      </nav>
    </header>
  )
}

/** A frame for an inline picture word in the statement. */
function Slot({ children, wide }: { children: React.ReactNode; wide?: boolean }) {
  return (
    <span
      data-ui
      className={`mx-[0.12em] inline-grid h-[1.15em] ${wide ? "w-[4.2em]" : "w-[2.1em]"} translate-y-[0.16em] place-items-center overflow-hidden bg-[var(--site-step-2)] align-baseline`}
    >
      {children}
    </span>
  )
}

function Statement() {
  return (
    <section
      aria-labelledby="what-title"
      className="frame grid gap-14 py-[clamp(96px,14vh,180px)] lg:grid-cols-12"
    >
      <h2 id="what-title" className="sr-only">
        What every component gives you
      </h2>
      <p
        className="text-[length:var(--step-statement)] leading-[1.42] max-sm:text-[22px] font-medium tracking-[-0.02em] lg:col-span-9"
        data-reveal
      >
        <span>
          Each part is code you edit
          <Slot wide>
            <span className="bg-transparent text-[15px] font-normal">
              <span className="px-1 font-medium text-[var(--site-ink)]">button.tsx</span>
            </span>
          </Slot>
          , moves with care
          <Slot>
            <span
              data-preview
              data-preset="neutral"
              className="grid place-items-center bg-transparent"
            >
              <InlineSwitch />
            </span>
          </Slot>
          , passes axe
          <Slot wide>
            <span data-preview data-preset="neutral" className="bg-transparent">
              <span className="text-[15px] font-medium text-success">0 issues</span>
            </span>
          </Slot>
          and has a page agents read.
        </span>
      </p>
      <div className="grid content-end gap-6 lg:col-span-5 lg:col-start-7" data-reveal>
        <p className="max-w-[46ch] text-[length:var(--step-lead)] leading-[1.55]">
          Overlays grow from their trigger and leave faster than they arrive. With reduced motion
          turned on, they fade in place. Every demo runs through axe and visual snapshots in light
          and dark before it ships.
        </p>
        <Link href="/docs/motion-and-accessibility" className="link w-fit font-medium">
          Read the motion and accessibility rules
        </Link>
      </div>
    </section>
  )
}

function Steps() {
  const add = `$ pnpm dlx shadcn@latest add \\
    ${registryUrl}/switch.json

+ Created components/ui/switch.tsx
+ Installed radix-ui`
  const own = `export function Switch({ size = "default", ...props }) {
  return (
    <SwitchPrimitive.Root
      data-size={size}
      className={cn(
        "peer inline-flex h-6 w-11 rounded-full",
        "bg-input data-[state=checked]:bg-primary",
      )}
      {...props}
    />
  )
}`
  return (
    <section
      aria-labelledby="steps-title"
      className="frame pt-[clamp(48px,6vh,96px)] pb-[clamp(96px,14vh,200px)]"
    >
      <div className="grid grid-cols-1 items-end gap-x-2.5 gap-y-10 lg:grid-cols-12">
        <div className="flex flex-col gap-8 lg:col-span-3 lg:h-[60vh] lg:justify-between">
          <h2
            id="steps-title"
            className="text-[length:var(--step-h2)] leading-[1.08] font-medium tracking-[-0.035em]"
          >
            From one command
          </h2>
          <div
            className="flex h-[34vw] min-h-[240px] items-end overflow-hidden bg-[var(--site-step-2)] p-5 lg:h-[30vh]"
            data-ui
          >
            <pre className="w-full overflow-hidden text-[14px] leading-[1.6] whitespace-pre-wrap text-[var(--site-ink)]">
              <code>{add}</code>
            </pre>
          </div>
        </div>
        <div
          className="flex h-[46vw] min-h-[300px] items-end overflow-hidden bg-[var(--color-graphite-900)] p-6 lg:col-span-4 lg:h-[44vh]"
          data-ui
        >
          <pre className="w-full overflow-hidden text-[14px] leading-[1.6] text-[var(--color-graphite-200)]">
            <code>{own}</code>
          </pre>
        </div>
        <div className="flex h-[62vw] min-h-[360px] flex-col justify-end bg-[var(--site-accent)] p-6 lg:col-span-5 lg:h-[60vh] lg:p-10">
          <div
            data-ui
            data-preview
            data-preset="stone"
            style={
              {
                "--primary": "oklch(0.5 0.13 160)",
                "--primary-foreground": "oklch(0.985 0 0)",
                "--radius": "1rem",
              } as React.CSSProperties
            }
            className="grid w-fit gap-5 rounded-[1.4rem] p-7 bg-background"
          >
            <div className="flex items-center gap-3 text-[14px]">
              <Switch defaultChecked aria-label="Deploy previews" />
              Deploy previews
            </div>
            <div className="flex gap-2">
              <Button>Publish</Button>
              <Button variant="outline">Preview</Button>
            </div>
          </div>
        </div>

        <div className="lg:col-span-3" data-reveal>
          <p className="text-[length:var(--step-lead)] font-medium">Add</p>
          <p className="mt-1 max-w-[30ch] text-[length:var(--step-body)] leading-[1.55] text-[var(--site-soft)]">
            One command copies the source into your project and installs what it needs.
          </p>
        </div>
        <div className="lg:col-span-4" data-reveal>
          <p className="text-[length:var(--step-lead)] font-medium">Own</p>
          <p className="mt-1 max-w-[34ch] text-[length:var(--step-body)] leading-[1.55] text-[var(--site-soft)]">
            It is your file now. Rename it, restyle it, delete what you don&apos;t need.
          </p>
        </div>
        <div className="lg:col-span-5" data-reveal>
          <p className="text-[length:var(--step-lead)] font-medium">Ship</p>
          <p className="mt-1 max-w-[38ch] text-[length:var(--step-body)] leading-[1.55] text-[var(--site-soft)]">
            It reads your tokens, so it wears your brand. Here: a stone base, a green primary, round
            corners.
          </p>
        </div>
      </div>
    </section>
  )
}

function Proof() {
  const names = [
    "Radix UI",
    "Tailwind CSS v4",
    "shadcn registry",
    "React 19",
    "axe-core",
    "MIT licence",
  ]
  return (
    <section aria-labelledby="proof-title" className="frame py-[clamp(64px,10vh,160px)]">
      <div className="grid grid-cols-2 gap-1.5 lg:grid-cols-4 lg:gap-2" data-reveal>
        <div className="col-span-2 flex min-h-[120px] flex-col justify-between bg-[var(--site-accent)] p-6 text-[var(--site-accent-ink)] lg:aspect-[3/1] lg:p-8">
          <h2
            id="proof-title"
            className="text-[length:var(--step-h2)] leading-[1.05] font-medium tracking-[-0.035em]"
          >
            Built on open ground
          </h2>
          <p className="max-w-[40ch] text-[length:var(--step-body)] leading-[1.5]">
            {count} components today, each with tests, an accessibility check and a credit line for
            the work it builds on.
          </p>
        </div>
        {names.map((n) => (
          <div
            key={n}
            className="aspect-[3/2] bg-[var(--site-step)] p-5 text-[length:var(--step-statement)] leading-[1.1] font-semibold tracking-[-0.03em] lg:p-6"
          >
            {n}
          </div>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  const cols = [
    {
      title: "Docs",
      links: [
        ["Introduction", "/docs"],
        ["Installation", "/docs/installation"],
        ["Theming", "/docs/theming"],
        ["Dark mode", "/docs/dark-mode"],
      ],
    },
    {
      title: "Components",
      links: [
        ["All components", "/docs/components"],
        ["Dialog", "/docs/components/dialog"],
        ["Command", "/docs/components/command"],
        ["Select", "/docs/components/select"],
      ],
    },
    {
      title: "For agents",
      links: [
        ["llms.txt", "/llms.txt"],
        ["llms-full.txt", "/llms-full.txt"],
        ["Registry index", "/r/registry.json"],
        ["Agent guide", "/docs/ai"],
      ],
    },
    {
      title: "Project",
      links: [
        ["GitHub", githubUrl],
        ["Credits", "/docs/credits"],
        ["Contributing", `${githubUrl}/blob/main/CONTRIBUTING.md`],
        ["Security", `${githubUrl}/blob/main/SECURITY.md`],
      ],
    },
  ]
  return (
    <footer className="bg-[var(--site-step)] pt-[clamp(64px,10vh,120px)] pb-8">
      <div className="frame">
        <div aria-hidden="true" className="flex items-end gap-[1.5vw] leading-[0.8]">
          <Symbol className="h-[clamp(72px,17vw,280px)] w-auto shrink-0" accent />
          <span className="text-[clamp(72px,19.5vw,330px)] font-semibold tracking-[-0.065em]">
            formyn
          </span>
        </div>
        <div className="mt-14 grid grid-cols-2 gap-x-6 gap-y-10 text-[15px] lg:grid-cols-12">
          {cols.map((c) => (
            <nav key={c.title} aria-label={c.title} className="lg:col-span-2">
              <p className="mb-3 font-medium">{c.title}</p>
              <ul className="grid gap-2" role="list">
                {c.links.map(([label, href]) => (
                  <li key={label}>
                    <a
                      href={href}
                      className="text-[var(--site-soft)] transition-[color] duration-150 hover:text-[var(--site-ink)]"
                    >
                      {label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
          <div className="col-span-2 grid content-start gap-2 lg:col-span-4 lg:col-start-9">
            <p className="font-medium">Formyn UI</p>
            <p className="text-[var(--site-soft)]">
              Interfaces with intention. Open source under the MIT licence.
            </p>
            <p className="text-[var(--site-soft)]">Brand by Devanalog Technologies.</p>
          </div>
        </div>
        <div className="mt-16 flex items-center justify-between gap-4 text-[15px] text-[var(--site-soft)]">
          <p>© {new Date().getFullYear()} Formyn UI contributors</p>
          <a href="#top" className="btn !h-10 !text-[15px] whitespace-nowrap">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  )
}

export default function Home() {
  return (
    <div id="top" className="site min-h-svh">
      <script
        dangerouslySetInnerHTML={{ __html: "document.documentElement.classList.add('js')" }}
      />
      <Reveal />
      <Nav />
      <main>
        <Hero />
        <Showcase />
        <Statement />
        <Steps />
        <Proof />
        <InstallSentence registryUrl={registryUrl} />
      </main>
      <Footer />
    </div>
  )
}
