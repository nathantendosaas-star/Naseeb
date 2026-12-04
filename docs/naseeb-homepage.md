# Naseeb Home Page: Build Prompt

Paste this whole file into Gemini CLI or Claude Code, run from the repo root. It stands alone. If `naseeb-redesign-prd.md` Phases 1 and 2 are already done, reuse those tokens and primitives; otherwise follow the token section below.

---

# Role and task

You are a senior front-end designer-engineer. Rebuild the **home page** of the Masembe Group of Companies site (Vite + React 19 + TypeScript + Tailwind v4 + `motion/react` + Firebase) so that it is one coherent, distinctive design and not the current mix of a dark blue SaaS-template hero and a bone-and-gold editorial body.

Masembe Group is the parent identity connecting three areas: **Masembe Real Estate** (property development), **GRID MOTORS** (vehicle sourcing, importing and delivery) and **Masembe Foundation** (charitable and community-oriented initiatives). The group homepage introduces all three; each area has its own connected customer experience. The audience is investors, buyers and importers in and around Kampala, mostly on mid-range Android phones over metered data. Pricing is in UGX, WhatsApp is the main channel and many sales happen in person.

# Read first (do not skip)

1. `src/pages/ZeroPage.tsx` (all of it, including the data fetching and scroll maths), `src/App.tsx`, `src/index.css`
2. `src/components/GlobalHeader.tsx`, `Footer.tsx`, `FloatingControls.tsx`, `IdentitySwitcher.tsx`, `WatermarkLayer.tsx`, `LoadingScreen.tsx`, `OptimizedImage.tsx`, `SEO.tsx`
3. `src/hooks/useTracking.ts`, `src/hooks/useRealtimeDB` (for `submitInquiry`), `src/lib/cdnVideo.ts`
4. `src/data/properties.ts`, `src/data/cars.ts` and any `spec_*.json` files for cars
5. List `public/assets`. The live site references `/assets/new_re/`. Identify usable photography. **Do not copy or move assets.** Shortlist at most 12 images and 2 short videos for the home page and report the paths before using them.

Keep all Firestore-driven content working with its existing fallback strings. Keep all existing routes and the `SEO` component. Add `/initiatives` and `/initiatives/masembe-foundation`. Real Estate, GRID MOTORS and Foundation each use their own division header and route-specific SEO identity, with a visible link back to Masembe Group.

# Do not touch

`firebase.ts`, `firestore.rules`, `AdminPage.tsx`, public hook signatures, other routes' pages, `vercel.json`.

# Current problems to remove

- The hero is dark `#070709` with blue `#2563eb` glows, pill buttons and a pill "New / The Collective Intelligence" badge. Its copy ("We turn ideas into unforgettable visuals that captivate and convert") is generic agency text.
- The rest of home is bone `#F7F7F5` with gold `#d4af37` italic-serif eyebrows and tiny uppercase tracked labels.
- The page is a single `min-h-[800vh]` scroll container with Lenis and scroll-swapped text.
- It has its own floating header, separate from `GlobalHeader`.
- `src/components/HeroSection.tsx` is unused and duplicates the hero. Delete it after grep confirms zero imports.

# Design concept: "The Survey"

The shared visual idea is land and the grid. Real Estate uses survey marks and architectural precision; GRID MOTORS uses the starting-grid reference. Do not publish plot dimensions until the company confirms both the measurement unit and the actual plot size. The page is drawn the way a surveyor marks land: corner pegs, dimension lines, a measured plot, painted slot boxes.

- Estate marker: **survey yellow**. Motors marker: **grid red**. Shared neutrals.
- **Loud once, quiet everywhere.** The one big moment is the hero's pinned extrusion. A quieter second moment is the title-block footer. Everything else is calm and text-led.
- Benchmarks (principles only, never copy assets or wording): **Apple** for scale and one pinned scroll moment; **Aesop** for restraint, long-form copy, quiet square controls and charcoal-not-black text.

