# Masembe redesign quality plan

Status: active working brief, established 14 December 2026.

This document carries the redesign direction forward from the merged Masembe Group architecture and the review of the supplied design references and video. It is the project-level source of truth for the next redesign phases. Each implementation PR must be based on the latest merged `main`, remain reviewable, and preserve existing business functionality.

## 1. Product ambition

Bring https://masembe.vercel.app/ to the standard of a distinctive, high-end group website: confident, editorial, visually memorable and useful to a real buyer. It must not look like a generic AI-generated agency template or a collection of unrelated landing pages.

Masembe Group is the parent identity, with three distinct experiences:
- Masembe Real Estate — property development, projects and enquiries.
- GRID MOTORS — vehicle showroom, inventory, sourcing and enquiries.
- Masembe Foundation — a human-centred initiative experience, with claims limited to verified work.

Casanorides and BAYTI Real Estate are explicitly outside this scope.

The design should make the group feel connected without flattening the three divisions into one visual template. Premium value should come from context, atmosphere, restraint, precise storytelling and genuine proof—not decoration or exaggerated claims.

## 2. Reference direction

Use the supplied references as sources of design principles, never as templates to copy:
- Lusion: purposeful motion, spatial storytelling and immersive moments. Use selectively; do not add heavy 3D merely to appear sophisticated.
- ArtPill: strong art direction, composition, visual sequencing and editorial project storytelling.
- BASIC/DEPT: typographic confidence, content hierarchy, structured case-study presentation and a clear corporate point of view.

Combine these strengths with Masembe's own existing identity and assets. Do not copy reference layouts, copy, imagery or brand elements.

## 3. Video audit: clearly identifiable warnings

The supplied video clearly identifies these seven patterns as warning signs. Audit the site for them:
1. Arrows attached to every button or used as automatic decoration.
2. Decorative dots inserted between words or labels.
3. Repetitive eyebrow labels above headings.
4. Defaulting to cream backgrounds without a deliberate reason.
5. A single randomly italicised word in an otherwise ordinary headline.
6. Decorative sparkle icons.
7. Turning every content group into a card.

These are not absolute bans. Keep an element only when it has a clear information, navigation or brand purpose. The supplied video's remaining list items were not sufficiently legible to treat as a reliable transcript; do not attribute additional invented items to the video.

### Additional project quality checks

These are our own review criteria, not quoted video points:
- Avoid repeated section templates and identical image/text compositions.
- Avoid excessive rounded corners, shadows, floating pills and boxed content.
- Avoid generic AI-looking imagery and fabricated interface mockups.
- Avoid decorative metrics, unsupported claims and placeholder portfolio projects.
- Avoid repetitive CTAs, redundant labels and animation that adds no meaning.
- Avoid generic corporate copy; explain what the business does and what a visitor can actually evaluate or do.
- Do not let motion conceal content, delay navigation or create mobile performance problems.

## 4. Design system guardrails

The existing Masembe palette is the starting point, not a reason to use the same surface everywhere:
- Chalk: #ECEEE8
- Basalt: #1C201D
- Survey yellow: #F2BE1A
- GRID red: #C8281E
- Supporting slate: #5A6159

Retain division-specific colour meaning: yellow for Real Estate, red for GRID MOTORS, and a quieter human-centred treatment for Foundation. Use dark, light and image-led surfaces according to content and narrative. Do not turn the entire site into a cream canvas.

Typography should be expressive but disciplined. Audit the existing Manrope, DM Sans and Cormorant Garamond usage for hierarchy and consistency before changing font families. Avoid gratuitous italic emphasis and excessive eyebrow labels.

Prefer editorial grids, deliberate asymmetry, large meaningful imagery, clear whitespace and fine rules over universal cards. Use square or restrained geometry unless a component genuinely benefits from another shape. Keep the existing survey/plot marker language purposeful and sparse.

Motion should guide attention, communicate transitions or reveal meaningful content. Keep a small number of signature moments; use subtle micro-interactions elsewhere. Respect reduced-motion preferences and provide a complete static experience.

## 5. Experience architecture

### Group homepage
- Establish Masembe Group immediately and explain the relationship between its three divisions.
- Give each division a distinct visual chapter and a clear next step.
- Build one memorable signature visual or interaction around the group's survey/site-reading identity. It must have a static fallback and must not become a long scroll gimmick.
- Keep the opening composition clear, fast and visually decisive.
- End with a strong group-level close and useful contact paths.

### Masembe Real Estate
- Use architectural/editorial storytelling, not a generic property listing template.
- Make projects easy to understand through real project imagery and verified information.
- Keep project, luxury, ongoing and commercial routes coherent while preserving their distinct content.
- Retain swipe-first galleries; remove redundant previous/next arrows from shared galleries.
- Help buyers understand relevant context and ask useful questions without publishing unsupported plot dimensions, costs, returns, occupancy or environmental-performance claims.

### GRID MOTORS
- Maintain a confident automotive identity distinct from Real Estate.
- Present showroom and inventory with clear vehicle discovery and useful details.
- Explain sourcing/import steps transparently.
- Preserve actual vehicle data, availability and enquiry paths; never invent specifications, prices, condition/history, duties or delivery timelines.
- Use vehicle-specific imagery and avoid generic supercar/AI visuals.

### Masembe Foundation
- Keep the experience dignified, documentary-led and human.
- Publish only verified programmes, partners, locations, registration information and outcomes.
- Clearly identify illustrative imagery; never imply stock imagery depicts actual beneficiaries or Foundation work.

