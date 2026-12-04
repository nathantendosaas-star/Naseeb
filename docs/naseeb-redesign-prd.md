# Masembe Group Website Redesign: PRD

| | |
|---|---|
| **Project** | Naseeb repo, live at masembe.vercel.app (Masembe Group of Companies: Masembe Real Estate, GRID MOTORS and Masembe Foundation) |
| **Repo** | github.com/nathantendosaas-star/Naseeb |
| **Owner** | Nathan |
| **Built by** | Nathan with AI coding agents (Gemini CLI / Claude Code) |
| **Status** | Draft v1, 2 December 2026 |
| **Companion file** | `naseeb-homepage.md` (the standalone build prompt for the home page) |

**Evidence labels used in this document**

| Label | Meaning |
|---|---|
| `[live]` | Measured on a live site this session (Firecrawl scrape) |
| `[repo]` | Read from the repo's source this session |
| `[est]` | Estimate or general knowledge, not verified this session |

---

## 1. Summary

The home page is stitched from two designs. The hero is a dark, blue, pill-shaped SaaS template. Everything below it is a bone-coloured, gold-accented, square-cornered luxury editorial. Neither is memorable, and the hero copy is generic agency boilerplate that says nothing about property or cars.

This redesign replaces both with one identity built from the company's own subject matter: **land and the grid**. Masembe Real Estate turns small survey plots into tall buildings. Grid Motors is named after the starting grid. One visual idea, **The Survey**, covers both.

The redesign borrows **scale and one pinned scroll moment from Apple**, and **restraint, long-form copy and quiet controls from Aesop**. It does not borrow either brand's palette or pixels.

---

## 2. Current-state audit

| # | Finding | Evidence |
|---|---|---|
| 1 | Hero uses near-black `#070709`, blue `#2563eb` glows and buttons, pill buttons and a pill "New" badge | `[repo]` ZeroPage.tsx, HeroSection.tsx |
| 2 | The rest of home uses bone `#F7F7F5`, gold `#d4af37` italic-serif eyebrows, square borders and tiny uppercase tracked labels | `[repo]` ZeroPage.tsx |
| 3 | Hero copy is generic: "We turn ideas into unforgettable visuals that captivate and convert". The badge reads "New / The Collective Intelligence / Read More" | `[live]` |
| 4 | `HeroSection.tsx` is not imported anywhere. The real hero is duplicated inside ZeroPage.tsx | `[repo]` |
| 5 | Home is one `min-h-[800vh]` scroll container with Lenis smooth scrolling and scroll-swapped text | `[repo]` |
| 6 | Home has its own floating pill header instead of using `GlobalHeader` | `[repo]` |
| 7 | Four route themes set by body classes in App.tsx: home black, About/Contact black with beige text, Cars white sans, Property dark gold serif | `[repo]` |
| 8 | `index.css` defines colour tokens, but pages hardcode hex: `#d4af37` about 49 times, `#dc2626` about 19, `#2563eb` about 4 | `[repo]` grep count |
| 9 | Five Google font families load through a blocking `@import` (Cormorant, Instrument Serif, Montserrat, Playfair, Space Mono) | `[repo]` index.css |
| 10 | Many labels are 8 to 10px (`text-[8px]`, `text-[9px]`, `text-[10px]`) | `[repo]` |
| 11 | Gold `#D4AF37` on bone `#F7F7F5` is roughly 2:1 contrast, which fails the 4.5:1 text minimum | `[est]` calculated |
| 12 | Film-grain overlay is hotlinked from grainy-gradients.vercel.app | `[repo]` |
| 13 | Two conflicting social titles: "Masembe Group — Real Estate & Grid Motors Kla" and "Collective Intelligence | Masembe Group Of Companies" | `[live]` |
| 14 | Live h1 is 115.2px, h2 60px, body 16px, fonts Montserrat and Instrument Serif | `[live]` |

**Not yet read:** ZeroPage.tsx lines 60 to 235 (data fetching and scroll maths), and every page other than the two landing pages. The build agent must read these before changing anything.

---

## 3. Goals, non-goals, success metrics