# Tokens (define in `src/index.css` `@theme` if not already present; use only these)

| Token | Value | Use |
|---|---|---|
| chalk | `#ECEEE8` | Base surface |
| basalt | `#1C201D` | Text on chalk, dark chapter surface |
| slate | `#5A6159` | Secondary text |
| survey | `#F2BE1A` | Estate marker. Fill only, never text |
| grid-red | `#C8281E` | Motors marker. Text only on chalk. On basalt, fill or line only |
| murram | `#9B4F2C` | Illustration ground only |
| face-top | `#F7F8F4` | Building top face (illustration) |
| face-left | `#D9DCD3` | Building left face (illustration) |
| face-right | `#C6CABF` | Building right face (illustration) |

**Fonts:** display and UI = **Bricolage Grotesque** (variable), body = **Newsreader** (variable). Install `@fontsource-variable/bricolage-grotesque` and `@fontsource-variable/newsreader` after verifying the package names and which CSS files expose the width and optical-size axes (fall back to weight only). Self-host, remove the Google `@import`, and remove Instrument Serif, Montserrat, Cormorant, Playfair and Space Mono only after grepping that nothing else uses them.

**Type scale:**

| Step | Size | Line height | Tracking | Weight |
|---|---|---|---|---|
| display-xl | `clamp(3.25rem, 10vw, 9rem)` | 0.92 | -0.035em | 600 |
| display-l | `clamp(2.5rem, 6vw, 5rem)` | 0.98 | -0.03em | 600 |
| h2 | `clamp(1.75rem, 3.2vw, 2.75rem)` | 1.1 | -0.02em | 600 |
| h3 | 1.375rem | 1.25 | -0.01em | 600 |
| body-l | 1.25rem Newsreader | 1.6 | 0 | 400 |
| body | 1.125rem Newsreader | 1.6 | 0 | 400 |
| note | 0.8125rem Bricolage | 1.4 | 0.005em | 500 |

Minimum text size 13px. Line length 64 characters or less. Sentence case labels. Tabular figures for dimensions (`font-variant-numeric: tabular-nums`). No monospace face.

**Layout:** 4px base, 8px rhythm, 12-column grid, max width 1280px, gutters 24px mobile and 48px desktop. **Left-aligned and asymmetric**: text in columns 1 to 5, media in 6 to 12, notes in the right margin. Section padding 96px desktop, 64px mobile.

**Shape:** "Land is square, pegs are round." Radius 0 on media, panels, buttons and inputs. Circles only for pegs (10 to 14px, and the 56px enquiry peg). Borders 1px slate at 30% opacity. No gradients, glows or decorative shadows.

**Motion:** `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)`; durations 160ms, 280ms, 600ms.

# Page structure

```
Header (unified SiteHeader)
1. Hero: "The Plot" (pinned extrusion, about 220svh)
2. Estate chapter (chalk): long-form field notes
3. Motors chapter (basalt): starting grid + route
4. Closing statement (basalt)
5. Title-block footer
Fixed: enquiry peg
```

All of it is normal-flow vertical scroll with CSS `position: sticky` for the hero only. **Remove Lenis from this page.** Remove the 800vh container and all scroll-swapped text.

## Header

One `SiteHeader` for all routes (if it does not exist, create it and use it on home; do not leave the old floating pill header). Wordmark "Masembe" in Bricolage 600 (text, not `LOGO.jpg`). Links: Real estate, Motors, About, Contact. Button: "Enquire". A peg beneath the active vertical in its marker colour. Transparent over the hero; chalk with a 1px bottom line after scrolling. Mobile menu with 44px touch targets.

## 1. Hero: "The Plot"

Concept: a survey plot is drawn, marked with pegs, then rises into a four-storey, twelve-home building as the visitor scrolls.

