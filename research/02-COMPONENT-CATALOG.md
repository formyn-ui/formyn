# Formyn UI — Component, Block and Template Catalog

**843 items** across 6 libraries were analysed (raw lists: `catalog/all-components.csv` and `catalog/raw-lists-by-source.md`).
Deduplicated, they come to roughly **190 distinct component ideas, 25 block categories and 12 full-site template types**, listed below in Formyn's own taxonomy.

**Legend**

- **Source** (where the idea shows up): `S` shadcn · `H` HeroUI · `O` Origin/coss · `M` Magic UI · `A` Aceternity · `R` React Bits
- **Path:** 🟢 _fork OK_ (MIT/Apache, adapt and credit) · 🟡 _clean-room_ (concept only, write from scratch, Formyn name)
- **Priority:** **P0** = v0.1 launch · **P1** = v0.2 · **P2** = later

Names are Formyn's proposed names, kept deliberately different from the source names.

---

## 1. Primitives (`registry:ui`): the accessible core

Base: fork **shadcn** (MIT) primitives, use **Origin** for variants and **HeroUI** for API ideas. All 🟢.

| Group                                 | Components                                                                                                                                                                                                                                        | Src   | Pri                                            |
| ------------------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ----- | ---------------------------------------------- |
| Actions                               | Button, ButtonGroup, IconButton, Toggle, ToggleGroup, CloseButton, Link                                                                                                                                                                           | S H O | P0                                             |
| Forms                                 | Input, InputGroup, Textarea, Label, Field (label + hint + error), Fieldset, Checkbox, CheckboxGroup, Radio, Switch, Slider, RangeSlider, Select, NativeSelect, Combobox, Autocomplete, MultiSelect / TagInput, InputOTP, NumberField, SearchField | S H O | P0                                             |
| Date & color                          | Calendar, RangeCalendar, DatePicker, DateRangePicker, TimeField, ColorPicker, ColorSwatch                                                                                                                                                         | H O   | P1                                             |
| Overlays                              | Dialog, AlertDialog, Sheet, Drawer, Popover, HoverCard, Tooltip, DropdownMenu, ContextMenu, Command (⌘K)                                                                                                                                          | S H   | P0                                             |
| Navigation                            | Tabs, Breadcrumb, Pagination, NavigationMenu, Menubar, Sidebar, Stepper                                                                                                                                                                           | S H O | P0                                             |
| Data display                          | Card, Table, DataTable (sorting/filter/paging), Avatar, AvatarGroup, Badge, Chip/Tag, Kbd, Accordion, Collapsible, Timeline, Tree, Carousel, Chart wrappers                                                                                       | S H O | P0/P1                                          |
| Feedback                              | Alert, Toast (Sonner-style), Banner, Progress, ProgressCircle, Meter, Skeleton, Spinner, EmptyState                                                                                                                                               | S H O | P0                                             |
| Layout                                | Separator, ScrollArea, ScrollShadow, Resizable, AspectRatio, Surface, Container, Stack, Grid                                                                                                                                                      | S H   | P0                                             |
| Files & media                         | FileUpload / Dropzone, ImageCropper, CodeBlock (copy button, tabs), Terminal                                                                                                                                                                      | O M S | P1                                             |
| AI chat (new category in shadcn 2026) | Message, MessageList, PromptInput, Attachment, Reasoning/Trace, Suggestion chips                                                                                                                                                                  | S     | **P1. Differentiator:** AI-app UI is in demand |

**Target: ~70 primitives.** Origin has 600 variant demos (59 inputs, 54 buttons, 70 labels). Formyn should ship **3–8 curated variants per primitive** as docs examples, not 50.

---

## 2. Motion & effects (`registry:component`): the "wow" layer

### 2.1 Text effects