### Goals
1. One coherent identity across home, Property, Cars, About and Contact.
2. A home page that explains what Masembe does within the first screen, in plain language.
3. One unforgettable moment, not scattered effects.
4. Fast on mid-range Android over metered mobile data in Kampala.
5. Make enquiring easy: WhatsApp first, then call, then form.
6. A token system so AI agents stop hardcoding hex values.

### Non-goals
- No change to routes, Firebase schema, Firestore rules, the admin page or the tracking hooks' public API.
- No new backend, CMS or payment flow in this phase. A reservation deposit via MTN Mobile Money is a possible later phase.
- No rewrite of property or car data models.

### Success metrics (targets; measure the baseline first)

| Metric | Target |
|---|---|
| Home LCP on throttled 4G, mid-range Android profile | 2.5s or less |
| CLS | 0.1 or less |
| INP | 200ms or less |
| Lighthouse mobile performance, home | 85 or more |
| Home initial JavaScript (gzip) | Measure baseline, then reduce. Working budget 200KB |
| Hero video or image bytes before LCP | 0 (the hero is SVG and text) |
| Contrast | Every text pair 4.5:1 or better |
| Enquiry events tracked | whatsapp_click, call_click, enquiry_submit, door_estate_click, door_motors_click |

---

## 4. Audience and context

- **Who:** property investors and buyers, commercial developers, and car buyers and importers in and around Kampala. Some are diaspora buyers browsing on laptops, but most traffic is likely mobile `[est]`.
- **Context:** pricing is in UGX, sales are often in person, and WhatsApp is the default channel. MTN Mobile Money is the common payment rail.
- **Implications:** mobile-first at 390px, heavy media loads after first paint, WhatsApp and call buttons within thumb reach, "book a viewing" language over "contact sales".
- **Tone:** confident, specific and plain. No "unforgettable", "captivate" or "premier".

---

## 5. Design concept: The Survey (plot and grid)

### 5.1 The idea
Both businesses are about the grid. Real estate starts on a **survey plot**: a measured square of land (the existing copy cites 100 × 100 plots). Motors is **Grid** Motors, named after the **starting grid**. The whole site is drawn the way a surveyor marks land: corner pegs, dimension lines, a measured plot, painted slot boxes.

- **Estate** is marked in **survey yellow** (the paint on survey pegs and boundary stakes).
- **Motors** is marked in **grid red** (painted starting-grid lines).
- Both sit on shared neutrals, so it is one system with two marker colours, not two brands.

### 5.2 Principles
1. **Loud once, quiet everywhere.** The home hero's pinned extrusion is the one big moment. Everything else is calm, text-led and well spaced.
2. **Structure is information.** A dimension line shows a real dimension. A title-block cell holds real contact info. Numbers appear only where the content is a sequence.
3. **Land is square, pegs are round.** Photos, panels and buttons have square corners. Circles are reserved for pegs: markers, indicators and the enquiry button.
4. **Say what we do.** The hero headline states the proposition. Facts come from the company's own copy.
5. **Light by default, dark as a chapter.** Chalk is the base. Basalt (dark) appears as the Motors chapter and the showroom, like a night section in a product story.

### 5.3 What we deliberately avoid (and why)
| Avoided | Reason |
|---|---|
| Cream background with terracotta accent and serif display | A common generated-design default. Aesop's own palette is cream and terracotta `[live]`, so we take its restraint, not its colours |
| Near-black with a single acid accent | Another default. Our dark is a chapter, not the base |
| Tracked all-caps eyebrow above every heading | Template chrome. Labels are sentence case and only appear when they carry information |
| `01 / 02 / 03` numbering on non-sequences | Estate's three points are not a sequence. Motors' source, configure, deliver is, so only that is numbered |
| Accenting one word of a headline in italic or colour | The current home does this. We drop it |
| Pill buttons and soft blue glows | The cause of the hero mismatch |
| Gold as a luxury shorthand | Replaced by two purposeful marker colours |
| `→` appended to every link | Links say what they do |

### 5.4 Design plan review
First draft of this plan was "dark ink base, one gold accent, serif italic" which is the current site with better spacing. That is the generic luxury default, so it was discarded for the survey concept above. The earlier recommendation of a single group accent was also changed: two marker colours keyed to each vertical are more distinctive and keep Motors' existing red.

---

