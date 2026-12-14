# Masembe Group implementation log

## PR 16 — Group architecture and standalone division experiences
- PR: https://github.com/nathantendosaas-star/Naseeb/pull/16
- Branch: `feat/masembe-group-architecture`
- Status: merged into `main` on 2026-12-04.
- Implemented the parent-company homepage, Foundation routes, independent division navigation and footers, route-specific SEO metadata and static SEO entry points.
- TypeScript and Vite production build passed on the preview. Browser verification was blocked by Vercel Deployment Protection; no bypass was attempted.

## PR 17 — Real Estate development philosophy
- PR: https://github.com/nathantendosaas-star/Naseeb/pull/17
- Branch: `feat/masembe-real-estate-philosophy`
- Status: merged into `main` on 2026-12-04; merge commit `89aac00375a741dd7264070fc999c3d6d6cb99d4`.
- Rebuilt `/property` around Smart density, Eco-density and site-led development strategy.
- Added site-reading considerations, retained existing property collections and enquiry routes, and aligned the group-home Real Estate chapter.
- Content avoids unverified plot dimensions, financial projections and environmental-performance claims.
- Vercel preview reported Ready by the deployment integration. Browser visual verification remains limited by Vercel Deployment Protection.

## PR 18 — Masembe Foundation editorial experience
- PR: https://github.com/nathantendosaas-star/Naseeb/pull/18
- Branch: `feat/masembe-foundation-editorial`
- Status: merged into `main` on 2026-12-04.
- Reworked `/initiatives/masembe-foundation` around dignity, inclusion and opportunity; refined `/initiatives` as the group-level introduction.
- Added a Wikimedia Commons photograph by Alex David Pratt under CC0 1.0. It is explicitly labelled illustrative and not presented as a Foundation beneficiary, programme or activity.
- Added transparent copy that programme details and outcomes will only be shared once confirmed.
- No invented programmes, donations, partnerships, locations, beneficiary counts or impact claims.

## PR 19 — GRID MOTORS sourcing and import journey
- PR: https://github.com/nathantendosaas-star/Naseeb/pull/19
- Branch: `feat/grid-motors-sourcing-journey`
- Base: latest `main`, including merged PR #18.
- Reconciled the implementation log with the Foundation merge while retaining the GRID MOTORS implementation.
- Refined `/cars` copy and process explanation, with a clearer route to sourcing information.
- Rebuilt `/cars/import` as a five-stage journey: define the brief, review the vehicle, understand the numbers, plan shipping/clearance and arrange handover.
- Added buyer checks for vehicle specification, condition/history information and a current vehicle-specific landed-cost estimate.
- Preserved featured inventory data, inventory/detail links, existing vehicle data and WhatsApp enquiry paths.
- Kept GRID MOTORS red/white styling and added responsive, page-scoped styling with reduced-motion handling.
- No invented prices, specifications, availability, duties, costs or delivery times.

### Validation
- PR 19's merge conflict was isolated to this shared implementation log; the GRID MOTORS source files do not overlap with PR 18's Foundation changes.
- TypeScript/Vite and Vercel checks must be verified on the updated PR before claiming success.
- Live browser verification may be blocked by Vercel Deployment Protection. Do not bypass it or report the protected login page as the application.

## Delivery protocol
- Keep feature work in separate pull requests based on the latest merged `main`.
- The owner reviews and merges PRs; any explicitly authorized exception is limited to the requested PR.
- Record scope, branch, commit/PR link, checks, unresolved risks and next step here.
- Never claim a build, deployment, indexing result or browser check succeeded unless it was actually verified.


## PR 20 — Swipe-first shared media galleries
- PR: https://github.com/nathantendosaas-star/Naseeb/pull/20
- Branch: `fix/gallery-first-navigation`
- Status: merged into `main` on 2026-12-14.
- Removed previous/next arrow controls from the shared gallery and full-screen lightbox.
- Retained pointer/touch swipe, keyboard navigation, thumbnails, image counter and expand/close controls.
- Source-level checks confirmed the arrow buttons and icon imports were removed while swipe and keyboard handlers remained.
- TypeScript/Vite build and real-device interaction checks were not confirmed in this workflow.

## PR 21 — Homepage visual-language cleanup
- PR: https://github.com/nathantendosaas-star/Naseeb/pull/21
- Branch: `design/homepage-visual-language-pass`
- Status: merged into `main` on 2026-12-14.
- Removed decorative numbering and arrows from group navigation and division links, reduced repetitive labels and replaced dot-separated hero metadata.
- Preserved navigation destinations, active states and mobile menu behaviour.
- Build and browser verification were not confirmed in this workflow.