| Formyn name (proposed)                 | Concept                                     | Seen in                        | Path               | Pri |
| -------------------------------------- | ------------------------------------------- | ------------------------------ | ------------------ | --- |
| `TextReveal`                           | Words or letters fade/blur in, with stagger | M A R                          | 🟢 (Magic UI base) | P0  |
| `TextScramble`                         | Decode/encrypt character shuffle            | M(hyper-text) A R              | 🟢                 | P0  |
| `TextRotator`                          | Cycles words in place                       | M(word-rotate) A(flip-words) R | 🟢                 | P0  |
| `Typewriter`                           | Typing with caret                           | M A R                          | 🟢                 | P0  |
| `NumberFlow`                           | Animated counter or ticker                  | M R                            | 🟢                 | P0  |
| `ShimmerText`                          | A sweep of light across text                | M R                            | 🟢                 | P0  |
| `GradientText`                         | Animated gradient fill                      | M R                            | 🟢                 | P1  |
| `Highlighter`                          | Hand-drawn marker or underline              | M A                            | 🟢                 | P1  |
| `ScrollTextFill`                       | Text fills in as you scroll                 | M(text-reveal) R               | 🟢                 | P1  |
| `TextMorph`                            | Morphs between words                        | M                              | 🟢                 | P1  |
| `CircularText`                         | Text on a rotating circle                   | M(spinning-text) R             | 🟢                 | P2  |
| `VelocityMarqueeText`                  | Scroll-speed-reactive text rows             | M R                            | 🟢                 | P2  |
| `PressureText` / `ProximityText`       | Variable-font weight follows the cursor     | R                              | 🟡                 | P2  |
| `GlitchText`, `FuzzyText`, `AsciiText` | Distortion styles                           | R A                            | 🟡                 | P2  |

### 2.2 Backgrounds (CSS first, WebGL optional and lazy-loaded)

| Formyn name                                    | Concept                        | Seen in | Path            | Pri |
| ---------------------------------------------- | ------------------------------ | ------- | --------------- | --- |
| `GridPattern` / `DotPattern` / `StripePattern` | Static SVG patterns with masks | M A     | 🟢              | P0  |
| `FlickerGrid`                                  | Cells flicker randomly         | M       | 🟢              | P0  |
| `Aurora`                                       | Soft moving gradient blobs     | M A R   | 🟢 (CSS)        | P0  |
| `Noise`                                        | Grain overlay                  | M A R   | 🟢              | P0  |
| `Spotlight`                                    | Light cone or cursor spotlight | A M     | 🟡              | P1  |
| `Beams`                                        | Light beams or lines           | A R     | 🟡              | P1  |
| `Meteors` / `ShootingStars`                    | Diagonal streaks               | M A     | 🟢              | P1  |
| `RetroGrid`                                    | Perspective grid floor         | M       | 🟢              | P1  |
| `Particles`                                    | Canvas particles               | M R     | 🟢              | P1  |
| `RippleField`                                  | Concentric ripples             | M A     | 🟢              | P1  |
| `Dither`                                       | Ordered-dither shader          | M A R   | 🟢 (Magic UI)   | P2  |
| `MeshGradient` / `Silk` / `Plasma`             | WebGL gradient fields          | R A     | 🟡 (own shader) | P2  |
| `Warp` / `Tunnel` / `Hyperspeed`               | 3D speed effects               | M R     | 🟡              | P2  |
| `Globe` / `DottedMap`                          | 3D globe, dotted world map     | M A     | 🟢              | P1  |

### 2.3 Cards & surfaces

| Formyn name                  | Concept                                         | Seen in           | Path                   | Pri |
| ---------------------------- | ----------------------------------------------- | ----------------- | ---------------------- | --- |
| `SpotlightCard`              | Radial glow follows the cursor                  | M(magic-card) A R | 🟢                     | P0  |
| `BorderBeam`                 | A light travels along the border                | M A               | 🟢                     | P0  |
| `ShineBorder` / `GlowBorder` | Animated gradient border                        | M A R             | 🟢                     | P0  |
| `TiltCard`                   | 3D tilt on hover                                | A R               | 🟡                     | P1  |
| `GlareCard`                  | Specular glare on hover                         | M A R             | 🟢 (Magic glare-hover) | P1  |
| `BentoGrid`                  | Bento layout and cell                           | M A R             | 🟢                     | P0  |
| `CardStack` / `SwapStack`    | Stacked swipeable cards                         | A R               | 🟡                     | P1  |
| `ExpandableCard`             | Card that opens into a modal (layout animation) | A                 | 🟡                     | P1  |
| `FocusCards`                 | Hovered card sharp, others blurred              | A                 | 🟡                     | P2  |
| `GlassSurface`               | Frosted or liquid glass                         | A R               | 🟡                     | P1  |
| `ProfileCard` / `HoloCard`   | Showcase cards                                  | R                 | 🟡                     | P2  |

### 2.4 Buttons & micro-interactions