## 6. Benchmarks

### 6.1 Apple: scale and one scroll moment
`[est]` Attempted live measurement of apple.com/iphone returned an unreadable result, so these are general-knowledge traits to confirm by inspection.

| Take | Leave |
|---|---|
| One pinned object that changes with scroll progress, explaining the product | Heavy video and WebGL on every section |
| Very large display type with tight tracking | Scroll hijacking and smooth-scroll libraries |
| Alternating light and dark chapters | Product-photography dependence |
| Short declarative sentences | Apple's typefaces, imagery, wording |
| Static fallback under reduced motion | |

**Applied as:** the pinned plot-to-building extrusion in the hero (about 220svh), and a light-to-dark chapter change into Motors. Native scroll plus CSS `position: sticky`, no Lenis on the home page.

### 6.2 Aesop: restraint and long-form copy
`[live]` Measured on aesop.com (extraction confidence about 0.66, so treat values as indicative).

| Trait | Measured | Our use |
|---|---|---|
| Typeface | One family, Suisse Intl | Two families, clearly distinct (see 7.2) |
| Heading and body size | h1 36px, h2 30px, body 14px | We keep Aesop's quiet headings in content sections, but body is 18px for readability on phones |
| Text colour | `#333333`, not black, on `#FFFEF2` | Basalt `#1C201D` on chalk `#ECEEE8` |
| Buttons and inputs | Radius 0, dark fill with light text, input border `#D6D5CC` | Same logic: square, basalt fill, light text, 1px light borders |
| Overall | Low energy, text-led, minimalist | Estate chapter is a long-form reading experience |

**Aesop watch-out from its own profile:** restraint needs consistent, excellent imagery. See 7.7.

### 6.3 How they combine
Apple sets the scale for one moment (hero). Aesop sets the manner for everything else (spacing, copy, controls). Conflicts resolve in favour of Aesop outside the hero.

---

## 7. Design system

### 7.1 Colour tokens

| Token | Hex | Role |
|---|---|---|
| `chalk` | `#ECEEE8` | Base surface (survey paper) |
| `basalt` | `#1C201D` | Primary text on chalk, dark chapter surface |
| `slate` | `#5A6159` | Secondary text. About 5.4:1 on chalk |
| `survey` | `#F2BE1A` | Estate marker. Fill only, never text. Basalt text on it is about 9.5:1 |
| `grid-red` | `#C8281E` | Motors marker. Text on chalk about 4.7:1. On basalt use as fill or line only |
| `murram` | `#9B4F2C` | Illustration ground only (the soil under the plot). Never a UI accent |

All contrast figures `[est]` calculated; verify with a checker.

**Rules**
- Chalk and basalt make up about 90% of any screen.
- Yellow appears in Estate context, red in Motors context, both together only in the home "doors" pair.
- No gradients as decoration. No glows.

### 7.2 Typography
| Role | Family | Notes |
|---|---|---|
| Display and UI | **Bricolage Grotesque** (variable) | Expressive grotesque with weight, width and optical-size axes |
| Body and long-form | **Newsreader** (variable) | Readable text serif, 18 to 20px |

Install with `@fontsource-variable/bricolage-grotesque` and `@fontsource-variable/newsreader`. Verify the package names and which CSS files expose the width and optical-size axes. If width is unavailable, use weight only. Self-host, no Google `@import`. Remove Instrument Serif, Montserrat, Cormorant, Playfair and Space Mono after confirming nothing still uses them. Fallbacks: `ui-sans-serif, system-ui` and `Georgia, serif`.

**Scale** (fluid with `clamp`)
| Step | Size | Line height | Tracking | Weight |
|---|---|---|---|---|
| display-xl | clamp(3.25rem, 10vw, 9rem) | 0.92 | -0.035em | 600 |
| display-l | clamp(2.5rem, 6vw, 5rem) | 0.98 | -0.03em | 600 |
| h2 | clamp(1.75rem, 3.2vw, 2.75rem) | 1.1 | -0.02em | 600 |
| h3 | 1.375rem | 1.25 | -0.01em | 600 |
| body-l | 1.25rem Newsreader | 1.6 | 0 | 400 |
| body | 1.125rem Newsreader | 1.6 | 0 | 400 |
| ui | 0.9375rem Bricolage | 1.3 | 0 | 500 |
| note | 0.8125rem Bricolage | 1.4 | 0.005em | 500 |

