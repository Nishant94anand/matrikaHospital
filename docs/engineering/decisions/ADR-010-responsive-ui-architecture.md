# ADR-010: Responsive UI Architecture and Shared Navigation

- Status: Accepted
- Date: 2026-12-14
- Scope: All Phase 1 public routes and reusable UI components
- Related: [Global layout](ADR-008-global-layout-header-footer.md), [Homepage](ADR-009-homepage-architecture-and-media-showcase.md), [NFRs](../NON_FUNCTIONAL_REQUIREMENTS.md), [Design system](../../design/DESIGN_SYSTEM.md)

## Context

Matrika must look professional and remain usable across phones, tablets, laptops, desktop and ultrawide monitors in portrait and landscape orientations. The persistent left-side navigation used by About Us (including Careers), Doctors, Services and Gallery is appropriate on wider screens but must not consume scarce mobile content space. The user approved integrating these section links into the primary top navigation on narrow screens, with automatic dismissal after selection.

## Accepted architecture

- One reusable global shell (compact branding header, primary ribbon, main outlet and footer), with shared section navigation/layout components. Homepage and Contact Us have no section sidebar.
- Use mobile-first, fluid, content-driven CSS layouts with Grid/Flexbox and responsive media queries. Do not maintain separate device-specific page implementations or rely on user-agent detection to select layout.
- Use the same route definitions, approved navigation data, labels, order and active-route logic across desktop and mobile. Derive dynamic doctor/service/album links from the same dataset as generated routes.
- Preserve independent crawlable URLs, pre-rendered content and per-page metadata. Use client-side transitions where supported without full document reload or unnecessary remount of shared layouts.
- Keep core content readable even when dynamic CMS media or third-party integrations are unavailable.

## Wide-screen navigation

