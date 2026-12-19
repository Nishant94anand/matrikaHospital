# ADR-004: About Us Page Architecture

- Status: Accepted
- Date: 2026-12-14
- Last revised: 2026-12-18
- Scope: Phase 1 About Us navigation, including Careers
- Related: [ADR-002](ADR-002-doctors-page-architecture.md), [ADR-003](ADR-003-cms-and-backend-strategy.md), [ADR-010](ADR-010-responsive-ui-architecture.md)

## Context

The institution's initial website requirements group Our Journey, Director's Message, Vision & Mission, Awards, Nursing & Staff and Careers under institutional information. The agreed user experience should feel like separate pages while retaining a consistent side-navigation layout. Careers is included in the shared navigation because its Phase 1 functionality is limited to initiating an email enquiry.

## Current decision — 2026-12-18

Client approved a single continuous About Us page on desktop and mobile. All six sections are pre-rendered at /about/ in existing order, with /about/#<slug> anchor destinations from desktop dropdown, shared sticky sidebar, mobile nested menu and footer Careers link. Scroll-spy selection follows document scrolling on desktop, and explicit anchor clicks preserve native history. Passive scrolling changes the highlight, not the URL. Bug fix 2026-12-19: cross-page About Us links in desktop dropdown, mobile submenu and footer use Next.js Link with the existing fragment destination, to avoid document reloads and preserve shared root state. The same-page sidebar retains native anchors; legacy compatibility redirects are unchanged. Preserve section content, review status, Careers email-only scope and lazy-load later images. The six former nested paths remain static noindex compatibility entries using a client-side history-replacing redirect with a native fallback link; no server runtime or extra dependency. Other modules continue independent route navigation. This supersedes the earlier independent-route decision below; the route table now describes compatibility URLs, not separate About Us content pages.

## Original decision (historical)

Use a shared About Us layout with independent nested routes and a persistent side-navigation pane. Display only the content of the currently selected route; do not render all About Us sections as one long scrolling page or use anchor-only navigation. On internal navigation, preserve the shared layout and sidebar, update its active selection, and smoothly replace the main content without a full browser reload. The global site header and footer remain shared as appropriate.

| Page | Route |
| --- | --- |
| Our Journey | /about/our-journey |
| Director's Message | /about/directors-message |
| Vision & Mission | /about/vision-mission |
| Awards & Achievements | /about/awards |
| Nursing & Staff | /about/nursing-staff |
| Careers | /about/careers |

Use /about as the default entry to Our Journey; avoid duplicate indexable content by using an appropriate canonical or redirect strategy. Exact URL spellings above are the agreed implementation baseline.

Careers must appear in the About Us sidebar as the sixth section and use the same shared layout, persistent navigation and independent route as the other five sections. Do not create a separate /careers page for Phase 1.

### Careers — Phase 1 scope

- Provide a simple email contact action for career enquiries, using a mailto link that opens the visitor's configured email client with the institution-approved recipient. The visitor reviews and sends the email themselves; no automatic email sending is required.
- The recipient address, optional subject/body and CTA wording must be approved before implementation. Do not invent or hardcode an unverified address.
- No job application form, recruitment database, CV upload workflow, applicant tracking system or dedicated email-sending backend is required in Phase 1.
- A standalone Careers page may be reconsidered in a later phase if recruitment requirements expand. This is not part of the current implementation.

## Implementation principles

- Provide crawlable links, independent page metadata and pre-rendered HTML for each About Us route.
- Support direct URL entry, refresh, browser back/forward and sharing.
- Keep the shared sidebar mounted during client-side navigation among About Us routes; update only the active navigation state and selected content area.
- Use restrained, smooth content transitions; respect reduced-motion preferences and avoid introducing layout shifts.
- On narrow screens, remove the desktop sidebar and place the About Us links (including Careers) inside the global primary navigation's nested menu, which closes automatically after selection, as required by ADR-010. Exact breakpoints, animation timing and visual styling remain to be finalized.
- Use approved content from the Google Drive/Sheets CMS under ADR-003. Prefer build-time rendering for stable institutional content.
- Reuse common presentation components, while allowing section-specific content layouts where necessary.

If Next.js App Router is selected, a shared about/layout and nested section routes can implement this pattern. The framework is still proposed, not approved by this ADR.

## Rationale

The approach preserves the experience of independently navigable pages, supports SEO and shareable URLs, and avoids duplicated layouts or forcing visitors to scroll through unrelated content. Including the lightweight Careers section in this shared layout avoids unnecessary standalone page architecture while retaining its own shareable URL. More extensive employment workflows may justify a separate page in the future.

## Decision history

- 2026-12-14: Initial decision used a standalone Careers page.
- 2026-12-14: Revised with explicit user approval to include Careers in the About Us shared sidebar at /about/careers, with email-only functionality for Phase 1. This supersedes the previous standalone Careers decision; all other About Us architectural requirements remain unchanged.

## Deferred

Overall sitemap, detailed page content, visual layouts, exact mobile menu styling and breakpoints, approved Careers email address and CTA copy, future recruitment functionality, and frontend framework selection remain open.

Documentation only; no application code or deployment changes.
