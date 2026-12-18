# ADR-006: Gallery Page Architecture

- Status: Accepted
- Date: 2026-12-14
- Scope: Phase 1 Gallery navigation and image-viewing experience
- Related: [ADR-003](ADR-003-cms-and-backend-strategy.md), [ADR-004](ADR-004-about-us-page-architecture.md), [ADR-005](ADR-005-services-page-architecture.md), [ADR-010](ADR-010-responsive-ui-architecture.md)

## Context

Matrika's Gallery should organize photographs by event or album, using the same persistent side-navigation pattern as About Us and Services. Visitors should be able to browse thumbnails and inspect individual photographs in a dedicated expanded viewing experience without leaving the selected album.

## Accepted decision

- Use a shared Gallery layout with a persistent side pane listing published event/album names.
- Selecting an event replaces only the main content area with that event's photographs and highlights the selected navigation item. Keep the sidebar and shared layout mounted during internal navigation, without a full document reload.
- Use one reusable album presentation rather than a separate hand-maintained page implementation per event. Do not display all albums' photographs in a single long page.
- Give each published album an independent, shareable route with appropriate pre-rendered content, metadata and crawlable links. Support direct URL entry, refresh and browser back/forward.
- Reuse the common side-navigation layout and consistent responsive navigation, styling and transition behavior established for other sections. On narrow screens, remove the desktop sidebar and place album links in the global primary navigation's nested menu, which closes automatically after selection, as required by ADR-010.
- Generate the event navigation and album routes from approved Google Drive/Sheets CMS content. New albums should normally require adding approved content and rebuilding, not writing a new page component or manually modifying the sidebar.

## Mandatory image-viewing experience

- Display the selected album's photographs as thumbnails in the main content area, using a responsive gallery grid.
- Clicking or tapping any thumbnail must open an expanded, dedicated image viewer showing that exact photograph at a useful viewing size and preserving its aspect ratio. A thumbnail-only gallery or a link that merely downloads an image does not satisfy this requirement.
- Provide clearly visible Previous and Next arrow controls to move through photographs in the current album without closing the viewer or returning to the thumbnail grid.
- Keep the viewer scoped to the selected album and preserve its photo ordering.
- Provide a clear close/back action that returns the visitor to the same album thumbnail view.
- Ensure the experience works on desktop and mobile and supports accessible controls and keyboard interaction. Mobile swipe, fullscreen mode, image count, zoom, wraparound behavior and detailed animation are potential enhancements, not finalized requirements.

The expanded viewer is a required user experience, not a commitment to a specific technical approach. The exact presentation (lightbox, modal or another suitable viewer), library, component architecture, image-loading mechanism and interaction details will be discussed and approved later.

## Initial route inventory

Illustrative initial routes from the requirements discussion; verify exact event names, approved content and stable slugs before publication.

| Page | Route |
| --- | --- |
| Gallery entry | /gallery |
| 35 Years of Healthcare | /gallery/35-years |
| Diwali 2026 — Rangoli | /gallery/diwali-2026 |
| Patient Stories | /gallery/patient-stories |
| Future approved albums | /gallery/[eventId] |

Owner-approved 2026-12-15: Gallery entry is an album overview with introduction, stacked event sections, three preview images on wider screens and one on phones, and View All links. Detail pages display every supported direct file in the configured album folder, three columns on desktop, two on tablet, one on phones. The shared viewer supports album-scoped arrows, keyboard and horizontal touch swipe. Optional filename-keyed photo story/caption and alt text are stored in JSON; no caption is displayed when absent. All detail routes share navigation and one reusable album presentation.

## CMS, performance and publication safeguards

- Use Google Drive and Google Sheets as the content source under ADR-003. An event dataset with stable identifiers, names, media references, display order and publication status is the proposed direction; exact folder structure and schema remain deferred.
- Keep the core album page independently renderable; optimize thumbnail delivery and load larger images when needed for viewing. Avoid eagerly downloading all full-size photographs or photographs from unrelated albums. Exact image processing, caching, CDN delivery and build-time/runtime split are implementation decisions for later discussion.
- Publish only institution-approved images. Patient photographs and stories must have appropriate publication consent, including guardian authorization where applicable. Keep unapproved and confidential material outside the publicly readable CMS; review photographs for sensitive information before publication.
- Provide meaningful alternative text for informative images and accessible labels for viewer controls.

## Acceptance criteria

1. Selecting an event updates the selected album, active navigation item and route without remounting the shared sidebar or reloading the full document.
2. The main content area displays thumbnails belonging to the selected album only.
3. Selecting any thumbnail opens the viewer at the corresponding photograph.
4. Previous and Next arrows navigate between photographs of that album while the viewer remains open.
5. Closing the viewer returns to the same album thumbnail view.
6. The gallery works on desktop and mobile; direct album URLs and browser navigation work correctly.
7. Adding an approved album and rebuilding generates its route and side-navigation entry without a new page implementation.

## Deferred

Local implementation: JSON album dataset points to public/media/gallery folders; build-time filesystem discovery filters supported files and sorts naturally. Adding photos requires only a Git commit/push and static rebuild, not code changes or a per-image record. Final Google Drive integration, approved images, consent, separate optimized thumbnail generation and caching strategy remain open.

2026-12-15 implementation: local folder-driven overview and three albums, shared viewer with optional captions and swipe, 18 clearly marked sample illustrations, regression tests. Production content and browser verification pending.
