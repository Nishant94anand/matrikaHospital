# ADR-005: Services Page Architecture

- Status: Accepted
- Date: 2026-12-14
- Scope: Phase 1 Services section
- Related: [ADR-002](ADR-002-doctors-page-architecture.md), [ADR-003](ADR-003-cms-and-backend-strategy.md), [ADR-004](ADR-004-about-us-page-architecture.md), [ADR-010](ADR-010-responsive-ui-architecture.md)

## Context

The Services section should use the same navigation experience as About Us: a persistent side pane listing the available services and a main content area that displays only the selected service. Visitors should feel that each service is a separate page, while the implementation reuses a common layout and a data-driven service detail template. Individual services should remain directly accessible and discoverable through search engines.

## Accepted decision

- Use a shared Services layout with persistent side navigation and independent nested service routes.
- Display all published service names in the side pane. Generate navigation entries from the approved service dataset rather than hardcoding each service in the UI.
- Clicking a service updates the active navigation item and replaces the main content area with that service's details, photographs and other approved content. Do not display all services' detailed content on one long page.
- Keep the sidebar and shared layout mounted during internal route changes. Do not perform a full browser reload; use smooth, restrained client-side transitions.
- Use a single reusable, data-driven service detail template for the individual service routes. Allow section-specific content components where justified; do not duplicate entire page implementations for each service.
- Reuse a common side-navigation layout component with About Us (ADR-004) and other appropriate sections. Keep visual styling, active selection, interaction, accessibility, transitions and responsive behavior consistent. The Doctors sidebar revision is accepted in ADR-002.
- Provide an independent, readable URL, pre-rendered HTML, page-specific metadata and crawlable links for each published service. Support direct URL entry, refresh, sharing, browser back/forward and inclusion in the production sitemap.
- On narrow screens, remove the desktop sidebar and place service links inside the global primary navigation's nested menu, which closes automatically after selection, as required by ADR-010. Indicate the active service and respect reduced-motion preferences. Exact visual styling, breakpoints and fixed/sticky positioning during scrolling remain open; persistence during navigation on wide screens is mandatory.

## Initial route inventory

The following routes are the implementation baseline discussed for the initial six service categories. Final display names, exact scope and publication readiness must be confirmed against approved institutional content before launch.

| Page | Route |
| --- | --- |
| Services overview | /services |
| Obstetrics & Gynaecology | /services/obstetrics-gynaecology |
| IVF & Infertility | /services/ivf-infertility |
| OBGYN USG & Imaging | /services/obgyn-imaging |
| Orthopaedics & Sports Injuries | /services/orthopaedics-sports-injuries |
| Pharmacy — Dawa Ghar | /services/pharmacy |
| Pathology | /services/pathology |

The /services entry route is a services overview within the same shared layout. Owner-approved 2026-12-15: introductory write-up followed by a simple list of crawlable links and brief summaries, no default service selection. An All Services sidebar link returns to the overview. Each list entry and sidebar entry opens the same dedicated service route. Detail pages use one template with introductory copy, expandable photographs/DEV illustrations, grouped care areas, review note and a Contact Us link. Individual service pages remain independently addressable in either case.

Seven public routes do not mean seven independent page implementations: use the common Services layout, overview and one reusable service detail template.

## CMS and content delivery

- Use Google Drive and Google Sheets under ADR-003 as the content source. Maintain a structured service dataset with stable identifiers, display names, publication status, approved content and associated media references. Exact schema and editorial ordering are deferred.
- Generate published service routes and the sidebar from the same approved dataset at build time. New services should normally require only adding approved data and media and rebuilding/redeploying, not writing another page or manually updating navigation.
- Pre-render stable and SEO-critical service content; use selective cached runtime fetching only where genuinely needed, following ADR-003. Core page content must not depend on runtime CMS requests.
- Optimize and appropriately size service photographs. Use approved public content only.
- Potential detail sections include descriptions, treatments and facilities, photographs, relevant specialists and contact information. These are illustrative content fields, not confirmed service claims or a mandatory identical layout for every service.
- Optional cross-linking between services and relevant doctor profiles through stable CMS identifiers is proposed; exact relationships and scope require content approval.

## Implementation direction (not a frontend framework approval)

If Next.js App Router and static export are selected, app/services/layout.tsx can provide the persistent shared layout, app/services/page.tsx the overview, and app/services/[serviceId]/page.tsx the reusable statically generated detail route. Use the common side-navigation layout and service-specific content renderer. The exact component names and file structure are illustrative.

## Rationale and consequences

- Consistency with About Us and the proposed Doctors navigation experience.
- Independent service routes preserve SEO potential and shareability without separate hand-maintained page implementations.
- Data-driven navigation and static route generation reduce duplication as services grow.
- Build-time content changes require a successful rebuild and deployment. Performance and responsive behavior must be verified during implementation.

## Acceptance criteria for implementation

- Selecting a service replaces the previous service content, highlights the selected name and updates the URL without a full document reload; the shared sidebar remains mounted.
- Opening a service URL directly renders the correct service-specific HTML and metadata.
- Back/forward navigation restores the appropriate content and active selection.
- Adding an approved service record and rebuilding generates its route and navigation entry without a new page implementation.
- Desktop and mobile navigation are accessible and consistent with the shared About Us design pattern.

## Deferred

Final approved service wording, real photographs, precise facility availability, doctor cross-linking and future CMS integration remain open. The local JSON preview uses the existing Next.js stack and common sidebar. No unverified facility or outcome claims are approved by the preview.

2026-12-15 implementation: local JSON-backed overview and six service routes; twelve clearly labeled illustrative assets. Content and export tests added. Production publication approval and live/browser verification remain pending.