**Content visible immediately at load (no scroll needed, no media files):**
- H1 (display-xl, left-aligned, columns 1 to 5): **One plot. Twelve homes.**
- Sub (body-l, 36ch): "We build up, not out: four-storey commercial hubs and twelve-unit apartment blocks on small Ugandan plots."
- Two buttons: **Explore developments** (to `/property`, yellow peg) and **Browse the showroom** (to `/cars`, red peg).
- A small note in the margin: "Scroll to build the plot" with a peg, hidden once progress passes 5%.

**Visual (columns 6 to 12):** inline SVG, isometric, no raster images, no video, no three.js. This is the LCP element and must render server-side-safe in its *finished* state if JS fails.

Desktop wireframe (1440px):

```
┌──────────────────────────────────────────────────────────────────┐
│ Masembe        Real estate  Motors  About  Contact      [Enquire] │
│                                                                  │
│  One plot.                              ●        ╱╲              │
│  Twelve homes.                       ●  ╲      ╱▒▒╲  ← 4 floors │
│                                         ╲   ╱▒▒▒▒╲   3 windows  │
│  We build up, not out: four-            ╱ ╲╱▒▒▒▒▒▒╲  per floor   │
│  storey commercial hubs and             ╲    ╲▒▒▒╱               │
│  twelve-unit apartment blocks            ●    ╲╱  ●   100 ft     │
│  on small Ugandan plots.                       ╲╱                │
│                                                                  │
│  [● Explore developments] [● Browse the showroom]  7 of 12 homes │
└──────────────────────────────────────────────────────────────────┘
```

Mobile (390px): headline and sub at top, SVG below at `min-height: 52svh`, buttons pinned within the thumb zone at the bottom of the sticky frame.

**Geometry (put in `src/components/home/plotGeometry.ts`, typed, data-driven):**

```ts
export const PLOT = 100;            // plot is PLOT x PLOT units
export const PLOT_UNIT = "ft";      // TODO(Nathan): confirm ft or m
export const SETBACK = 8;           // building inset from plot edge
export const FLOORS = 4;
export const FLOOR_H = 12;          // z units per floor
export const UNITS_PER_FLOOR = 3;   // 4 x 3 = 12 homes

const C = Math.cos(Math.PI / 6);
const S = Math.sin(Math.PI / 6);
export const iso = (x: number, y: number, z = 0, k = 3.2): [number, number] =>
  [(x - y) * C * k, (x + y) * S * k - z * k];
```

Use a `viewBox` of about `0 0 1000 720` and centre the plot with a translate. Draw:
- Ground diamond from corners (0,0), (100,0), (100,100), (0,100), filled `murram`, with a faint 10-unit grid in slate at 15%.
- Four **pegs** at the corners (circles, `survey` fill, 1px basalt outline) that drop in.
- Two **dimension lines** along the front edges with end ticks and a label "100 ft" (use `PLOT` and `PLOT_UNIT`).
- A soft ground shadow polygon in basalt at 12% opacity.
- The building footprint inset by `SETBACK`, extruded floor by floor. Each floor has a top face (`face-top`), left face (`face-left`) and right face (`face-right`), each with a 1px basalt edge at 80%.
- On the **right face**, 3 windows per floor (12 total), unlit in `face-left`, lighting to `survey` in sequence. The left face carries a stair core and balcony lines as decoration only.

**Scroll timeline** (progress `p` from 0 to 1 across the sticky container, use `useScroll` and `useTransform` from `motion/react`, bind to SVG attributes, transform and opacity only):

| p | What happens |
|---|---|
| 0.00 to 0.15 | Plot outline draws (`stroke-dashoffset`), ground fills, four pegs drop in staggered |
| 0.15 to 0.30 | Dimension lines and "100 ft" labels fade in |
| 0.30 to 0.70 | Floors rise one after another (0.10 of progress each) |
| 0.70 to 0.90 | The 12 windows light up in sequence, counter "n of 12 homes" updates |
| 0.90 to 1.00 | Hold the finished frame |

