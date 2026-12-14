# Matrika — Website Color Palette

- Date: 2026-12-14
- Scope: Phase 1 visual identity; reusable for subsequent phases.
- Status: Logo-consistency requirement accepted; exact website tokens below are the initial designer-proposed implementation baseline, subject to stakeholder visual review.
- Source: project-provided MatrikaLogo.webp (374 × 267 px, RGB). Krishna Hospital is a competitor reference only, not a source of Matrika brand styling.

## 1. Brand requirement

The whole website must feel consistent with the existing Matrika logo. Use a calm, refined, welcoming healthcare aesthetic built around muted teal, soft lavender and white. Do not introduce loud red, saturated blues, neon colors or unrelated decorative color families. Preserve the original logo artwork, proportions and colors. Use it on white or an approved compatible background; do not recolor it to match individual sections.

## 2. Logo-derived colors

Representative RGB values were extracted from the dominant pixels in the uploaded raster image, excluding the white background and separating teal and lavender pixels. Because the source is a compressed raster, these are representative sampled values, not official vector brand specifications.

| Brand color | Hex | RGB | Source |
| --- | --- | --- | --- |
| Matrika Teal | #70ADAD | 112, 173, 173 | Most frequent teal-family pixel; lotus petals |
| Matrika Lavender | #9788A9 | 151, 136, 169 | Most frequent lavender-family pixel; circular element |
| White | #FFFFFF | 255, 255, 255 | Background |

The remaining colors are deliberately derived/coordinated UI colors, not additional colors extracted from the logo.

## 3. Design tokens

Use semantic color tokens as the single source of truth during implementation. Token names are framework-neutral; map them to CSS variables and, if selected, the styling framework theme. Do not scatter hard-coded hex values throughout components.

| Token | Hex | Intended use |
| --- | --- | --- |
| brand-teal | #70ADAD | Brand motifs, decorative accents, non-essential illustrations |
| brand-lavender | #9788A9 | Small secondary decorative accents |
| primary | #326D6B | Main buttons, text links, active navigation, important icons on light surfaces |
| primary-hover | #285957 | Primary button hover/pressed state, deep teal headings, optional dark footer |
| secondary | #665573 | Secondary action outlines, labels and accents requiring contrast |
| surface | #FFFFFF | Main content, navigation, cards, logo background |
| background | #F8FAF9 | Subtle neutral page or alternating section background |
| surface-teal | #F2F8F7 | Soft teal feature sections and highlighted cards |
| surface-lavender | #F5F2F8 | Soft lavender sections, restrained secondary highlights |
| text | #263C3B | Primary body copy and headings |
| text-muted | #526563 | Secondary copy, captions and helper text on light surfaces |
| on-primary | #FFFFFF | Text and icons on dark primary/hover backgrounds |
| border-subtle | #DCE8E6 | Decorative separators and card borders only |
| border-control | #718B89 | Meaningful form/control outlines on white or soft teal |
| focus | #326D6B | Visible focus outline on light backgrounds; use white on dark surfaces with sufficient contrast |
| error | #A43737 | Error text/icon on white only; semantic exception, not brand decoration |

## 4. Color application

- Keep white/off-white dominant: approximately 70–80% of visual surfaces, 15–25% teal-family treatments, and up to 10% lavender-family accents. This is a flexible composition guide, not a strict pixel quota.
- Header: white surface and original logo; dark body/nav text; active links and actions in dark teal. Footer can use deep teal with white text or a light treatment.
- Hero: light or white base with subtle teal/lavender treatment and clear foreground text; any photograph overlay must preserve contrast.
- Service cards and doctor profiles: white/light surfaces, dark headings, muted text, restrained teal accents; lavender as an occasional secondary visual accent, not a competing dominant color.
- Primary CTA: primary background with white label; hover/pressed uses primary-hover. Secondary CTA: white or light surface, dark teal or deep lavender text and matching outline.
- Links within body copy: primary color plus underline or another non-color distinction. Focus, active and error states must be visually identifiable without color alone.
- Mobile and desktop share the same tokens; do not create different brand palettes for different devices.
- Avoid heavy gradients, strong saturation, rainbow-colored department cards and excessive colored panels. If a gradient is used at all, keep it within the soft brand tint family and validate foreground contrast.
- Semantic exceptions such as error, emergency, or future status indicators may use appropriate non-brand hues when necessary for clarity/safety; use meaningful text/icon labels too. External logos/photographs need not be recolored. Further status colors are deferred until needed.

## 5. Contrast and accessibility

Target WCAG 2.2 AA: normal text at least 4.5:1, large text at least 3:1; meaningful non-text UI boundaries and graphical information at least 3:1 against adjacent colors where applicable. Do not use color as the sole indicator of state or meaning.

Calculated contrast ratios using WCAG relative luminance in sRGB for opaque, solid color pairs (rounded to two decimals):

| Foreground | Background | Ratio | Use |
| --- | --- | ---: | --- |
| #FFFFFF | #70ADAD | 2.54:1 | Do not use for text |
| #FFFFFF | #9788A9 | 3.28:1 | Fails normal-text AA; avoid as text/background combination |
| #FFFFFF | #326D6B | 5.94:1 | Primary CTA |
| #FFFFFF | #285957 | 7.90:1 | Hover CTA / dark surface |
| #FFFFFF | #665573 | 6.75:1 | Dark lavender treatment |
| #263C3B | #FFFFFF | 11.72:1 | Body |
| #263C3B | #F2F8F7 | 10.91:1 | Teal-tinted section |
| #263C3B | #F5F2F8 | 10.57:1 | Lavender-tinted section |
| #526563 | #FFFFFF | 6.18:1 | Secondary text |
| #526563 | #F8FAF9 | 5.89:1 | Secondary text on off-white |
| #526563 | #F2F8F7 | 5.75:1 | Secondary text on teal tint |
| #526563 | #F5F2F8 | 5.57:1 | Secondary text on lavender tint |
| #326D6B | #F2F8F7 | 5.53:1 | Links/actions on teal tint |
| #326D6B | #F5F2F8 | 5.36:1 | Links/actions on lavender tint |
| #665573 | #F5F2F8 | 6.09:1 | Secondary accent text |
| #718B89 | #FFFFFF | 3.65:1 | Control boundary |
| #718B89 | #F2F8F7 | 3.40:1 | Control boundary |
| #A43737 | #FFFFFF | 6.60:1 | Error text |

Brand teal and lavender are not default foreground text colors or white-label button backgrounds. Avoid normal text directly on brand lavender. Use verified dark-on-light or white-on-dark combinations instead. Decorative borders must not be the only visual boundary of a meaningful control. Verify actual adjacent colors, opacity, focus rings, text over imagery and interactive states during implementation. These calculations are not a claim of full website accessibility compliance.

References: [WCAG 2.2](https://www.w3.org/TR/WCAG22/), [Contrast (Minimum)](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html), [Non-text Contrast](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html).

## 6. Implementation checklist (future)

- Centralize tokens; reuse them across shared components and every page.
- Prefer semantic token names over page-specific color overrides.
- Check all text, links, button states, focus outlines and form controls on their actual backgrounds.
- Review logo placement and palette consistency on mobile and desktop.
- Get visual feedback from the institution; update this document if approved brand guidance or original vector color specifications become available.

Typography, spacing, layout, photography direction, component styling and dark mode are not finalized by this document. No application code or theme configuration is created at this stage.
