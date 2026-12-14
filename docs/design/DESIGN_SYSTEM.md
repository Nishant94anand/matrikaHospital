# Matrika — Design System and UI Engineering Standards

- Status: Accepted design-system approach; numerical tokens below are adjustable initial implementation baselines.
- Date: 2026-12-14
- Scope: All Phase 1 pages and reusable UI components.
- Related: [Color palette](COLOR_PALETTE.md), [Global layout](../engineering/decisions/ADR-008-global-layout-header-footer.md), [Responsive UI](../engineering/decisions/ADR-010-responsive-ui-architecture.md), [NFRs](../engineering/NON_FUNCTIONAL_REQUIREMENTS.md).

## 1. Design principles

Calm, refined, welcoming institutional healthcare aesthetic; strong readability, generous but purposeful white space, consistent alignment and restrained motion. Avoid visual clutter, unnecessary ornament, oversized headers, unrelated saturated palettes, template-like plugin styling and arbitrary component-specific overrides. Authentic approved institutional imagery is preferred to stock representations of the hospital.

Centralize semantic design tokens and common components. Implement them through a shared theme/CSS variables and the selected styling framework when approved. Do not duplicate independent desktop/mobile design systems. The underlying colors, spacing and component behavior must be consistent even when layout and navigation presentation change.

## 2. Color and brand

[COLOR_PALETTE.md](COLOR_PALETTE.md) is the authoritative palette and contrast reference. Do not create an independent second palette. Representative tokens:

| Token | Initial value | Usage |
| --- | --- | --- |
| brand-teal | #70ADAD | Decorative logo-derived accents |
| brand-lavender | #9788A9 | Decorative secondary accents |
| primary | #326D6B | Main navigation, buttons, active states, links |
| primary-hover | #285957 | Hover/pressed, deep teal footer |
| secondary | #665573 | Dark lavender text or secondary controls |
| surface | #FFFFFF | Main content, logo background |
| background | #F8FAF9 | Neutral page background |
| surface-teal | #F2F8F7 | Soft section highlight |
| surface-lavender | #F5F2F8 | Soft secondary section highlight |
| text | #263C3B | Main text |
| text-muted | #526563 | Supporting text |

All remaining semantic tokens (control boundaries, borders, focus, error and on-primary) are defined in the palette document. Its initial sampled colors remain subject to institutional visual review. Preserve logo artwork and proportions. Use darker functional colors for text and controls; lighter brand colors are decorative, not automatically accessible. Validate contrast in all states, including overlays and images. Do not communicate current selection, errors or required fields by color alone.

## 3. Typography and spacing

- Use one coherent font family or a small, complementary set, with suitable system fallbacks. Exact font selection is deferred; prioritize readability and performance. Avoid unnecessary external font requests and excessive weights.
- Use a semantic heading hierarchy, one clear page-level H1 as a design baseline, then H2/H3 for sections/subsections. Do not choose HTML heading levels merely for visual size.
- Proposed type scale: captions 14 px (12 px only for suitable secondary metadata after accessibility review), body 16 px, H3 20 px, H2 24–28 px, H1 32–40 px depending on viewport. Use rem-based/fluid units rather than locking text to pixels; allow enlargement and wrapping.
- Proposed body line-height 1.5–1.7; use proportionate heading line-height and constrain long prose to roughly 60–75 characters per line where practical. Test long labels, names and paragraphs.
- Initial spacing scale in equivalent CSS px: 4, 8, 12, 16, 24, 32, 48, 64. Use shared gap/padding tokens, not arbitrary one-off values. Narrow viewports may use smaller spacing while preserving touch targets.
- Proposed container width 1280–1440 CSS px on wide displays; smaller fluid widths and gutters on other screens. Use aligned inner containers across header, content and footer. Exact max-width, sidebar width, gutters and breakpoints remain tunable.
- Proposed radius/shadow direction: restrained small/medium rounded corners and subtle elevation only where useful. Exact radii, shadows, border widths and font weights remain open.

## 4. Reusable component contracts