## PR 22 — Masembe Group homepage redesign
- PR: https://github.com/nathantendosaas-star/Naseeb/pull/22
- Branch: `feat/masembe-group-homepage`
- Status: open; root cause fixed. The Vercel deployment for commit `a07fa6e` reached READY, and the later documentation-only head `bb2baa2` also reached READY. The initial failure was `TS2304: Cannot find name 'GroupFieldDiagram'`, caused by a missing named import; the fix is included. Vite still reports a large-chunk warning. Runtime/browser/device QA remains outstanding.
- Replace the single full-bleed hero with a two-part editorial composition: group proposition and direct division entry points alongside existing Masembe development imagery.
- Strengthen the group introduction and add a responsive SVG relationship diagram linking Masembe Group to Real Estate, GRID MOTORS and Foundation.
- Preserve all existing division routes, featured data, enquiry form, WhatsApp/call actions and analytics events.
- Use the existing Masembe palette and real repository imagery; no new claims, metrics or fabricated portfolio content.
- Responsive and reduced-motion styles are included.
- Initial failed build identified `TS2304: Cannot find name 'GroupFieldDiagram'` at `src/pages/ZeroPage.tsx`. The component was defined in `HomeChapters.tsx` but omitted from the named import. Added the missing import in commit `a07fa6e`; fresh Vercel build still needs confirmation.
- Browser and device checks remain pending.

## PR 23 — Navigation + Real Estate refinement
- Branch: `feat/masembe-navigation-realestate` (stacked on PR #22 until PR #22 merges).
- Status: implementation in progress; not yet opened.
- Reworked the division header mobile menu with Escape handling, focus trapping, focus restoration, outside-click close, scroll locking, inert hidden navigation and route-change close.
- Added current-route semantics, touch-sized controls and removed decorative arrow glyphs from the division header.
- Refined Real Estate landing headline styling, project gallery announcements and filter semantics; removed decorative arrows from project CTAs.
- Added price-indication rows from the existing property data to collection and detail views, with a safe gallery fallback.
- Build and responsive/browser checks are pending.

## PR 24 — GRID MOTORS + Foundation refinement
- Branch: `feat/masembe-grid-foundation` (stacked on PR #23, which is stacked on PR #22).
- Status: implementation in progress; not yet opened.
- Add a status filter to the vehicle inventory and improve accessible filter labels, live result count and price/power range clarity.
- Surface existing vehicle prices consistently on GRID MOTORS landing and showroom selections; remove decorative arrow glyphs from sourcing CTAs.
- Refine Foundation and initiatives headline typography without italicized headline fragments; improve hero image loading priority while retaining its explicit illustrative-photo disclaimer and source credit.
- Preserve existing vehicle and Foundation content, data, routes, enquiry paths and SEO metadata.
- Build, responsive and browser checks are pending.

## PR 25 — SEO + final responsive and functional QA
- Branch: `feat/masembe-seo-final-qa` (stacked on PR #24, PR #23 and PR #22).
- Status: implementation in progress; not yet opened.
- Prevent duplicate brand suffixes in page titles, make canonical and social image URLs absolute, improve default group metadata and ensure social images resolve from root-relative paths.
- Extend static prerendering to every property and vehicle detail record using the actual names from the TypeScript data sources; generate a matching build-time sitemap from the same route list.
- Keep `/admin` disallowed from crawlers and preserve the existing robots policy.
- Add Foundation as a first-class contact department and give the floating WhatsApp action a Foundation-aware message and universal `wa.me` URL.
- Add modal focus management, keyboard trapping, focus restoration and reduced-motion support to the shared gallery; apply reduced-motion handling to route transitions and the floating contact action.
- Add font preconnect hints and split large shared dependencies into framework, motion, icon, query and Firebase chunks to address the existing bundle warning without merely raising the warning threshold.
- Build and runtime/browser checks are pending; no Lighthouse or device results are claimed.

## Final QA checklist (to run against the final preview)
- Check all 3 divisions at 360px, 390px, tablet and desktop widths; verify no horizontal overflow, clipped menus or obscured CTAs.
- Keyboard-only navigation through group/division headers, filters, gallery, lightbox, contact selector and forms; verify focus visibility, Escape behaviour and focus restoration.
- Verify swipe, thumbnails, arrow-key gallery navigation and reduced-motion mode.
- Submit and confirm contact, property and vehicle enquiries; verify success/error feedback and analytics events.
- Check route titles, descriptions, canonical URLs, Open Graph/Twitter metadata, generated detail entry points, sitemap and robots output.
- Inspect Vercel build logs, bundle sizes, console errors and real-device loading. Run Lighthouse only when the preview is stable and record actual results.

## Upcoming batched delivery
- PR #25 is the final planned implementation batch; then only address QA findings that are confirmed by preview/device checks.


## Build-failure remediation and CI constraint
- PR #23's failed TypeScript build identified literal escaped newline characters inserted into JSX/TSX during automated edits: one between a gallery aria attribute and one between declarations in `PropertyCollectionPage.tsx`. Replaced them with real source line breaks.
- PR #24 inherited those errors and also contained literal escaped newlines in the new inventory status state and Foundation image loading attributes. Corrected all four affected source files.
- Rebased PR #24 onto the corrected PR #23 head and PR #25 onto the corrected PR #24 head, keeping the three-PR stack linear with zero behind commits.
- Subsequent Vercel status checks returned a build-rate-limit failure link rather than a compiler result. The corrected branch heads have not yet been re-built by Vercel. Do not treat the build as green until a new Vercel build actually runs.