**Fallbacks:**
- `prefers-reduced-motion` or `Save-Data`: render `p = 1` statically and use a normal-height hero (no pinning).
- JS disabled: the SVG's default markup is the finished state.
- Accessibility: the SVG has `role="img"` and an `aria-label` "Diagram of a 100 by 100 plot rising into a four-storey building with twelve homes". Visual-only parts and the animated counter are `aria-hidden`. Include one visually hidden sentence with the final claim.

**Performance:** at most about six animated groups, no filters or blur, no `will-change` beyond the groups that actually animate. Hero loads zero media bytes.

## 2. Estate chapter (chalk base)

Aesop-style long-form reading. Normal flow, no pinning, no horizontal scroll, no zigzag.

Layout: left column (cols 1 to 5) sticky heading, right (cols 6 to 12) three field notes stacked.

```
┌───────────────────────────────────────────────────────────────┐
│ Built up, not out        │  [ photo 16:9 ]                    │
│ (h2, sticky)             │  Caption: project, area             │
│                          │                                    │
│ Real estate for a city   │  Smart density                     │
│ that is growing upward.  │  Body paragraph (Newsreader).       │
│ (body, slate)            │                                    │
│                          │  [ photo 4:5 ]  Caption             │
│ [● Explore developments] │  Eco-density                       │
│                          │  Body paragraph.                    │
│                          │                                    │
│                          │  [ photo 16:9 ]  Caption            │
│                          │  The strategy                       │
│                          │  Body paragraph.                    │
└───────────────────────────────────────────────────────────────┘
```

Three field notes (no numbers, they are not a sequence). Draft copy:

- **Smart density.** "A 100 × 100 plot can carry a four-storey commercial hub or a twelve-unit apartment block. The same land houses more people."
- **Eco-density.** "LED lighting and generous glass keep tall buildings bright and breathable, so density never means cramped."
- **The strategy.** "Uganda's land is fixed, but its economy is growing. We turn underused plots into commercial and hospitality hubs."

Each note has a photo from real Masembe projects (use the shortlist), a caption in `note` style with real info (project name, area, status), and a hairline 1px top border. Captions are the "marginalia": structural, factual, never decorative.

**Do not publish** any ROI figure (the old copy claims "3x to 5x ROI") unless Nathan confirms it. If it is confirmed later, show it as a footnoted line under "The strategy".

## 3. Motors chapter (basalt base)

At the chapter boundary the page changes from chalk to basalt. Implement with an `IntersectionObserver` that flips `data-theme` on the chapter wrapper, with a 400ms CSS transition on `background-color` and `color` (instant under reduced motion). Marker colour switches to grid-red. This light-to-dark change is the Apple-style chapter beat.

**Heading (display-l, left-aligned):** "Sourced anywhere. Delivered to your door."
**Body (body-l):** "Limited-run exotics and classic icons from a network that spans continents, handled from first enquiry to delivery."

**Starting grid** (the creative layout): four featured cars in two staggered lanes, like cars on a grid.

```
┌─────────────────────────────────────────────────────────┐
│  ┌──────────────┐                                        │
│  │  car photo   │ ●                                      │
│  └──────────────┘ Name, one real spec line                │
│                       ┌──────────────┐                   │
│                     ● │  car photo   │                   │
│                       └──────────────┘                   │
│                       Name, one real spec line            │
│  ┌──────────────┐                                        │
│  │  car photo   │ ●                                      │
│  └──────────────┘ Name, one real spec line                │
│                       ┌──────────────┐                   │
│                     ● │  car photo   │                   │
│                       └──────────────┘                   │
└─────────────────────────────────────────────────────────┘
```

