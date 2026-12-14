# Matrika — Non-Functional Requirements and Engineering Quality Standards

- Status: Accepted engineering requirements; numeric planning targets are initial baselines to validate, not claims of measured performance.
- Date: 2026-12-14
- Scope: Phase 1, all public routes, shared components, CMS integrations and contact submission.
- Related: [Responsive UI architecture](decisions/ADR-010-responsive-ui-architecture.md), [Design system](../design/DESIGN_SYSTEM.md), [CMS strategy](decisions/ADR-003-cms-and-backend-strategy.md), [Contact enquiries](decisions/ADR-007-contact-us-and-enquiry-architecture.md), [Homepage runtime media](decisions/ADR-009-homepage-architecture-and-media-showcase.md).

## 1. Quality policy

The website must feel like a coherent, professional healthcare website rather than a collection of unrelated pages. Responsive behavior, visual stability, accessibility, performance, error handling and maintainability are engineering requirements, not post-launch improvements. SHALL/MUST indicates mandatory behavior; SHOULD indicates a preferred approach; numeric budgets marked targets are initial engineering goals to be evaluated and refined with evidence. Do not claim conformance or release readiness without testing.

## 2. Responsive layout and visual integrity

| ID | Requirement | Verification |
| --- | --- | --- |
| UI-01 | No unintended overlapping, clipped controls, hidden text or document-level horizontal scrolling. | Inspect all routes across viewport matrix, intermediate widths and long content. |
| UI-02 | Use fluid Grid/Flexbox, natural flow, content-driven heights, wrapping, min-width:0 where needed and shared layout constraints. No fragile absolute positioning, arbitrary negative-margin hacks or unnecessary !important overrides. | Code review and resize tests. |
| UI-03 | Reserve media dimensions and stable loading placeholders; responsive images/maps shall fit their containers without distortion. | Load on slow network; check layout shifts and controls. |
| UI-04 | Wide layouts shall use persistent section sidebar; narrow layouts shall merge nested section links into the global top menu and close on selection, per ADR-010. | Mouse, keyboard, touch, direct links and back/forward tests. |
| UI-05 | Resize and orientation change shall not reload the document or reset selected routes, album/viewer selection or unsent form data. Menu state may safely reset on breakpoint change. | Rotate devices and resize during active workflows. |
| UI-06 | Large/ultrawide displays shall have bounded readable content and aligned containers, while global backgrounds may span the screen. | 1920/2560/3440 CSS px tests. |
| UI-07 | Variable CMS content, long names, headings, words/URLs, optional fields, missing photos, empty/large albums and validation messages must remain usable. | Fixture-based stress tests. |
| UI-08 | Intentional overlays must follow shared layering, keep close controls reachable and restore focus/scrolling. No accidental stacking conflict with sticky header or mobile menu. | Open/close viewers and menus; test at small and short viewports. |

No root-level overflow hiding to conceal layout defects. Local scroll containers are acceptable where justified and accessible. Never intentionally disable zoom or lock orientation.

## 3. Interaction and visual consistency

- Reuse global header/footer, shared sidebar, primary menu, forms, buttons, cards, loaders, media viewers and design tokens. Avoid per-page styling overrides unless a documented content requirement justifies them.
- Smooth, restrained transitions without blocking navigation or changing document scroll unexpectedly. Favor transform/opacity for animation when suitable; avoid animating expensive layouts, excessive parallax, flashing and heavy animation dependencies.
- Provide visible hover, active, focus-visible, disabled, loading, success and error states where relevant. Do not rely on hover-only interactions on touchscreens or color alone.
- Respect prefers-reduced-motion; suppress nonessential animation and provide accessible control of rotating media.
- Links should navigate, buttons should perform actions. Use consistent copy, spacing and hierarchy. Do not imply unsupported medical capabilities or appointment confirmation.

## 4. Performance and loading

### Initial targets

| Metric | Target | Measurement |
| --- | --- | --- |
| Largest Contentful Paint (LCP) | <= 2.5 s | 75th percentile field visits, mobile and desktop considered separately |
| Interaction to Next Paint (INP) | <= 200 ms | 75th percentile field visits |
| Cumulative Layout Shift (CLS) | <= 0.1 | 75th percentile field visits |
| Lighthouse mobile performance | >= 90 | Internal lab goal, representative production build/routes, repeat runs and record environment |
| Homepage initial transfer | <= 800 KB | Earlier provisional engineering budget; record cold-cache initial transfer, define observation window and document any third-party/map/media exclusions |
| Cached CMS endpoint response | <= 150 ms | Earlier provisional target; measure warm-cache requests from representative locations, not an SLA |