- Display the primary navigation ribbon below the compact three-part branding header.
- For About Us, Doctors, Services and Gallery, show a persistent left pane with the relevant section links and active item. For Doctors, Services and Gallery, the main outlet displays only the selected detail or agreed overview; selecting a link changes its route and content. Client feedback approved 2026-12-18 makes About Us the sole exception: render all six sections on /about/, navigate by anchors, update selection as the document scrolls, keep the shared sidebar on desktop, and use existing nested mobile menu anchors on narrow screens. No change to other modules.
- Use a bounded sidebar width and a flexible main content column; allow long labels to wrap. Never overlap the main content or force document-level horizontal scrolling.
- Client-feedback refinement approved 2026-12-18: at the existing desktop breakpoint (64rem), frame the shared sidebar with a 2px primary-teal border and full-width primary-teal heading with white text. Separate the heading from menu options using 12px white padding and space options 8px apart. Unselected options use soft teal (#E5F0EE), with a stronger teal tint (#CCE2DE) on hover; selected options retain existing primary-teal/white styling. Keep sticky behavior, navigation logic and narrow-screen behavior unchanged. A subsequent owner correction on 2026-12-18 supersedes the 300px grid-width trial: retain the original 13–17rem desktop grid track and main content geometry, end-align the sidebar within that track and increase its width only toward the available outer left margin. Calculate the extra width responsively from viewport surplus and the existing gutter, reserving 1.5rem at the outer edge and capping the extension at 8rem. Keep the right edge of the sidebar and main content unchanged relative to the original layout. No mobile change.
- Persistence across route changes is mandatory; whether the sidebar is sticky during document scrolling remains a visual/interaction decision. If sticky, account for header offset, viewport height, focus visibility and long menus.

## Narrow-screen navigation — mandatory behavior

- Hide/remove the desktop side pane from layout and keyboard/accessibility navigation; give main content the available width. Do not leave a second persistent section selector or blank sidebar gutter.
- The top primary ribbon becomes a compact accessible menu toggle (hamburger/dropdown), with nested expandable groups for About Us, Our Doctors, Services and Gallery. Home and Contact Us are direct destinations.
- Reuse the desktop navigation data and URL targets. Parent section overview links and child expansion controls must be independently operable where an overview exists; expanding a group alone must not inadvertently navigate or discard page state.
- Opening a group reveals its section links in the top menu. The current section and selected child are identifiable visually and programmatically. Selecting any destination closes the menu automatically, updates the route/content and active state, and leaves no menu occupying mobile content space.
- Support keyboard, touch, Escape/dismissal and appropriate focus management. Use semantic navigation and disclosure buttons with accessible names, expanded state and current-page indicators. Hidden menus must not retain focusable descendants. Return focus appropriately on dismissal; after navigation make the new content heading discoverable.
- If the menu exceeds available viewport height, constrain its height to usable space and allow the menu itself to scroll. Keep dismiss controls accessible, account for dynamic browser chrome and safe areas, and restore normal page scrolling on close. Avoid unintended background scroll or inaccessible content.
- Handle resize across the breakpoint without duplicate visible menus, stale scroll locks or focus traps. Do not require a reload.

## Viewport and orientation

The layout must work continuously across supported widths from 320 CSS px upward, not just at a few named devices. The following widths are initial test/design bands, not a mandate for seven separate CSS breakpoints.

| CSS viewport width | Intended behavior |
| --- | --- |
| 320–479 | Compact mobile, collapsed top navigation |
| 480–767 | Large mobile, collapsed top navigation |
| 768–1023 | Tablet/compact navigation; prioritize content width |
| 1024–1279 | Laptop/tablet landscape; sidebar only when content fits |
| 1280–1535 | Standard desktop |
| 1536–1919 | Wide desktop |
| 1920+ | Large/ultrawide, bounded readable content |

Choose a small, centralized set of breakpoints based on actual content fit. A short landscape viewport may still need compact navigation. Device categories are illustrative; viewport and available space determine behavior.

- Support portrait and landscape without orientation lock.
- Resizing or rotating must not reload the document, change the selected route/album/photo unnecessarily, reset unsubmitted contact-form input, or close an expanded viewer solely because its layout changes.
- Adapt open image viewers to the available width and height with aspect ratio preserved and reachable controls; retain viewer position/selection. Menu presentation may close/reset on breakpoint crossing to avoid invalid layout state.
- Preserve browser back/forward behavior, normal scrolling and zoom; no disabled pinch zoom.
- Use a full-width background for global bands where appropriate, with aligned centered content containers. Proposed desktop maximum content width is 1280–1440 CSS px; constrain long prose further. Actual widths remain adjustable after visual testing.

## Layout restrictions

- Natural document flow; use content-driven heights, flexible widths, min-width: 0 where needed for flex/grid items, and wrapping for long content.
- No accidental overlap, clipping, broken wrapping, inaccessible controls or unintended document-level horizontal scrolling. Do not hide defects with blanket overflow:hidden on the root.
- Use absolute/fixed positioning only for justified overlays, sticky navigation, or decorative elements. Establish shared stacking/layering conventions; modal/viewer layers must not conflict with headers/menus.
- Avoid fragile negative-margin layout hacks, duplicated breakpoint systems, hardcoded desktop widths on mobile and unnecessary !important overrides.
- Reserve media space using dimensions/aspect ratios and size images/maps responsively. Keep form fields, errors, long names/URLs and variable CMS content within usable layouts.
- Intentional overlays and locally scrollable content (e.g., genuinely wide data tables) are permissible when accessible and tested.

## Acceptance criteria

1. Wide viewports show the expected persistent sidebar and only the selected section content; selecting a link does not reload the document or remount the shared layout.
2. Narrow viewports show nested navigation in the primary top menu and no separate visible sidebar; selecting a child closes the menu automatically.
3. Direct URLs, overview links, back/forward, active indicators and keyboard/touch navigation are consistent across layouts.
4. Rotating/resizing preserves selected content, form input and open viewer photo, while adapting controls and removing stale menu/focus/scroll-lock state.
5. All representative and intermediate viewport tests in the NFR document pass without accidental overlap, clipping or unintended horizontal document scroll.
6. On ultrawide monitors, text remains readable and the layout is bounded and aligned rather than arbitrarily stretched.
7. The design system and NFR release checks apply to all pages and reused components.

## Decision precedence and deferred details

This ADR finalizes the mobile navigation behavior previously deferred in ADR-002, ADR-004, ADR-005, ADR-006 and ADR-008. Their route/content decisions remain unchanged. Exact CSS breakpoints, sidebar/branding dimensions, desktop sticky behavior, visual treatment, animation timing and framework-specific implementation remain subject to detailed implementation review. The frontend framework remains a separate decision.

Documentation only; no application code, tests or deployment created.
