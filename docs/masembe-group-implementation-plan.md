# Masembe Group website implementation plan

This plan is the working source of truth for the multi-PR redesign extending the merged PR #15 experience.

## Product architecture

Masembe Group is the parent identity. Masembe Real Estate, GRID MOTORS and Masembe Foundation should feel like distinct web experiences under one connected domain and one group identity.

- One canonical domain: https://masembe.vercel.app/
- Real Estate lives under /property/* and uses its own yellow-marked navigation, division identity, page titles and descriptions.
- GRID MOTORS lives under /cars/* and uses its own red-and-white navigation, division identity, page titles and descriptions.
- Masembe Foundation lives under /initiatives/* and uses its own understated, human-centred identity.
- Each division links back to the Masembe Group homepage; the relationship must remain clear.
- Group-level pages retain the Masembe Group navigation.
- Admin remains separate from public navigation.

## SEO and discoverability requirements

- Every public route has a unique title, meta description and canonical URL.
- Division pages use their division name as the SEO brand, not a generic group suffix.
- Static route-specific HTML entry points are generated at build time so crawlers receive route metadata before client-side React hydration.
- Keep robots.txt indexable and update sitemap.xml with canonical public routes; exclude admin.
- Keep content meaningful without motion or JavaScript animation.
- Do not create separate domains or duplicate canonical pages.

## Brand and content guardrails

- Parent proposition: "Building spaces. Connecting people. Creating opportunities."
- Real Estate: smart density, eco-density and a site-led development strategy. Do not publish unverified plot dimensions, units, ROI, costs, occupancy or performance claims.
- GRID MOTORS: preserve live vehicle data and enquiry journeys. Use red/white division styling. Never invent specifications, prices or availability.
- Foundation: proposed narrative only until programmes are verified. Do not invent donations, beneficiary counts, partnerships, locations, registration details or impact statistics. Any illustrative stock photography must be licensed and must not be represented as actual beneficiaries.
- Preserve Vite, React, TypeScript, Firebase, existing data models and enquiry flows.

## Pull request sequence

### PR 16 — Group identity and architecture
- Establish independent navigation for Real Estate, GRID MOTORS and Foundation, each with a visible route back to Masembe Group.
- Update group navigation, homepage narrative, About and footer for the three-part group.
- Add /initiatives and /initiatives/masembe-foundation.
- Add route-specific SEO metadata and static SEO entry points for important public routes.
- Preserve existing route behaviour, data and enquiry functionality.

### PR 17 — Real Estate development philosophy
- Add the three connected field notes: Smart density, Eco-density and development strategy.
- Use real Masembe project imagery wherever available; use diagrams where useful.
- Keep uncertain plot dimensions and unsupported financial/performance claims unpublished.
- Refine /property page copy and group-home Real Estate introduction.

### PR 18 — Masembe Foundation
- Complete the Foundation editorial experience.
- Select one licensed, documentary-style African community photograph and optimise it.
- Maintain dignity, inclusion and clear distinction between illustrative stock photography and actual Foundation work.
- Add any verified programme facts only when supplied by the company.

### PR 19 — GRID MOTORS and integration
- Refine the sourcing/import journey and its process explanation.
- Preserve the showroom, inventory, detail pages, vehicle data and WhatsApp enquiries.
- Verify the red/white identity and standalone navigation across all automotive routes.
- Run whole-site desktop/mobile, SEO, accessibility, performance and enquiry regression checks.

## Delivery protocol

- One PR at a time, each based on the latest merged main branch.
- Do not merge PRs; the owner reviews and merges them.
- After each PR, record its scope, branch, commit/PR link, checks run, unresolved risks and next PR in the project implementation log.
- Never claim a build, deployment, indexing result or browser check succeeded unless it was actually verified.