Core Web Vitals thresholds are Google's good thresholds; field data may not exist before launch or for low traffic. Use lab tests as diagnostics, not as proof of field performance or INP compliance. Lighthouse score varies with device/network and runs. Do not confuse recorded browser onLoad from competitor HAR with LCP or make unsupported competitor speed claims. Report cold and warm results separately.

### Mandatory implementation practices

- Pre-render SEO-critical content and keep core HTML independent of runtime CMS fetches; follow ADR-009 runtime media requirement for homepage photos/reviews.
- Optimize responsive image variants; reserve dimensions; load first hero promptly; progressively load future slides, offscreen images and expanded variants. Avoid eager downloads of all original UHD images or unrelated albums.
- Defer below-fold maps and unnecessary third-party scripts, avoid unnecessary analytics/tracking, use lightweight fonts with appropriate fallback and loading behavior, minimize JS/CSS and unnecessary dependencies. Avoid loading every page's media during link prefetch.
- Cache runtime metadata and versioned image responses; handle upstream timeout, quota, cache misses, stale/empty data and image failure. No secret leakage or arbitrary public proxy.
- Use production builds for performance validation, include representative Indian mobile connections/devices, measure actual payloads, request counts, rendering and interaction. Track regressions against an initial baseline.
- Exact JS/CSS/image budgets, cache TTLs, provider-specific limits and tooling are deferred until implementation and proof of concept.

References: [Web Vitals](https://web.dev/articles/vitals), [Lighthouse performance scoring](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring).

## 5. Accessibility

Target WCAG 2.2 Level AA for all public pages and workflows. The following is a baseline, not an exhaustive WCAG checklist or a conformance claim.

- Semantic HTML, meaningful page titles, heading hierarchy, landmarks, skip-to-content link, descriptive links and accessible names for icon-only controls. Use native controls where suitable.
- Normal text contrast >= 4.5:1; qualifying large text >= 3:1; meaningful non-text controls and graphical indicators >= 3:1 where applicable. Check real rendered states using the palette's contrast guidance; brand colors are not automatically suitable for text.
- Keyboard-operable navigation, disclosures, form, carousel and image viewer. Visible focus, logical order, focus not obscured by sticky controls, and no unintended traps. Manage modal focus and restore it on close; hidden menus must not remain keyboard-accessible.
- Touch target design goal >= 44 x 44 CSS px where practical; at minimum meet WCAG 2.2 AA target-size criteria (24 x 24 CSS px or applicable spacing/other exceptions). No hover-only features; adequate spacing.
- Informative image alt text; decorative images have empty alt. Provide an accessible equivalent for review screenshots containing text, subject to permission/privacy safeguards. Maps have descriptive titles and a usable directions link.
- Forms have persistent labels, appropriate autocomplete/input types, accessible required/error indications, useful instructions and feedback. Announce asynchronous status changes appropriately without intrusive repeated announcements.
- Support 200% text resize and reflow at 320 CSS px (including 400% zoom from a 1280 CSS px viewport where applicable); no intentional zoom restrictions. Exceptions for genuinely two-dimensional content must remain usable.
- Respect reduced motion; carousel pause/resume and manual controls required; no flashing or unexpected focus changes. Preserve readable content during rotation.
- Test keyboard, screen reader, zoom, contrast and touch manually in addition to automated accessibility checks. Automated checks alone cannot establish conformance.

References: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Understanding target size minimum](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum.html).

## 6. Reliability and graceful degradation

Every dynamic component shall have appropriate loading, success, empty and failure states. Maintain stable dimensions where feasible; don't use endless spinners, misleading content, raw upstream errors, stack traces, broken image placeholders or blank screens.

| Scenario | Expected result |
| --- | --- |
| Slow CMS | Render static shell/core content; stable local loading state; bounded timeout. |
| CMS unavailable | Safe last-known-good approved content where available, otherwise clear fallback and retry if useful. |
| Empty image folder | Friendly empty state; no broken controls; one image does not require autoplay. |
| Individual image failure | Accessible fallback and continue browsing unaffected items. |
| Map unavailable | Address and verified directions link remain available. |
| Contact write pending | Loading state; prevent accidental duplicate clicks; retain form input. |
| Contact write failure | Clear actionable error; preserve input where practical; never claim success. |
| Contact write success | Confirm only after persistence in private sheet. |
| Invalid/unknown route | Useful not-found page with navigation; no broken shared layout. |