- Left lane at offset 0, right lane offset down about 96px, alternating. Each photo sits inside a painted slot rectangle: a 1px chalk-at-40% outline slightly larger than the photo, with a red peg at the front-left corner.
- Pick four cars from `src/data/cars.ts` with the best photography. Show the real name and one real spec line taken from the spec JSON. Never invent specs or prices. If prices are shown, use UGX and only if present in data.
- Mobile: single column, alternate a 24px left indent. Photos 4:5.
- Cars link to their detail pages. Link text is the car name.
- Imagery: one consistent grade (`saturate(0.92) contrast(1.02)`), 4:5 ratio, no rounded corners.
- Optional single video loop: only if a short (3MB or less, 720p) loop exists. `preload="none"`, poster first, plays only when in view and not under reduced motion or Save-Data.

**Route (a real sequence, so numbering is allowed here):** Source, Configure, Deliver.

| Step | Heading | Body |
|---|---|---|
| 1 | Source | "Tell us the car. We find it through our global network." |
| 2 | Configure | "Specification, finish and options set to your brief." |
| 3 | Deliver | "Door-to-door delivery, with the complexity of ownership handled." |

Show as three columns on desktop, stacked on mobile, joined by a thin red line. One small red peg moves along the line with scroll progress (the only continuous motion in this chapter).

**CTA:** "Browse the showroom" (to `/cars`, red peg).

## 4. Closing statement (basalt)

One type moment. Display-l, left-aligned, columns 1 to 8:

**Innovating urban density. Sustainable growth.**

Below it, two buttons: **Message us on WhatsApp** (primary) and **Send an enquiry**. No other content.

## 5. Title-block footer

Build the footer as an architectural drawing title block: a bordered grid of cells (1px slate at 30% on chalk, or chalk at 30% on basalt) with real information.

```
┌──────────────────────┬──────────────────────┬──────────────────┐
│ Project              │ Divisions            │ Contact          │
│ Masembe Group of     │ Masembe Real Estate  │ WhatsApp         │
│ Companies            │ Grid Motors          │ Phone            │
├──────────────────────┼──────────────────────┤ Email            │
│ Established          │ Location             │                  │
│ 2024                 │ Kampala, Uganda      │                  │
├──────────────────────┴──────────────────────┴──────────────────┤
│ Links: Real estate · Motors · About · Contact                   │
└─────────────────────────────────────────────────────────────────┘
```

Take contact details from the existing `Footer.tsx`. **Never invent phone numbers, emails or addresses.** Cell labels in `note` style, values in `body`. Single column on mobile. (Use separate cells, not middle-dot-joined strings.)

## Enquiry peg (fixed, all breakpoints)

A 56px basalt circle at bottom-right with a marker-coloured dot, 16px from the edges (respect safe-area insets). Opens a sheet (the only soft shadow on the page) with three actions in this order:

1. **Message us on WhatsApp** (primary, reuse the existing WhatsApp link logic)
2. **Call the sales desk**
3. **Send an enquiry** (reuse `submitInquiry`; keep the existing form fields and validation)

Replace the old Inquire popup. Focus is trapped in the open sheet and Escape closes it. Track `whatsapp_click`, `call_click`, `enquiry_submit` through `useTracking` (inspect its API first), and `door_estate_click` and `door_motors_click` for the two hero buttons.

# Components and files

