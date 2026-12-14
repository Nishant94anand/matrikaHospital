# ADR-004: About Us Page Architecture

- Status: Accepted
- Date: 2026-12-14
- Scope: Phase 1 About Us navigation and Careers page boundary
- Related: [ADR-002](ADR-002-doctors-page-architecture.md), [ADR-003](ADR-003-cms-and-backend-strategy.md)

## Context

The institution's initial website requirements group Our Journey, Director's Message, Vision & Mission, Awards, Nursing & Staff and Careers under institutional information. The agreed user experience should feel like separate pages while retaining a consistent side-navigation layout. Careers is explicitly excluded from that shared navigation and will be a standalone page.

## Decision

Use a shared About Us layout with independent nested routes and a persistent side-navigation pane. Display only the content of the currently selected route; do not render all About Us sections as one long scrolling page or use anchor-only navigation. On internal navigation, preserve the shared layout and sidebar, update its active selection, and smoothly replace the main content without a full browser reload. The global site header and footer remain shared as appropriate.

| Page | Route |
| --- | --- |
| Our Journey | /about/our-journey |
| Director's Message | /about/directors-message |
| Vision & Mission | /about/vision-mission |
| Awards & Achievements | /about/awards |
| Nursing & Staff | /about/nursing-staff |
| Careers (standalone) | /careers |

Use /about as the default entry to Our Journey; avoid duplicate indexable content by using an appropriate canonical or redirect strategy. Exact URL spellings above are the agreed implementation baseline.

Careers must not appear in the About Us sidebar and must not be implemented as an About Us nested route. Its standalone page may reuse global website components. Its detailed content, placement in the main navigation and features will be discussed separately.

## Implementation principles

- Provide crawlable links, independent page metadata and pre-rendered HTML for each About Us route.
- Support direct URL entry, refresh, browser back/forward and sharing.
- Keep the shared sidebar mounted during client-side navigation among About Us routes; update only the active navigation state and selected content area.
- Use restrained, smooth content transitions; respect reduced-motion preferences and avoid introducing layout shifts.
- On narrow screens, adapt the sidebar into an accessible responsive section navigation control. Exact mobile presentation, animation timing and visual styling remain to be finalized.
- Use approved content from the Google Drive/Sheets CMS under ADR-003. Prefer build-time rendering for stable institutional content.
- Reuse common presentation components, while allowing section-specific content layouts where necessary.

If Next.js App Router is selected, a shared about/layout and nested section routes can implement this pattern. The framework is still proposed, not approved by this ADR.

## Rationale

The approach preserves the experience of independently navigable pages, supports SEO and shareable URLs, and avoids duplicated layouts or forcing visitors to scroll through unrelated content. Careers is a distinct functional area with potential future employment workflows.

## Deferred

Overall sitemap, detailed page content, visual layouts, exact mobile navigation control, Careers functionality, and frontend framework selection remain open.

Documentation only; no application code or deployment changes.