| Formyn name                                                                     | Seen in   | Path                   | Pri                                 |
| ------------------------------------------------------------------------------- | --------- | ---------------------- | ----------------------------------- |
| `ShimmerButton`, `GlowButton`, `PulseButton`, `RippleButton`                    | M         | 🟢                     | P0                                  |
| `MagneticButton`                                                                | A R       | 🟡                     | P1                                  |
| `HoverRevealButton` (icon slides in)                                            | M         | 🟢                     | P0                                  |
| `ThemeToggle` (animated, view transitions)                                      | M         | 🟢                     | P0                                  |
| `Confetti`, `ClickSpark`                                                        | M R       | 🟢 Confetti / 🟡 Spark | P1                                  |
| `HoldToConfirm`, `SlideToConfirm`, `SpringCheckbox`, `SquishSwitch`, `SwipeRow` | R (Micro) | 🟡                     | P2 (an original Formyn "Micro" set) |
| `CopyButton` (check-morph)                                                      | common    | 🟢                     | P0                                  |

### 2.5 Scroll, layout & navigation motion

| Formyn name                                                    | Seen in | Path                        | Pri |
| -------------------------------------------------------------- | ------- | --------------------------- | --- |
| `Marquee` (logos, cards, vertical, pause on hover)             | M A R   | 🟢                          | P0  |
| `BlurFade` / `Reveal` (in-view entrance)                       | M R     | 🟢                          | P0  |
| `AnimatedList` (staggered notifications)                       | M R     | 🟢                          | P0  |
| `ScrollProgress`                                               | M       | 🟢                          | P0  |
| `StickyScrollReveal` (sticky text, changing media)             | A       | 🟡                          | P1  |
| `ParallaxHero` / `ContainerScroll` (device tilts in on scroll) | A       | 🟡                          | P1  |
| `ScrollStack` (cards stack while scrolling)                    | R       | 🟡                          | P2  |
| `Dock` (macOS-style magnify)                                   | M A R   | 🟢                          | P1  |
| `FloatingNav` (hides/shows on scroll)                          | A       | 🟡                          | P0  |
| `PillNav` / `GooeyNav` / `StaggeredMenu`                       | R       | 🟡                          | P2  |
| `AnimatedBeam` (connects nodes with a beam)                    | M       | 🟢                          | P1  |
| `OrbitingCircles`, `IconCloud`                                 | M       | 🟢                          | P1  |
| `CompareSlider` (before/after)                                 | A       | 🟡                          | P1  |
| `ImageTrail`, `CursorFollower`, `SmoothCursor`                 | M R A   | 🟢 SmoothCursor / 🟡 others | P2  |
| `ProgressiveBlur`                                              | M       | 🟢                          | P1  |

### 2.6 Device mockups & showcase

`BrowserFrame` (Safari-style, but generic), `PhoneFrame`, `LaptopFrame`, `TerminalWindow`, `CodeComparison`, `TweetCard`, `VideoDialog`, `FileTree`. Seen in M and A. 🟢 for the Magic UI ones, 🟡 for Aceternity's MacBook scroll. P0–P1.

---

## 3. Blocks (`registry:block`): landing-page sections

Aceternity alone has 189 blocks. The categories below cover all of them. Formyn should build every block **only from Formyn primitives and effects**, so the whole set themes together.