Minimum text size 13px. Line length 64 characters or less. Labels in sentence case. Tabular figures on dimensions (`font-variant-numeric: tabular-nums`), no monospace face.

### 7.3 Spacing, layout, shape
- 4px base unit, 8px rhythm. Section padding 96px desktop, 64px mobile.
- 12-column grid, max content width 1280px, gutters 24px mobile and 48px desktop.
- **Left-aligned and asymmetric.** Text in columns 1 to 5, media in 6 to 12, notes in the right margin. No centre-aligned hero, no zigzag.
- Radius 0 on surfaces, media, buttons, inputs. Pegs are circles (10 to 14px, 56px for the enquiry peg).
- Borders: 1px `slate` at 30% opacity. No drop shadows except one soft elevation on the enquiry sheet.

### 7.4 Components
- **Button:** 48px high, basalt fill, chalk text, 10px peg circle at the left in the vertical's marker colour. Secondary: 1px border, transparent.
- **Peg:** the dot marker. Also used as nav active indicator and map hotspot.
- **Caption:** note-size slate text under media with real information (project name, area, car model).
- **Dimension line:** thin line with end ticks and a label, used in the hero and on project cards.
- **Title block:** footer built as an architectural-drawing title block with bordered cells.
- **Enquiry peg:** fixed bottom-right circle opening a sheet with three actions.

### 7.5 Motion
- Tokens: `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` (already used in App.tsx page transitions `[repo]`), durations 160ms, 280ms, 600ms.
- Allowed non-user-triggered motion: the hero extrusion (scroll-linked), the chapter colour change, nothing else on the home page.
- Interaction motion welcome: button press, sheet open, filter changes.
- Remove the generic fade-and-slide on every section and hover lifts on every card.
- `prefers-reduced-motion` and `Save-Data`: show the finished final frame, no autoplay video.

### 7.6 Theming mechanism
Replace body classes `theme-re` and `theme-auto` with a data attribute on `<html>`: `data-vertical="estate" | "motors" | "group"`. CSS sets `--marker` to `survey`, `grid-red` or neutral. Components use `var(--marker)` so one component serves both verticals.

### 7.7 Imagery
- Real project and vehicle photography only. No stock.
- One consistent treatment: natural light, muted grade, no HDR. A shared CSS grade (`saturate(0.92) contrast(1.02)`) applied uniformly.
- Ratios 4:5 and 16:9 only. No rounded corners.
- Asset audit first: choose at most 12 images for the home page and reject low-resolution ones. The repo has 347 media files `[repo]`, so curation matters more than creation.
- Serve AVIF or WebP with `srcset` through the existing `OptimizedImage` component. Video loads after LCP, `preload="none"`, poster first, 720p, 3MB or less per loop `[est]`.

### 7.8 Copy voice
Plain verbs, sentence case, active voice. A button says what happens: "Explore developments", "Browse the showroom", "Message us on WhatsApp". Estimates and claims from the old copy (such as 3x to 5x ROI) stay out of the UI until Nathan confirms they are true and defensible.

### 7.9 Accessibility
Contrast 4.5:1 for text. Visible 2px focus ring with 2px offset. 44px touch targets. Semantic landmarks and heading order. Decorative SVG hidden from assistive tech, with one text equivalent for the hero diagram. The pinned section never traps scroll. All motion respects reduced-motion.

---

## 8. Information architecture

Keep all existing routes in App.tsx `[repo]`, and add `/initiatives` plus `/initiatives/masembe-foundation`. Preserve `/admin` separately from public navigation.

**Headers:** the group homepage and group-level pages use Masembe Group navigation. `/property/*`, `/cars/*` and `/initiatives/*` each use their own responsive division navigation, identity marker and enquiry route, plus a visible link back to the Masembe Group homepage. Admin is not part of public navigation.

**Footers:** group pages use the group title block. Each division uses its own footer navigation and a clear link back to Masembe Group.

---

## 9. Page requirements

