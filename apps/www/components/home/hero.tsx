"use client"

import * as React from "react"
import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Slider } from "@/components/ui/slider"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { ToggleGroup, ToggleGroupItem } from "@/components/ui/toggle-group"

const bases = ["neutral", "stone", "zinc", "gray", "slate"] as const
const brands = [
  { id: "ink", label: "Ink", value: undefined, swatch: "oklch(0.21 0.006 285)" },
  { id: "blue", label: "Blue", value: "oklch(0.52 0.2 262)", swatch: "oklch(0.52 0.2 262)" },
  { id: "green", label: "Green", value: "oklch(0.5 0.13 160)", swatch: "oklch(0.5 0.13 160)" },
  { id: "rose", label: "Rose", value: "oklch(0.54 0.2 15)", swatch: "oklch(0.54 0.2 15)" },
] as const
const radii = [
  { id: "0", label: "Square", value: "0rem" },
  { id: "md", label: "Soft", value: "0.625rem" },
  { id: "lg", label: "Round", value: "1rem" },
] as const

function useTheme() {
  const [base, setBase] = React.useState<(typeof bases)[number]>("neutral")
  const [brand, setBrand] = React.useState<(typeof brands)[number]["id"]>("ink")
  const [radius, setRadius] = React.useState<(typeof radii)[number]["id"]>("md")
  const brandValue = brands.find((b) => b.id === brand)?.value
  const style = {
    "--radius": radii.find((r) => r.id === radius)!.value,
    ...(brandValue && {
      "--primary": brandValue,
      "--primary-foreground": "oklch(0.985 0 0)",
      "--ring": brandValue,
    }),
  } as React.CSSProperties
  return { base, setBase, brand, setBrand, radius, setRadius, style }
}

/** The live fragment: a real settings panel made of Formyn components. */
function SettingsPanel() {
  const [digest, setDigest] = React.useState([3])
  return (
    <Card className="w-full lg:w-[620px] gap-5 rounded-[calc(var(--radius)+6px)] pb-5 text-[14px]">
      <CardHeader>
        <CardTitle className="text-[17px]">Workspace</CardTitle>
        <CardDescription>Choose how Northwind Studio hears about changes.</CardDescription>
      </CardHeader>
      <CardContent>
        <Tabs defaultValue="notifications">
          <TabsList>
            <TabsTrigger value="general">General</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
            <TabsTrigger value="billing">Billing</TabsTrigger>
          </TabsList>
          <TabsContent value="notifications" className="mt-3 grid gap-5">
            <div className="flex items-center justify-between gap-4">
              <div>
                <Label htmlFor="hero-digest">Email digest</Label>
                <p className="mt-0.5 text-[13px] text-muted-foreground">
                  A summary of comments and deploys.
                </p>
              </div>
              <Switch id="hero-digest" defaultChecked />
            </div>
            <div className="grid gap-2.5">
              <div className="flex items-center justify-between">
                <Label id="hero-freq-label">Send every</Label>
                <span className="text-[13px] text-muted-foreground tabular-nums">
                  {digest[0]} {digest[0] === 1 ? "day" : "days"}
                </span>
              </div>
              <Slider
                aria-labelledby="hero-freq-label"
                value={digest}
                onValueChange={setDigest}
                min={1}
                max={7}
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div className="grid gap-2">
                <Label htmlFor="hero-reply">Reply-to</Label>
                <Input id="hero-reply" defaultValue="team@northwind.studio" />
              </div>
              <div className="grid gap-2">
                <Label htmlFor="hero-tz">Time zone</Label>
                <Select defaultValue="ist">
                  <SelectTrigger id="hero-tz" className="w-full">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="ist">Kolkata (UTC+5:30)</SelectItem>
                    <SelectItem value="gmt">London (UTC+0)</SelectItem>
                    <SelectItem value="est">New York (UTC−5)</SelectItem>
                    <SelectItem value="jst">Tokyo (UTC+9)</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </TabsContent>
          <TabsContent value="general" className="mt-3 grid gap-2">
            <Label htmlFor="hero-name">Workspace name</Label>
            <Input id="hero-name" defaultValue="Northwind Studio" />
          </TabsContent>
          <TabsContent value="billing" className="mt-3 text-muted-foreground">
            Team plan, renews on 1 January.
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="justify-end gap-2">
        <Button variant="outline">Cancel</Button>
        <Button>Save changes</Button>
      </CardFooter>
    </Card>
  )
}