## 6. Navigation and interaction

- Keep a group-level header and division-specific headers for Real Estate, GRID MOTORS and Foundation.
- Each division must have a clear return path to Masembe Group.
- Mobile navigation must open fully, scroll when necessary, close predictably and never be clipped by transformed or blurred header ancestors.
- Maintain keyboard navigation, visible focus, accessible labels and usable touch targets.
- Galleries should prioritise swipe/pointer gestures on touch and trackpad devices, retain keyboard navigation and thumbnails, and avoid redundant arrows.
- Do not animate every element. Use transitions consistently and keep them short and purposeful.

## 7. SEO, accessibility and performance

Preserve the one-domain architecture and division-specific indexable routes. For every public route:
- Unique title, description, canonical and social metadata.
- Accurate page headings and internal links.
- Descriptive image alt text and useful image filenames where practical.
- Correct sitemap and robots directives; exclude admin routes.
- Structured data only where it accurately represents the organisation or page.
- Content must remain understandable without animation or JavaScript effects.

Accessibility:
- WCAG AA contrast as a target.
- Keyboard access for menus, galleries, dialogs and forms.
- Visible focus states and accessible names.
- Reduced-motion support.
- Touch targets around 44px or larger.
- Correct dialog focus management and escape/close behaviour.

Performance targets (to measure, not assume): LCP <= 2.5s, CLS <= 0.1, INP <= 200ms; mobile Lighthouse performance target >= 85. Optimise images, prioritise the true hero asset, lazy-load below-the-fold media, split route bundles, avoid unnecessary third-party scripts and provide static fallbacks for expensive effects.

## 8. Engineering guardrails

Preserve the current Vite, React, TypeScript, Tailwind and Firebase architecture unless a measured need justifies a change. Preserve:
- Existing routes and route-specific SEO generation.
- Property and vehicle data models, CMS/admin functionality and Firebase integrations.
- Enquiry forms, WhatsApp/call paths and analytics.
- Shared image optimisation and existing real asset libraries.
- Division headers, footers and navigation.

Do not replace functioning business logic just to achieve a visual redesign. Avoid adding paid services or heavy dependencies without a clear need.

## 9. Delivery sequence and PR batching

Work from the latest merged `main`. Combine adjacent workstreams into three substantial implementation PRs after the group homepage is stable. Each PR should still be internally structured and reviewable by concern, but the user-facing delivery is batched to reduce review/merge overhead. Do not merge without the owner's explicit approval.

1. **PR #22 — Group homepage:** redesign the opening, group narrative and division entry points; add the signature group visual and responsive treatment. Fix all build/deployment failures before considering it ready.
2. **Next batch / PR #23 — Navigation + Real Estate:** complete group/division headers, mobile menu, focus/keyboard behaviour and shared interactions; then refine the Real Estate landing experience, project storytelling, collection/detail pages, verified property content and swipe-first galleries.
3. **Next batch / PR #24 — GRID MOTORS + Foundation:** refine the automotive showroom, inventory, vehicle detail and sourcing journey; pair this with Foundation's documentary-led experience and verified-content presentation.
4. **Next batch / PR #25 — SEO + final QA:** route-by-route metadata, canonical/social tags, sitemap/robots and factual structured data; accessibility and performance remediation; responsive/device checks, forms/enquiries, analytics, route regression and visual consistency.

Keep the scope extensive enough to deliver each pair coherently, but avoid unrelated refactors and preserve existing business logic/data. Each PR must include a concise checklist of changed routes, preserved functionality, test results, and known gaps. Do not claim a build, deployment, browser test, Lighthouse score or indexing result unless it was actually verified.

## 10. Current execution

- PR #20: merged on 2026-12-14. Removed previous/next arrows from the shared gallery and lightbox; retained swipe, keyboard and thumbnail navigation. Build and device-level verification were not confirmed in this workflow.
- PR #21: merged on 2026-12-14. Removed decorative numbering, automatic arrow glyphs, repeated group eyebrow labels and dot-separated metadata from the global navigation and group homepage. Build and browser verification were not confirmed in this workflow.
- PR #22: open on `feat/masembe-group-homepage`. Initial Vercel build failure was traced to the missing `GroupFieldDiagram` import and fixed in `a07fa6e`. The deployment for that fix reached READY; the later documentation-only PR head also reached READY. Vite reported the existing large-chunk warning; no runtime/browser/device QA has been claimed.
- PR #23: implementation complete on `feat/masembe-navigation-realestate`, stacked on PR #22. Corrected malformed literal line breaks in `ProjectsPage.tsx` and `PropertyCollectionPage.tsx` that had caused TypeScript parsing failures. Vercel reruns are currently blocked by the account's build-rate limit, so the corrected commit has not been build-verified.
- PR #24: implementation complete on `feat/masembe-grid-foundation`, rebased onto the corrected PR #23 branch. Corrected malformed literal line breaks in `InventoryPage.tsx` and `MasembeFoundationPage.tsx` as well as inherited PR #23 files. Vercel reruns are currently blocked by the account's build-rate limit, so the corrected commit has not been build-verified.
- PR #25: implementation complete on `feat/masembe-seo-final-qa`, rebased onto the corrected PR #24 branch. Static source checks are in progress; Vercel reruns are currently blocked by the account's build-rate limit. Browser/device, Lighthouse and final form/analytics regression checks remain outstanding.
- Continue each follow-up from the latest merged `main`; do not merge without the owner's approval.
