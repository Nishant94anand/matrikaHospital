# ADR-002: Doctors Page Architecture

- Status: Accepted
- Date: 2026-12-14
- Last revised: 2026-12-14
- Scope: Phase 1 Doctors section, including persistent side navigation
- Related: [ADR-001](ADR-001-testing-infrastructure.md), [Technology stack](../TECH_STACK.md), [ADR-003](ADR-003-cms-and-backend-strategy.md), [ADR-004](ADR-004-about-us-page-architecture.md), [ADR-005](ADR-005-services-page-architecture.md), [ADR-006](ADR-006-gallery-page-architecture.md), [ADR-010](ADR-010-responsive-ui-architecture.md)

## Context

The Doctors section must provide a consistent professional experience, support discoverability of individual doctors in search engines, load efficiently on static hosting, and scale as additional doctors join the institution. Avoid maintaining separate page implementations for each doctor. Google Drive and Sheets are the accepted CMS under ADR-003. The Doctors section now also follows the shared persistent side-navigation experience agreed for About Us, Services and Gallery.

## Options considered

- Option A: One /doctors URL, with doctor-specific details selected and rendered on the same page. Simpler URL structure, but individual profile indexing and metadata are less predictable, especially when details are fetched only after interaction.
- Option B: A doctors listing and one reusable doctor profile template driven by shared structured data, with individual indexable profile URLs generated at build time.

## Accepted decision

Choose Option B with a shared Doctors layout and persistent left-side navigation.

- Provide a doctors listing at /doctors, within the shared Doctors layout. Owner-approved 2026-12-15: brief introduction followed by vertically stacked groups (Gynaecology: Dr. Manjula, Dr. Minal; Orthopaedics: Dr. Uday Shankar Prasad, Dr. Rahul Kashyap). Two cards side by side on wider screens; mobile one card with native horizontal scroll-snap and arrows. Card links to its profile; an independent expand button opens the shared image viewer. Profile shows portrait, role, qualifications, experience, biography and expertise.
- On desktop, display all published doctors' names in the left navigation pane, generated from the same approved CMS dataset as the profile routes. Do not hardcode individual names into navigation components.
- Selecting a doctor updates the URL and active navigation item and replaces only the main content area with that doctor's profile (approved details, photographs and other profile content). Keep the sidebar and shared layout mounted during internal navigation, without a full document reload. Use smooth, restrained transitions.
- Only the selected doctor's detailed profile is displayed; do not render all profiles as one long page. The overview may show summary cards linking to each profile.
- Reuse the common side-navigation layout component with About Us, Services and Gallery. Keep interaction, active selection, styling and responsive behavior consistent. On narrow screens, remove the desktop sidebar and place the doctor links inside the global primary navigation's nested menu, which closes automatically after selection, as required by ADR-010. Exact visual dimensions and sticky positioning during scrolling remain open; persistence during internal navigation on wide screens is mandatory.
- Support direct profile links, refresh, browser back/forward and keyboard navigation.
- Use a single reusable profile template for all doctors, with a consistent layout and styling.
- Generate individual static profile routes from approved doctor records. Suggested route pattern: /doctors/[doctorId], with a stable, readable identifier.
- Render SEO-critical profile content in the generated HTML, rather than requiring a click or runtime fetch to discover it.
- Generate doctor-specific titles, descriptions and canonical URLs. Link to each profile from the listing with crawlable hyperlinks and include published profile routes in the production sitemap.
- Use one shared structured doctor dataset (e.g., doctors.json), sourced from Google Drive/Sheets under ADR-003. Separate content from presentation.
- Adding a doctor should normally require adding an approved data record and associated assets, then rebuilding/redeploying, not creating another page implementation or manually editing the sidebar.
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

Five public routes, one shared Doctors layout and two page implementations (listing and shared profile template). This does not mean five independently maintained page components.

## Rationale and consequences

- Consistency: all profiles use the same reusable presentation.
- SEO: each profile has its own indexable URL and metadata, improving the opportunity for doctor-specific search discovery. Indexing and ranking are not guaranteed.
- Scalability: the number of profile routes follows the number of published records without duplicating code.
- Performance: pre-render SEO-critical content, serve static assets through the hosting CDN, and optimize profile images. Actual load performance must be verified during implementation.
- Trade-off: newly added or edited build-time profiles require a successful rebuild and deployment to appear in generated HTML.

## Implementation direction (not a separate technology approval)

If Next.js App Router and static export are selected, use app/doctors/layout.tsx for persistent shared navigation, app/doctors/page.tsx for the overview and app/doctors/[doctorId]/page.tsx for the profile, with generateStaticParams() and per-profile metadata. Share DoctorCard and DoctorProfile components as appropriate. This is an illustrative mapping, not a commitment to the still-proposed frontend framework.

The expected mixed data strategy is build-time rendering for SEO-critical content (name, qualifications, biography, specialties, photo and metadata) and runtime fetching for frequently changing information if needed (e.g., OPD timings or availability). Follow the accepted CMS integration and server-side credential rules in ADR-003. Exact data schema, cache TTLs, update/rebuild triggers, fallback behavior and runtime endpoints remain undecided. Never expose private Drive credentials in browser code or publish unapproved records.

## Acceptance criteria

- Selecting a doctor replaces the overview or previous profile with the selected profile, updates the URL and active navigation, and keeps the shared sidebar mounted without a full document reload.
- Direct profile URLs render the correct doctor-specific HTML and metadata; back/forward navigation restores the corresponding selection and content.
- Adding a published doctor record and rebuilding generates the profile route and sidebar entry without creating another page component.
- Navigation is accessible on desktop and mobile and follows the common side-navigation design pattern.

## Decision history

- 2026-12-14: Accepted listing, reusable profile template and individual static URLs.
- 2026-12-15: Owner approved grouped directory, responsive cards and independent image expansion. Implemented preview from local doctors.json; missing portraits/credentials explicitly marked, no invented clinical qualifications.
- 2026-12-14: Revised with explicit user approval to add persistent left-side navigation and selected-doctor-only content rendering, consistent with ADR-004, ADR-005 and ADR-006. Existing route inventory and SEO decisions are retained.

## Deferred

- Overall website sitemap and other page architectures.
- Doctors page detailed visual layout, exact mobile menu styling and breakpoints, overview/default selection and detailed content requirements.
- Exact doctor CMS data contract and per-field fetching policy.
- Live scheduling, appointment booking and payments.
- Frontend stack approval.

Decision accepted; no application code, Drive configuration, or deployment has been created by this ADR.