const pick =
  "h-9 rounded-none border-0 px-3 text-[15px] text-[var(--site-ink)] data-[state=on]:bg-[var(--site-ink)] data-[state=on]:text-[var(--site-ground)] hover:bg-[var(--site-step-2)]"

export function Hero() {
  const t = useTheme()
  return (
    <section
      className="relative isolate min-h-[100svh] overflow-hidden"
      aria-labelledby="hero-title"
    >
      <div className="frame grid grid-cols-12 gap-x-6 pt-[clamp(48px,9vh,120px)]">
        <div className="col-span-12 lg:col-span-7" data-reveal>
          <h1
            id="hero-title"
            className="max-w-[8.6em] text-[length:var(--step-display)] leading-[0.98] font-medium tracking-[-0.045em] text-balance"
          >
            Components you own as source.
          </h1>
          <p className="mt-8 max-w-[44ch] text-[length:var(--step-lead)] leading-[1.55]">
            Formyn UI is an open-source React library. Add any component to your project as editable
            code with the shadcn CLI, or let your AI agent install it from the registry.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-6">
            <Link href="/docs/components" className="btn">
              Browse components
            </Link>
            <Link
              href="/docs/installation"
              className="link text-[length:var(--step-body)] font-medium"
            >
              Installation guide
            </Link>
          </div>
        </div>

        {/* The live thing: the panel on the stage takes whatever base, brand color and radius you pick. */}
        <form
          aria-label="Theme the live panel"
          className="relative z-10 col-span-12 mt-12 grid max-w-[380px] content-start gap-5 lg:col-span-4 lg:col-start-9 lg:mt-2"
          onSubmit={(e) => e.preventDefault()}
          data-reveal
        >
          <fieldset className="grid gap-2">
            <legend className="mb-2 text-[length:var(--step-body)] font-medium">Base</legend>
            <ToggleGroup
              type="single"
              value={t.base}
              onValueChange={(v) => v && t.setBase(v as typeof t.base)}
              className="flex-wrap bg-[var(--site-step)]"
            >
              {bases.map((b) => (
                <ToggleGroupItem key={b} value={b} className={`${pick} capitalize`}>
                  {b}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </fieldset>
          <fieldset className="grid gap-2">
            <legend className="mb-2 text-[length:var(--step-body)] font-medium">
              Your brand color
            </legend>
            <ToggleGroup
              type="single"
              value={t.brand}
              onValueChange={(v) => v && t.setBrand(v as typeof t.brand)}
              className="bg-[var(--site-step)]"
            >
              {brands.map((b) => (
                <ToggleGroupItem key={b.id} value={b.id} className={`${pick} gap-2`}>
                  <span
                    aria-hidden="true"
                    className="size-3 slant"
                    style={{ background: b.swatch }}
                  />
                  {b.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </fieldset>
          <fieldset className="grid gap-2">
            <legend className="mb-2 text-[length:var(--step-body)] font-medium">Corners</legend>
            <ToggleGroup
              type="single"
              value={t.radius}
              onValueChange={(v) => v && t.setRadius(v as typeof t.radius)}
              className="bg-[var(--site-step)]"
            >
              {radii.map((r) => (
                <ToggleGroupItem key={r.id} value={r.id} className={pick}>
                  {r.label}
                </ToggleGroupItem>
              ))}
            </ToggleGroup>
          </fieldset>
        </form>
      </div>

      {/* The stage: one flat Ember field, its corner cut with the F's slant, bleeding off right and bottom. */}
      <div className="relative mt-14 lg:absolute lg:inset-y-0 lg:end-0 lg:mt-0 lg:ms-0 lg:w-[58%] lg:pt-[50vh]">
        <div className="notch stage-open relative h-full min-h-[560px] bg-[var(--site-accent)] px-[var(--margin)] pt-[calc(var(--margin)*2.5)] lg:ps-14 lg:pe-0 lg:pt-14">
          <div
            data-ui
            data-preview
            data-preset={t.base}
            style={t.style}
            className="fragment-settle w-full bg-transparent lg:w-fit"
          >
            <SettingsPanel />
          </div>
        </div>
      </div>
    </section>
  )
}
