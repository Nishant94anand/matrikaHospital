# ADR-008: Global Layout, Header and Footer Architecture

- Status: Accepted
- Date: 2026-12-14
- Scope: Phase 1 global website shell, navigation and institutional branding
- Related: [ADR-002](ADR-002-doctors-page-architecture.md), [ADR-003](ADR-003-cms-and-backend-strategy.md), [ADR-004](ADR-004-about-us-page-architecture.md), [ADR-005](ADR-005-services-page-architecture.md), [ADR-006](ADR-006-gallery-page-architecture.md), [ADR-007](ADR-007-contact-us-and-enquiry-architecture.md), [Color palette](../../design/COLOR_PALETTE.md), [ADR-010](ADR-010-responsive-ui-architecture.md)

## Context

The draft Matrika website requirements describe institutional branding, contact details and a navigation ribbon. Following a structural review of Sakra World Hospital, Max Healthcare and Manipal Hospitals, the agreed direction is a clean, professional hospital website adapted to Matrika's scale, without copying competitor layouts. An initial header concept placed the tagline and contact information together on the right, leaving excessive central whitespace and an overly tall branding area. The user explicitly selected Option A: a compact three-part branding header with the tagline centered.

## Accepted global layout

Use one reusable global website layout for every public page, including the homepage, all inner pages and supporting pages. The visual hierarchy is:

1. Compact institutional branding header.
2. Primary navigation ribbon.
3. Route-specific main content.
4. Global footer at the end of the document.

Header, navigation and footer are shared components rather than separately maintained copies in each page. Preserve the common layout during internal client-side navigation where supported. The footer follows the page content; do not pin it over content or require it to remain fixed to the viewport.

## Accepted header design — Option A

Desktop branding row:

| Left | Center | Right |
| --- | --- | --- |
| Original Matrika logo and Manjula Nursing Home identity | Care with Compassion. / Service with Integrity. | Samastipur, Bihar; approved hospital phone number and official email |

- Use the existing institutional logo asset, maintaining its proportions, not a recreated logo.
- Place the tagline centrally in the branding row, visually centered and distinct from contact details. Display it on one or two lines as space permits.
- Place contact details on the right, with accessible click-to-call and click-to-email links.
- Reduce vertical padding and overall branding-header height compared with the initial concept. Avoid excessive empty central space, large repeated photographs or heavy decorative backgrounds. Option A is the baseline; no additional background artwork is required.
- Retain a light/white branding background with approved teal and lavender accents. Exact dimensions, typography and color application will be finalized during detailed design.
- The logo links to the homepage.

### Primary navigation ribbon

Directly beneath the branding row, provide a shared dark-teal primary navigation ribbon with clear labels, active-route indication and accessible links.

| Item | Destination |
| --- | --- |
| Home (compact home icon/link) | / |
| ABOUT US | /about |
| OUR DOCTORS | /doctors |
| SERVICES | /services |
| GALLERY | /gallery |
| CONTACT US | /contact |

The five named primary sections are required. The Home icon is a design recommendation; the logo must always provide a home link. On wide screens (64rem/1024px and above), retain the simple top-level links and add compact vertical hover/disclosure dropdowns for About Us, Doctors, Services and Gallery, as approved after the client demo on 2026-12-18. The same navigation collection supplies the child links; selecting a subpage navigates directly without an intermediate landing-page click. Parent links remain clickable; Home and Contact Us have no dropdown. Keep the existing left sidebar and narrow-screen navigation unchanged. Use existing dark-teal tokens, absolute overlay positioning without layout shift, no hover gap, wrapping labels, bounded scroll height, inward alignment near the right edge, keyboard/touch disclosure, Escape and outside-click dismissal, active-route indication and reduced-motion support. On narrow screens, integrate the section links into the global nested menu as required by ADR-010. Highlight the appropriate top-level section when any of its nested routes is active.

Keep both the global branding header and primary navigation ribbon sticky as a single unit on every page. On downward scrolling, smoothly reduce the branding and ribbon heights into a compact retained header; restore the original size when returning near the top. Retain the logo, navigation and essential contact actions, and preserve the centered tagline on wider screens. On narrow phone screens the tagline may collapse in compact mode to conserve space. Preserve minimum usable touch targets, reduced-motion support and clear anchor/focus targets. Separate shrink and restore thresholds prevent jitter. Narrow-screen nested navigation behavior is finalized by ADR-010.

### Mobile behavior

Adapt the three-part branding header to narrower screens rather than shrinking the desktop design. Use a compact logo/identity arrangement and an accessible responsive primary menu, preserving access to essential contact actions. On narrow screens, the primary ribbon contains expandable nested section groups for About Us, Doctors, Services and Gallery; selecting a destination closes the menu, and no separate sidebar remains visible. Follow ADR-010. Exact tagline placement, breakpoints, visual menu styling and dimensions remain open. Ensure keyboard access, visible focus, adequate touch targets and accessible labels, including for icon-only links.