Create or update these (adapt names to the repo's conventions):

- `src/pages/ZeroPage.tsx`: thin composition of the sections, keep its data hooks and fallbacks
- `src/components/home/HomeHero.tsx`, `PlotExtrusion.tsx`, `plotGeometry.ts`
- `src/components/home/EstateChapter.tsx`, `FieldNote.tsx`
- `src/components/home/MotorsChapter.tsx`, `StartingGrid.tsx`, `RouteSteps.tsx`
- `src/components/home/ClosingStatement.tsx`
- `src/components/ui/Button.tsx`, `Peg.tsx`, `Container.tsx`, `Caption.tsx`, `DimensionLine.tsx` (reuse if they exist)
- `src/components/layout/SiteHeader.tsx`, `TitleBlockFooter.tsx`, `EnquirySheet.tsx`
- Delete `src/components/HeroSection.tsx`

Components use `var(--marker)` for the peg colour so one component serves both verticals. Set `data-vertical="estate" | "motors" | "group"` on `<html>` (home is `group`, and the Motors chapter wrapper overrides `--marker` locally).

# Avoid (generic defaults)

Cream plus terracotta, near-black plus acid accent, identical rounded SaaS cards with soft grey shadows, gradient washes, glows, tracked all-caps eyebrows, `01 / 02 / 03` on non-sequences, accenting a single word in a headline, middle-dot meta strings, `→` on links, fade-and-slide on every section, hover lifts on every card, pill buttons, gold `#d4af37`, blue `#2563eb`.

# Do not copy

No logos, text, imagery or assets from apple.com or aesop.com. Match principles only.

# States and edge cases

- **Loading:** the hero renders immediately (text plus SVG finished state). Photos load lazily with explicit width and height. Reuse `LoadingScreen` only if you can justify it. A blocking loader hurts LCP.
- **Empty or failed data:** if Firestore content or car data is missing, render the fallback copy and skip the Starting Grid cars with a plain "Showroom updates are on the way. Message us for what is available." line.
- **Slow or saver connection:** no video, posters only, hero unchanged.
- **Reduced motion:** static final frames everywhere.
- **Small screens:** test at 360, 390 and 768px. No horizontal scroll.
- **Large screens:** content stays within 1280px, hero SVG scales with its `viewBox`.

# Accessibility and performance requirements

- Contrast 4.5:1 for all text. Never put survey yellow behind or as text colour on chalk. Basalt text on yellow is fine.
- Visible 2px focus ring with 2px offset (basalt on chalk, chalk on basalt). 44px touch targets.
- One H1. Headings in order. Landmarks: header, main, footer.
- Links name their destination. Buttons say what happens.
- Targets: LCP 2.5s or less on throttled 4G, CLS 0.1 or less, INP 200ms or less, Lighthouse mobile performance 85 or more, home initial JS no larger than before (report numbers). The hero loads zero image or video bytes.

# Process

1. **Plan first, then build.** Before writing code, post a short plan: the shortlisted images and videos (with paths and why), the file list, and any decision you are making that this prompt does not cover.
2. **Review the plan against the generic defaults** in the Avoid list. If any part looks like what you would produce for any luxury real estate or car site, revise it and say what you changed.
3. Build in this order: tokens and fonts, primitives, header and footer and enquiry peg, hero, Estate chapter, Motors chapter, closing statement.
4. Run `npm run build` and `npm run lint` after each stage.
5. **Critique your own work:** if you can run the dev server and take screenshots at 390 and 1440px, do so and fix what you find. Remove one decorative element before finishing.

# Acceptance criteria

- [ ] Hero headline, sub and both buttons are visible at load with zero media requests
- [ ] The extrusion plays smoothly on scroll and finishes with all 12 windows lit
- [ ] Reduced-motion and Save-Data show the finished state with no pinning
- [ ] Estate chapter has three unnumbered field notes with real photos and factual captions
- [ ] Motors chapter changes to basalt and shows four real cars in the staggered starting grid with real specs only
- [ ] Source, Configure, Deliver route is the only numbered content
- [ ] One header and the title-block footer appear on the home page, using real contact details
- [ ] Enquiry sheet works with WhatsApp, call and form, with focus trap and Escape
- [ ] No gold, blue, pills, tracked all-caps labels or hard-coded hex in new code
- [ ] No Lenis on the home page, no 800vh container
- [ ] Build and lint pass, tracking events fire
- [ ] Nothing in the Do-not-touch list changed

# Output

When finished, report: files created, changed and deleted; the final image and video shortlist; what you kept or removed from the audit (`IdentitySwitcher`, `WatermarkLayer`, `FloatingControls`, `LoadingScreen`) and why; bundle size and Lighthouse before and after; open questions for Nathan (confirm plot unit ft or m, confirm any ROI claim, supply a vector logo); and anything you could not verify, such as behaviour on a real phone.