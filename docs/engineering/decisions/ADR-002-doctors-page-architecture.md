# ADR-002: Doctors Page Architecture

- Status: Accepted
- Date: 2026-12-14
- Scope: Phase 1 Doctors section
- Related: [ADR-001](ADR-001-testing-infrastructure.md), [Technology stack](../TECH_STACK.md)

## Context

The Doctors section must provide a consistent professional experience, support discoverability of individual doctors in search engines, load efficiently on static hosting, and scale as additional doctors join the institution. Avoid maintaining separate page implementations for each doctor. Google Drive is intended to serve as a CMS-like content source; its exact integration and mixed fetching strategy will be discussed separately.

## Options considered

- Option A: One /doctors URL, with doctor-specific details selected and rendered on the same page. Simpler URL structure, but individual profile indexing and metadata are less predictable, especially when details are fetched only after interaction.
- Option B: A doctors listing and one reusable doctor profile template driven by shared structured data, with individual indexable profile URLs generated at build time.

## Accepted decision

Choose Option B.

- Provide a doctors listing at /doctors.
- Use a single reusable profile template for all doctors, with a consistent layout and styling.
- Generate individual static profile routes from approved doctor records. Suggested route pattern: /doctors/[doctorId], with a stable, readable identifier.
- Render SEO-critical profile content in the generated HTML, rather than requiring a click or runtime fetch to discover it.
- Generate doctor-specific titles, descriptions and canonical URLs. Link to each profile from the listing with crawlable hyperlinks and include published profile routes in the production sitemap.
- Use one shared structured doctor dataset (e.g., doctors.json), sourced from the intended Google Drive CMS-like workflow. Separate content from presentation.
- Adding a doctor should normally require adding an approved data record and associated assets, then rebuilding/redeploying, not creating another page implementation.
- Keep the static output portable across compatible hosting providers and avoid a dedicated runtime backend for this initial profile functionality.

## Initial route inventory

Illustrative slugs for the four doctors identified in the requirement discussion; final spelling, publication readiness and profile details must be reviewed before launch.

| Route | Purpose |
| --- | --- |
| /doctors | Doctors listing |
| /doctors/dr-manjula | Dr. Manjula |
| /doctors/dr-uday-shankar-prasad | Dr. Uday Shankar Prasad |
| /doctors/dr-minal | Dr. Minal |
| /doctors/dr-rahul-kashyap | Dr. Rahul Kashyap |

Five public routes, two page implementations (listing and shared profile template). This does not mean five independently maintained page components.

## Rationale and consequences

- Consistency: all profiles use the same reusable presentation.
- SEO: each profile has its own indexable URL and metadata, improving the opportunity for doctor-specific search discovery. Indexing and ranking are not guaranteed.
- Scalability: the number of profile routes follows the number of published records without duplicating code.
- Performance: pre-render SEO-critical content, serve static assets through the hosting CDN, and optimize profile images. Actual load performance must be verified during implementation.
- Trade-off: newly added or edited build-time profiles require a successful rebuild and deployment to appear in generated HTML.

## Implementation direction (not a separate technology approval)

If Next.js App Router and static export are selected, use app/doctors/page.tsx and app/doctors/[doctorId]/page.tsx, with generateStaticParams() and per-profile metadata. Share DoctorCard and DoctorProfile components as appropriate. This is an illustrative mapping, not a commitment to the still-proposed frontend framework.

The expected mixed data strategy is build-time rendering for SEO-critical content (name, qualifications, biography, specialties, photo and metadata) and runtime fetching for frequently changing information if needed (e.g., OPD timings or availability). Exact data schema, Drive access, caching, update/rebuild triggers, fallback behavior, runtime endpoints and credential management remain undecided. Never expose private Drive credentials in browser code or publish unapproved records.

## Deferred

- Overall website sitemap and other page architectures.
- Doctors page visual layout, navigation interaction and detailed content requirements.
- Exact Google Drive CMS integration, fetching policy and data contract.
- Live scheduling, appointment booking and payments.
- Frontend stack approval.

Decision accepted; no application code, Drive configuration, or deployment has been created by this ADR.