| Component | Consistency requirement |
| --- | --- |
| Global shell/header | Original logo left, centered tagline and right contact details on desktop; compact responsive branding on mobile. |
| Primary navigation | Consistent dark teal ribbon, active states and accessible responsive top menu; nested mobile section links auto-close after selection. |
| Section navigation layout | Same desktop sidebar structure for About Us, Doctors, Services and Gallery, derived from shared route data; no extra sidebar on mobile. |
| Page/section headings | Clear hierarchy, consistent alignment and spacing; no accidental truncation. |
| Buttons and links | Primary/secondary/quiet variants; consistent sizing, focus, hover, pressed, disabled and loading states; real semantic actions. |
| Cards | Predictable padding, borders and media placement; content-driven height; no clipped variable content. |
| Form controls | Persistent labels, accessible errors/hints, mobile-friendly input types, visible focus and submission feedback. |
| Media grids/carousels | Reserved aspect-ratio area, responsive thumbnails/variants, no distortion, accessible arrows/pause where required. |
| Expanded image viewer | Shared Gallery/homepage/testimonial experience; selected image preserved, previous/next and close actions, accessible modal focus/scroll handling when applicable. |
| Status and loading components | Consistent local loading, empty, error, retry and success presentations; stable space and clear feedback. |
| Map embed | Responsive container, descriptive title and verified directions fallback. |
| Global footer | Shared identity, navigation/contact/social links, responsive stacking; always follows page content. |

Component and file names are illustrative; do not interpret this as application code or a specific framework approval. Page-specific content layouts may extend shared primitives rather than forcing every page into identical cards.

## 5. Interactive state and motion

Define reusable default, hover, focus-visible, active/pressed, selected/current, disabled, loading and error states as applicable. Use labels, icons, underlines or other meaningful non-color cues. Focus must be visible on light/dark surfaces and not obscured by sticky navigation. No touch interaction may depend on hover.

Initial motion tokens (adjustable after testing):

| Interaction | Proposed duration | Behavior |
| --- | --- | --- |
| Button hover/press | 120 ms | Subtle color/opacity |
| Sidebar selected-state change | 150 ms | Clear highlight |
| Route content transition | 200 ms | Restrained fade without full reload |
| Mobile menu expansion/dismissal | 250 ms | Controlled, no overflow or stale focus |
| Hero crossfade | 400 ms | Smooth replacement; stable frame |

These are transition durations, not autoplay intervals. Carousel interval and viewer animation details remain separate choices under ADR-009 and ADR-006. Use CSS-based motion where practical; favor opacity/transform and avoid expensive animation dependencies, parallax, bounce, flashing and animation that delays interaction. Respect reduced-motion preferences; suppress or shorten nonessential transitions and keep autoplay under user control.

## 6. Responsive and layering conventions

- Mobile-first fluid layout; use centralized breakpoints based on actual content fit. No separate duplicated navigation dataset, fixed desktop widths on mobile or orientation lock.
- Keep content readable on 320 CSS px and ultrawide screens. Allow natural wrapping and content-driven heights. Do not hide layout defects with root overflow clipping.
- Use a centralized semantic stacking order: base content, justified sticky navigation, menu/popover, viewer/modal, and transient status where needed. Exact numeric z-index values are implementation details. Overlays must never obscure their own dismissal controls or leave hidden elements keyboard-focusable.
- Support safe-area insets and dynamic viewport height for compact menus and viewers. Restore focus and normal scrolling when dismissed.
- Responsive maps/media must reserve dimensions, preserve proportions where required, and never overflow. Use intentional cropping only when suitable for a thumbnail/hero; expanded photographs and review text must remain viewable without distortion.
- Mobile footer and content groups can stack or use accessible disclosures; do not hide essential links or contact information.

## 7. Design review and release checks

- Compare page layouts against ADR-008 and ADR-010, including compact desktop header and mobile nested-menu behavior.
- Verify all common component states and content lengths at the NFR viewport/browser matrix; test both portrait and landscape and intermediate widths.
- Inspect hierarchy, alignment, typography, spacing, color contrast, focus visibility, touch targets, image fit and loading/error states. Use real approved content or clearly labeled synthetic fixtures.
- Check consistency of every route, not only homepage. Use visual regression screenshots and manual review where appropriate.
- Record and resolve visual defects before release under the NFR quality gates.

## 8. Deferred design choices

Exact font family, type/spacing refinements, radii, shadows, container/sidebar widths, responsive breakpoints, sticky behavior, detailed motion curves/timings, icon library, individual page polish and visual approval remain open. These choices must respect the accepted requirements; updates should be documented in the shared system rather than scattered as unrelated overrides.

Documentation only; no CSS, component code, theme configuration or tests are created.