| Page | Requirement |
|---|---|
| **Home** | See `naseeb-homepage.md` |
| **Property landing** | Chalk base, yellow pegs. Hero uses a real project photo or video (no gradient). Three "field notes" as in the home Estate chapter. Project cards show dimensions as captions |
| **Property list pages** (projects, ongoing, luxury, commercial, future) | Shared card with photo, name, area, status, and one real metric. Airbnb-lite filters (chips for status and type, live result count) if the data supports it |
| **Property detail** | Large photo, plain specification table, floor and unit info, WhatsApp enquiry for that project |
| **Cars landing** | Basalt hero with the starting-grid layout, red pegs |
| **Inventory** | Chalk base, red pegs. Filters for make, price in UGX, year, with live result count. Grid of uniform 4:5 photos with caption lines |
| **Car detail** | Gallery, spec lines from the existing spec JSON files, "Ask about this car" via WhatsApp |
| **About** | Long-form Aesop-style reading page. Est. 2024 story, three areas of activity, plain copy |
| **Contact** | WhatsApp first, call, then form. Map only if location matters |
| **404** | Plain direction: what happened and where to go |

---

## 10. Technical requirements

- **Stack (unchanged):** Vite, React 19, TypeScript, Tailwind v4 (`@tailwindcss/vite`), react-router-dom 7, `motion/react`, Firebase `[repo]`.
- **Scroll:** drop Lenis from the home page. Use native scroll and `position: sticky`. Decide per page whether Lenis remains elsewhere. Remove GSAP only if nothing else uses it.
- **Fonts:** self-hosted variable fonts, `font-display: swap`, subset to Latin.
- **Hero:** SVG plus `motion` MotionValues, transform and opacity only. No three.js.
- **Images and video:** lazy by default, `loading="lazy"`, explicit dimensions to prevent layout shift, video only on user intent or when in view after LCP.
- **SEO:** unique titles, descriptions and canonical URLs for every public route. Use static route-specific HTML entry points at build time so crawlers receive division metadata before client-side hydration. Fix the conflicting OG titles in `index.html` and `SEO.tsx`.
- **Tracking:** use the existing `useTracking` hook, inspect its API first, add the events listed in section 3.
- **Do not touch:** `firebase.ts`, `firestore.rules`, `AdminPage.tsx`, hook signatures, Firestore content contracts (keep fallback strings when documents are missing).
- **Audit and decide:** `IdentitySwitcher`, `WatermarkLayer`, `FloatingControls`, `LoadingScreen`. Keep, restyle or remove each deliberately and report why.

---

## 11. Phases

| Phase | Scope | Size | Acceptance |
|---|---|---|---|
| 0 | Delete `HeroSection.tsx` after grep confirms zero imports. Capture Lighthouse baseline for `/` | S | Baseline numbers saved |
| 1 | Tokens in `index.css` `@theme`, self-hosted fonts, local grain removed or inlined, `data-vertical` mechanism | M | No hardcoded hex in new code. Old fonts removed. Build passes |
| 2 | Primitives: Button, Peg, Container, Caption, DimensionLine. Unified header. Title-block footer. Enquiry peg | M | Used on every route. Keyboard and focus verified |
| 3 | Home page per `naseeb-homepage.md` | L | Home acceptance criteria met |
| 4 | Property landing and list/detail pages | M | Same tokens, no gold left |
| 5 | Cars landing, inventory, detail | M | Same tokens, filters with live count |
| 6 | About and Contact | S | Long-form layout, WhatsApp-first contact |
| 7 | QA: 390, 768, 1440 widths, throttled Lighthouse, contrast, reduced motion, real phone | S | Section 3 targets met or gaps documented |

Ship each phase on its own branch and Vercel preview.

---

## 12. Risks and open questions

| Risk or question | Mitigation or owner |
|---|---|
| Pinned SVG animation janks on low-end phones | Transform and opacity only, about 6 animated groups, static fallback, test on a real mid-range Android |
| Removing Lenis changes feel on other pages | Remove on home first, review others separately |
| Inconsistent photography weakens the Aesop-style calm | Asset audit before Phase 3. Nathan approves the 12-image shortlist |
| Plot dimensions and measurement units are not verified | Do not publish any dimensions until the company confirms both the size and unit |
| Claims in old copy (3x to 5x ROI, "premier") | **Nathan to confirm** before they appear anywhere |
| `LOGO.jpg` is a JPEG with a background | Create a text wordmark in Bricolage now, request a vector logo later |
| Bricolage or Newsreader package names or axes differ from expectation | Agent verifies on npm before installing |
| Apple traits are unverified | Inspect apple.com in a browser before finalising motion values |