| Category                    | Variants to ship (v0.1 → v1)                                                                                                                                                  | Pri                 |
| --------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ------------------- |
| **Navbar**                  | simple, centered-pill, mega-menu, floating (hides on scroll), with banner, mobile sheet                                                                                       | P0                  |
| **Hero**                    | centered, split + image, product screenshot, video bg, animated background (grid/aurora), with chat/prompt input (AI), with logo ticker, parallax gallery, terminal, waitlist | P0                  |
| **Logo cloud**              | static grid, marquee, blur-swap, multi-row                                                                                                                                    | P0                  |
| **Features**                | 3-column icons, bento (illustrated skeletons), tabs + media, sticky-scroll, accordion + image, alternating rows, isometric                                                    | P0                  |
| **Stats / metrics**         | number ticker, grid background, with chart                                                                                                                                    | P0                  |
| **Testimonials**            | grid, masonry, marquee wall, carousel, single highlight, tweet wall                                                                                                           | P0                  |
| **Pricing**                 | 3-tier, monthly/yearly toggle, comparison table, enterprise card, usage slider                                                                                                | P0                  |
| **CTA**                     | centered, with background effect, split with image, newsletter                                                                                                                | P0                  |
| **FAQ**                     | accordion, two-column, grid                                                                                                                                                   | P0                  |
| **Footer**                  | 4-column, big wordmark, minimal, with newsletter                                                                                                                              | P0                  |
| **Integrations**            | icon orbit, animated beam hub, grid                                                                                                                                           | P1                  |
| **How it works / Steps**    | numbered, timeline, beam-connected                                                                                                                                            | P1                  |
| **Team**                    | grid, cards, avatar row                                                                                                                                                       | P1                  |
| **Blog**                    | grid, magazine, with search/categories, article with TOC                                                                                                                      | P1                  |
| **Contact**                 | form + details, map, minimal                                                                                                                                                  | P1                  |
| **Auth**                    | login, signup, split screen, magic link, OTP                                                                                                                                  | P1                  |
| **Changelog**               | timeline, cards                                                                                                                                                               | P1                  |
| **Empty states / 404**      | illustrated, stacked cards                                                                                                                                                    | P1                  |
| **Dashboard shells**        | sidebar + header, stats cards, data table page, settings page                                                                                                                 | P1                  |
| **App screens**             | inbox, chat app, kanban, calendar, file manager                                                                                                                               | P2                  |
| **AI app**                  | chat UI, prompt playground, agent run trace, model picker                                                                                                                     | P1 (differentiator) |
| **E-commerce**              | product grid, product detail, cart drawer, checkout                                                                                                                           | P2                  |
| **Banners & announcements** | top bar, cookie consent, promo                                                                                                                                                | P1                  |
| **Illustrations**           | browser/phone mockups, world map, uptime chart, collaboration cursors                                                                                                         | P1                  |
| **Backgrounds**             | section-sized ready backgrounds                                                                                                                                               | P0                  |

**Target: 60 blocks at v0.1, 200 at v1.**

---

## 4. Full-site templates (`registry:page` / standalone repos): free

Paid "Pro" tiers elsewhere (Magic UI Pro, Aceternity Pro, Tailark, shadcnblocks) mostly sell these. **Making them free and AI-composable is Formyn's strongest hook.**

| #   | Template                     | Pages                                               | Pri                       |
| --- | ---------------------------- | --------------------------------------------------- | ------------------------- |
| 1   | **SaaS startup**             | home, pricing, about, blog, changelog, login/signup | P0                        |
| 2   | **AI product**               | home (prompt hero), pricing, docs link, playground  | P0                        |
| 3   | **Developer tool / CLI**     | home (terminal hero), docs, changelog               | P0                        |
| 4   | **Portfolio (designer/dev)** | home, work, case study, about, contact              | P0                        |
| 5   | **Agency / studio**          | home, services, work, contact                       | P1                        |
| 6   | **Mobile app launch**        | home (phone mockups), features, download            | P1                        |
| 7   | **Waitlist / coming soon**   | single page                                         | P0 (smallest, ship first) |
| 8   | **Documentation site**       | Fumadocs-based (dogfood formyn.dev)                 | P1                        |
| 9   | **Admin dashboard**          | overview, table, settings, auth                     | P1                        |
| 10  | **Blog / newsletter**        | home, post, tags, subscribe                         | P1                        |
| 11  | **Event / conference**       | home, schedule, speakers, tickets                   | P2                        |
| 12  | **E-commerce storefront**    | home, PLP, PDP, cart                                | P2                        |

Each template ships as a registry `page` item (`npx @formyn/cli template saas`), a GitHub template repo with a one-click deploy button, and a full-screen live preview at `formyn.dev/templates/<name>`.

---

## 5. Totals and what v0.1 contains

| Layer            | Distinct ideas |                                                                                 v0.1 (P0) | v1.0 target |
| ---------------- | -------------: | ----------------------------------------------------------------------------------------: | ----------: |
| Primitives       |            ~75 |                                                                                       ~50 |         ~75 |
| Motion & effects |           ~110 |                                                                                       ~35 |        ~100 |
| Blocks           |  25 categories |                                                                                       ~60 |        ~200 |
| Templates        |             12 |                                                         4 (waitlist, SaaS, AI, portfolio) |          12 |
| Hooks/utils      |            ~10 | 6 (`useReducedMotion`, `useInView`, `useMousePosition`, `useMediaQuery`, `useCopy`, `cn`) |          15 |

Fork vs clean-room share of the P0 set: about **85% 🟢 forkable** (shadcn, Magic UI, Origin). Only around 15% needs a clean-room rewrite. A fast, legal launch is realistic.