Validate input and CMS data, use bounded retries and timeouts, avoid repeated requests on rerender, and isolate component failures. Design duplicate-submission/retry behavior explicitly. Follow ADR-003/007/009 for security, private enquiry storage, permissions, safe rendering, quota and urgent media removal; no confidential patient information in public CMS. Do not log secrets or sensitive enquiry contents. Plan basic error/uptime monitoring and quota checks without unnecessarily collecting visitor data.

## 7. Compatibility and responsive test matrix

Support current stable and reasonably recent Chrome, Edge, Firefox and Safari on desktop; Android Chrome and iOS Safari are required mobile targets. Samsung Internet is recommended. Exact minimum supported versions will be recorded before release based on actual test coverage; Internet Explorer is out of scope.

| Viewport (CSS px) | Representative test |
| --- | --- |
| 320 x 568 | Small phone |
| 360 x 800 | Android phone |
| 390 x 844 | Standard iPhone |
| 430 x 932 | Large phone |
| 844 x 390 | Phone landscape |
| 768 x 1024 | Tablet portrait |
| 1024 x 768 | Tablet landscape |
| 1366 x 768 | Laptop |
| 1440 x 900 | Laptop/desktop |
| 1920 x 1080 | Full HD monitor |
| 2560 x 1440 | Wide monitor |
| 3440 x 1440 | Ultrawide monitor |

These are test viewports, not hardcoded layouts or exhaustive device coverage. Test intermediate widths, breakpoint +/- 1 px, short viewport heights, orientation changes, zoom, browser chrome/safe-area effects, variable content, slow/offline/error scenarios and cold/warm caches. Verify real Android and iOS devices in addition to emulation. Desktop browser screenshots alone are insufficient.

Recommended automation: Playwright (or equivalent) for route/navigation/form/viewer tests and responsive visual regression snapshots, plus accessibility scanning and performance tooling. Exact testing toolchain remains unapproved. Use synthetic enquiry data and separate test sheets; do not send fake submissions to the live hospital register. Record browser/version, viewport, route, build and results; review visual diffs rather than blindly updating baselines.

## 8. Release gate and verification checklist

All major routes, representative nested detail routes and shared components must be tested; cover all published routes for link/status/basic rendering checks. Mandatory failures block release until resolved. For provisional performance targets, document measurements, deviations, remediation and explicit approval before release; do not label untested requirements as passed.

- [ ] No accidental overlaps, clipping, inaccessible controls or unintended horizontal document scrolling.
- [ ] Responsive headers, footers, sidebars, nested menu and active states consistent.
- [ ] Desktop sidebar stays mounted during internal navigation; mobile nested menu closes after destination selection.
- [ ] Direct URLs, browser back/forward and route-specific content/metadata correct.
- [ ] Rotation/resize preserve selected content, viewer photo and unsent form input.
- [ ] Images preserve aspect ratios; gallery and homepage viewer arrows/close work; autoplay pause/reduced motion work.
- [ ] Loading, empty, error and slow-network states handled; no unexplained console errors or failed first-party requests.
- [ ] Keyboard, focus, screen reader, contrast, touch, text resize and reflow checked.
- [ ] Contact form validation, failed write, successful test-sheet persistence and duplicate-submit handling verified; private data and credentials not exposed.
- [ ] CMS runtime media add/delete/replace behavior verified without rebuild where required; cache/fallback behavior tested.
- [ ] Performance targets evaluated on representative production builds, cold and warm.
- [ ] Browser matrix, intermediate widths and real Android/iOS checks completed.
- [ ] All public contact, directions, social and policy links verified; no fake or placeholder content.
- [ ] Release evidence and known limitations recorded and reviewed.

## 9. Open implementation choices

Exact breakpoints, component dimensions, animation durations, font family, test toolchain, supported version floor, detailed performance budgets, cache policy and monitoring tools are to be refined during implementation. The requirements above are accepted; adjustable numeric targets are initial baselines. No application code or tests have been created or executed by this documentation.