---

## 13. Master build prompt (for Gemini CLI or Claude Code)

Paste the block below as the first prompt. It covers Phases 0 to 2 and the rules for 4 to 6. Use `naseeb-homepage.md` for Phase 3.

````markdown
# Task
You are redesigning the front end of a Vite + React 19 + TypeScript + Tailwind v4 site for Masembe Group of Companies (Masembe Real Estate and Grid Motors) in Kampala, Uganda. Work phase by phase. Do Phase 0, 1 and 2 now, then stop and report.

# Read first (do not skip)
- src/App.tsx, src/index.css, src/pages/ZeroPage.tsx (all 579 lines), src/components/GlobalHeader.tsx, Footer.tsx, FloatingControls.tsx, IdentitySwitcher.tsx, WatermarkLayer.tsx, LoadingScreen.tsx, OptimizedImage.tsx, SEO.tsx, src/hooks/useTracking.ts, src/lib/cdnVideo.ts, src/data/*.ts
- index.html and vercel.json
- List public/assets and note which folders hold usable photography. Do not copy any assets.

# Design direction: "The Survey"
Both businesses are about the grid: Real Estate starts on a survey plot, Grid Motors is named after the starting grid. The site is drawn like a surveyor marks land.
- Estate marker colour: survey yellow. Motors marker colour: grid red. Shared neutrals.
- Benchmarks (principles only, no copying brand assets): Apple for scale and one pinned scroll moment; Aesop for restraint, long-form copy, quiet square controls and charcoal-not-black text.
- Loud once (home hero), quiet everywhere else.

# Tokens (define once in src/index.css @theme; use only these)
Colours: chalk #ECEEE8 (base), basalt #1C201D (text, dark chapter), slate #5A6159 (secondary text), survey #F2BE1A (Estate marker, fill only, never text), grid-red #C8281E (Motors marker; text only on chalk; on basalt fill or line only), murram #9B4F2C (illustration ground only).
Fonts: display and UI = Bricolage Grotesque (variable); body = Newsreader (variable). Install @fontsource-variable/bricolage-grotesque and @fontsource-variable/newsreader after verifying the exact package names and which CSS files expose the width and optical-size axes. Self-host. Remove the Google Fonts @import. Remove Instrument Serif, Montserrat, Cormorant, Playfair and Space Mono only after grepping that nothing uses them.
Type scale: display-xl clamp(3.25rem,10vw,9rem)/0.92/-0.035em/600; display-l clamp(2.5rem,6vw,5rem)/0.98/-0.03em/600; h2 clamp(1.75rem,3.2vw,2.75rem)/1.1/-0.02em/600; h3 1.375rem; body-l 1.25rem Newsreader/1.6; body 1.125rem Newsreader/1.6; ui 0.9375rem; note 0.8125rem. Minimum 13px. Line length 64ch max. Sentence case labels.
Space: 4px base, 8px rhythm; 12-col grid; max width 1280px; gutters 24px mobile / 48px desktop.
Shape: radius 0 on surfaces, media, buttons, inputs. Circles only for pegs. 1px borders in slate at 30%. No decorative shadows or gradients.
Motion: --ease-out cubic-bezier(0.22,1,0.36,1); durations 160ms, 280ms, 600ms. All motion off under prefers-reduced-motion and Save-Data.

# Phase 0
1. grep to confirm src/components/HeroSection.tsx is imported nowhere, then delete it.
2. Report the baseline: output of `npm run build` (bundle sizes) and the home route's heaviest imports.

# Phase 1: tokens and plumbing
1. Rewrite the @theme block in src/index.css with the tokens above. Keep old token names only if still referenced, and list them.
2. Replace body classes theme-re / theme-auto / "bg-black text-white" logic in App.tsx with a data attribute on document.documentElement: data-vertical="estate" for /property*, "motors" for /cars*, "group" otherwise. In CSS, set --marker accordingly (survey / grid-red / basalt).
3. Remove the hotlinked grain overlay (grainy-gradients.vercel.app). If grain is wanted, inline a tiny SVG data URI at 3% opacity.
4. Fix SEO: one title "Masembe Group | Real Estate and Grid Motors in Kampala", consistent OG and Twitter titles in index.html and SEO.tsx.
5. Do not edit firebase.ts, firestore.rules, AdminPage.tsx, or any hook's public API.

# Phase 2: primitives, header, footer
Create src/components/ui/: Button (48px, basalt fill, chalk text, 10px peg dot in var(--marker), square; secondary variant 1px border), Peg, Container, Caption, DimensionLine (line with end ticks and a label).
Replace GlobalHeader internals with one SiteHeader used on every route (including home): wordmark "Masembe" in Bricolage 600 on the left (use text, not LOGO.jpg), links Real estate, Motors, About, Contact, and an Enquire button on the right; a peg under the active vertical; transparent at top, chalk with a 1px bottom line after scroll; mobile menu with 44px targets.
Build TitleBlockFooter: an architectural-drawing title block, a bordered grid of cells (1px slate/30%) with real information: Project (Masembe Group of Companies), Established (2024), Location (Kampala, Uganda), Divisions (Masembe Real Estate, Grid Motors), Contact (use the real details from the existing Footer.tsx; never invent phone numbers or emails), and links. Collapses to a single column on mobile.
Build EnquiryPeg: a fixed bottom-right 56px circle (basalt with a peg dot) that opens a sheet with three actions in this order: "Message us on WhatsApp" (reuse WhatsAppCTA logic), "Call the sales desk", "Send an enquiry" (reuse submitInquiry from src/hooks/useRealtimeDB). Track whatsapp_click, call_click, enquiry_submit via useTracking.
Audit IdentitySwitcher, WatermarkLayer, FloatingControls and LoadingScreen: keep, restyle or remove each, and say why.

# Rules for later phases (do not start them yet)
Property pages use chalk with yellow pegs. Cars landing and showroom use basalt chapters with red pegs; inventory uses chalk with red pegs. No gold #d4af37, no blue #2563eb, no rounded-full buttons, no uppercase tracked labels, no numbered markers except real sequences, no accenting single words in headlines.

# Avoid (generic defaults)
Cream plus terracotta, near-black plus acid accent, SaaS card kits with identical rounded cards and soft shadows, gradient washes, middle-dot meta strings, "→" on every link, fade-and-slide on every section, hover lifts on every card.

# Do not copy
No logos, text, imagery or assets from apple.com or aesop.com. Match principles only.

# Accessibility and performance
Contrast 4.5:1 for text, visible 2px focus rings with 2px offset, 44px touch targets, semantic landmarks and heading order, reduced motion respected. No new heavy dependencies. Report bundle size changes.

# Acceptance criteria
- [ ] Every colour, size and space in new code comes from tokens (no hard-coded hex)
- [ ] One header and one footer on every route
- [ ] `npm run build` and `npm run lint` pass
- [ ] Works at 390px with no horizontal scroll
- [ ] All interactive elements have hover, focus and disabled states
- [ ] Nothing in the Do-not-touch list changed

# Output
When done, report: files created, changed and deleted; what you kept or removed from the audit and why; bundle size before and after; anything you could not verify (for example behaviour on a real phone).
````

---

## 14. Verified and not verified

| Verified this session | Not verified |
|---|---|
| Live masembe.vercel.app content, fonts, h1/h2/body sizes (Firecrawl) `[live]` | Apple's real values (the scrape result was unreadable) |
| Aesop's font, colours, text sizes, control radii (indicative, confidence about 0.66) `[live]` | Hover, focus and motion behaviour of either benchmark |
| Repo structure, App.tsx routing, HeroSection.tsx, index.css, ZeroPage.tsx structure and hero section, landing page structure `[repo]` | ZeroPage.tsx lines 60 to 235, all other pages, `useTracking` API, the contents of `public/assets` photography |
| Contrast figures are calculated by hand | Bricolage and Newsreader package names and axis files |
| | Real-device performance on a mid-range Android |