## Delivery celebration modal trial (2026-12-18)

DEV-only client comparison: one responsive native modal on initial document load, closeable immediately by X, Continue or Escape. Reuse existing configured delivery calculation, show sample-figure notice in the preview, and do not add timers, persistent storage or additional dependencies. Keep footer counter independent. This trial is separately revertable.

## Accepted footer direction

Use a shared institutional footer, in the agreed dark-teal design direction, with organized links and contact information. Include an Instagram, Facebook and X social-media icon section linking to verified official profiles. Do not create a separate top-level Social Media navigation item.

The recommended desktop design is four columns, with responsive stacking or accessible expandable groups on smaller screens:

| Group | Content |
| --- | --- |
| Institutional identity | Logo/branding, short approved institutional description, Instagram/Facebook/X links |
| Quick links | Home, About Us, Our Doctors, Services, Gallery, Careers (/about/careers), Contact Us |
| Our specialities/services | Links to published service detail routes |
| Contact information | Approved address, telephone/mobile, email, directions link when verified |

A separate bottom strip is recommended for copyright (institution name and current year) and supporting links. Include a privacy notice/policy appropriate to the Contact Us enquiry workflow (ADR-007); proposed additional footer-only links are Medical Disclaimer, Terms of Use and optional HTML Sitemap. Exact supporting page routes and approved policy/legal content will be finalized separately; do not publish placeholder links or unsupported claims.

Client feedback approved 2026-12-18 adds a compact horizontal successful-deliveries counter to the development footer only, beneath contact details at bottom-right on desktop and immediately before the bottom strip on mobile. Use one responsive component, local JSON baseline date/value/timezone and client calendar-day computation at five per elapsed day, calculated on initial component load after hydration (and configuration changes) only. Do not schedule minute/midnight updates or focus/visibility listeners; a new page load recalculates. No database or visitor tracking. Sample values are not verified clinical records, so the global preview notice identifies sample figures and production rendering is gated until accurate reporting or clearly identified projection is approved. The optional pre-footer Contact Us call-to-action, Back to Top control and other enhancements are proposals, not mandatory features. Show emergency contact numbers or accreditations only if verified by the institution. Do not invent social URLs, telephone numbers, email addresses, certifications or emergency availability. If a social account does not yet exist, resolve its treatment before launch rather than linking to an unrelated account.

## Shared section navigation

The global layout is distinct from the section-specific persistent side-navigation pattern:
- About Us (including Careers), Doctors, Services and Gallery reuse a common side-navigation layout within the main content area.
- Homepage and Contact Us are standalone layouts without a section side pane.
- Selecting an internal section item updates only the appropriate route content and active selection without a full document reload. Global header/footer and the relevant section layout remain shared.
- Keep desktop side-navigation styling, active-state behavior and mobile adaptation consistent with ADR-010. Exact sticky positioning during scrolling is deferred.

## CMS and maintainability

Use one authoritative source for approved institutional settings, such as name, address, phone, email, tagline, directions and social links. A shared Google Drive/Sheets Site Settings dataset is the proposed implementation under ADR-003; exact schema and data source mapping remain open. Reuse the same values across header, footer and Contact Us, avoiding duplicated hardcoded contact details. Prefer build-time fetching for stable shared content.

Use approved branding and content only. Optimize global assets so that repeated branding does not add unnecessary page weight.

## Acceptance criteria

1. All public pages render the same institutional header, primary navigation and footer.
2. Desktop header uses logo left, centered tagline and contact information right, in a compact balanced row without the large empty center from the initial concept.
3. Primary navigation is immediately below the branding row, links to all five required sections and identifies the active section.
4. Footer marks the end of the page and provides institutional contact information, essential links and Instagram/Facebook/X social-media links when verified.
5. Layout adapts to mobile screens without horizontal overflow, inaccessible controls or duplicated navigation components.
6. Shared institutional information is consistent across the website.
7. The global layout does not interfere with the persistent section side-navigation behavior defined in the related ADRs.

## Deferred

Exact header heights, scroll thresholds, transition timing, responsive breakpoints, footer column proportions and mobile interactions, Home icon inclusion, final tagline typography, actual contact/social details, Site Settings schema, supporting legal pages and optional footer enhancements remain open. Frontend framework approval remains separate.

Documentation only. No application code, assets, CMS configuration or deployment changes were made by this ADR.

## Non-blocking delivery celebration card trial (2026-12-18)

DEV-only separate trial: fixed responsive bottom-right dismissible card, suppressed while the centre celebration dialog is open and revealed on dismissal. No overlay of its own, no timer or storage; use the same configured load-only calculation. If either trial is reverted, the other continues to work without an import or runtime dependency on it. Footer delivery counter remains independent. Sample figures are clearly identified in the development preview.
