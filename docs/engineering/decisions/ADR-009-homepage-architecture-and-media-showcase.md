# ADR-009: Homepage Architecture and Media Showcase

- Status: Accepted
- Date: 2026-12-14
- Scope: Phase 1 homepage layout, user experience and runtime-managed homepage media
- Related: [ADR-003](ADR-003-cms-and-backend-strategy.md), [ADR-006](ADR-006-gallery-page-architecture.md), [ADR-008](ADR-008-global-layout-header-footer.md)

## Context

The homepage is Matrika's primary landing page. The agreed design follows the draft website requirements: hospital and patient photographs, Google Maps location, and curated Google review screenshots. The institution must be able to update homepage photographs and testimonials by managing Google Drive folders, without code changes, a website rebuild or manual deployment. The earlier build-time media fetching proposal is superseded for this homepage use case.

## Accepted layout and user experience

Provide the homepage at / using the compact global branding header, primary navigation ribbon and global footer defined in ADR-008. Do not use a section side-navigation pane on the homepage.

The main content has three sections in this order:

1. Hero photo carousel, immediately below the primary navigation.
2. Find Us: interactive Google Maps and hospital location information.
3. Testimonials: curated Google review screenshots.

Keep the landing page clean, professional, responsive and consistent with the approved Matrika palette. No additional major homepage sections are required at this stage.

## Hero photo carousel

- Display exactly one photograph at a time, in a prominent wide showcase.
- Automatically advance through all eligible photographs from the configured Drive folder at a configurable interval. Use a smooth, restrained transition and repeat the sequence.
- Provide Previous/Next arrows, slide indicators and an accessible pause/resume control; manual navigation must work independently of autoplay.
- Clicking or tapping the current photograph opens an expanded viewer at that exact photograph, preserving its aspect ratio. Reuse the Gallery viewer experience defined in ADR-006, with Previous/Next arrow controls and a close action returning to the carousel.
- Pause autoplay while the expanded viewer is open; do not move the selected image unexpectedly. Respect reduced-motion preferences and provide accessible keyboard/touch controls.
- Use a responsive, stable image display area to minimize layout shifts; do not distort photos. A wide desktop presentation and less wide mobile presentation are the design direction.
- Owner-approved playback UI refinement (2026-12-15): remove the visible caption and Play/Pause button; center pagination dots, pause on mouse hover and resume on leave. Touch users retain autoplay and manual navigation; keyboard focus pauses until blur, reduced-motion preference and expanded-viewer pause remain. Review persistent pause accessibility under WCAG 2.2.2 before production.
- Owner-approved refinement (2026-12-15): 2.5-second rotation with a smooth 550ms crossfade, preserving pause/reduced-motion and decode-before-display behavior. Preserve the full image using contain sizing; wide desktop frame, responsive stable narrow-screen frame based on the first image's aspect ratio (bounded 4:3–2.4:1). Mixed aspect ratios may leave neutral space. Dedicated mobile crops are optional, not required. Mobile hero swipe is an enhancement to evaluate.

The draft's indicative photograph counts (5–6 good UHD photographs and 4–5 photographs with patients) are content guidance, not a hardcoded limit or requirement to publish identifiable patient photographs.

## Find Us — hospital location

- Embed an interactive Google Map for the institution's verified location, below the hero carousel.
- Display approved location/address details and an accessible Get Directions/Open Google Maps link.
- Prefer a standard Maps iframe embed rather than an unnecessary custom mapping application. The exact embed URL and configuration must be verified.
- Defer loading the map until needed so that third-party map resources do not unnecessarily compete with initial hero loading. Provide a usable directions link if the embed is unavailable.
- Use shared institutional settings for contact/location details, consistent with ADR-008 and ADR-007.

## Testimonials

- Display institution-approved screenshots of Google reviews from a separate configured Drive folder, below the map section. Do not fabricate reviews, ratings or patient experiences.
- Use a responsive screenshot-card carousel with manual Previous/Next navigation and expanded viewing on click/tap. Reuse the shared image viewer where appropriate; make review screenshots readable without distortion or cropping important text.
- Owner clarification (2026-12-15): show one screenshot on mobile (<40rem), three on desktop (64rem+), with two as the intermediate tablet layout. Retain horizontal touch/trackpad scrolling and snap-to-card, Previous/Next buttons when additional screenshots exist, and click/tap-to-expand on all screen sizes. Prefer manual navigation so visitors can read at their own pace.
- Include a link to the verified Google review listing so users can see more reviews. This is a curated set, not a live review feed or a representation of all reviews.
- The draft's 3–4 screenshots are indicative initial content, not a hardcoded limit.
- Before publishing, verify applicable Google terms, permissions and appropriate reviewer/patient consent. Redact sensitive information when appropriate. If screenshots cannot be published with suitable rights and privacy safeguards, defer their publication and seek an approved alternative.

## Accepted runtime media CMS workflow

- Use Google Drive as the source of truth for homepage photographs and testimonial screenshots under ADR-003.
- Maintain centralized server-side CMS constants/configuration for the approved root/folder identifiers, folder names or paths, and any exact filenames needed for named assets. The exact file structure and configuration symbols are illustrative and will be finalized during implementation. Keep API keys in environment secrets, not the constants file.
- Configure separate source folders for hero photographs and review screenshots. Prefer stable Drive folder IDs, or resolve configured folder names within an explicitly scoped parent folder. Do not rely on global name uniqueness.
- At runtime, discover all supported, approved image files directly within each configured folder; ignore trashed, unsupported and unrelated files. Handle pagination and use deterministic ordering (e.g., filename numeric prefixes with a stable tie-breaker). No individual spreadsheet record is required for each homepage image.
- Support exact filename lookup within a configured folder for named media assets: when staff replace a file with a new file of the same name, resolve its current ID/version rather than permanently hardcoding the old ID. Handle ambiguous duplicate filenames/folder names explicitly rather than silently selecting an arbitrary match.
- Staff can add, remove, rename or replace approved media in Drive. The live website discovers changes at the next successful runtime metadata refresh, without a rebuild or deployment. Changes are not guaranteed to appear instantly or on an already-open page until it refreshes its media list.
- This decision applies specifically to homepage media; static page generation and SEO-critical textual content under existing ADRs remain unchanged. Reuse the runtime media provider for existing albums and other named media assets where subsequently approved; new statically generated doctor/service/album routes still require a build.

## Runtime delivery and performance requirements

Use the accepted serverless proxy (ADR-003) and a hosting-independent media provider. The browser must not receive Google API keys or have to enumerate Drive folders directly.

Conceptual flow:
Browser -> purpose-specific media manifest endpoint -> short-lived metadata cache -> configured Google Drive folder.
Browser -> authorized-scope media delivery endpoint/CDN -> versioned image cache -> Drive source on cache miss.

- Separate short-lived metadata caching (file identity, name, version, order) from longer-lived image-byte caching. Cache expiry and revalidation must allow staff changes to become visible.
- Use versioned media URLs/cache keys derived from stable file identity and a reliable content revision marker, plus image variant where applicable. Replacement with a different file ID and in-place content changes must invalidate the relevant cached representation.
- Serve appropriately sized and compressed responsive image variants where feasible. Do not eagerly transfer every UHD original to the browser. Load the first hero image promptly, preload only the next image when appropriate, and progressively load further images. Load larger viewing variants on demand and defer offscreen testimonial media.
- Preserve an empty/loading/error state for each media section. On temporary upstream failure, use safe last-known-good content when available, or a graceful fallback; the rest of the homepage must remain usable. Empty folders must not break the page; one-image folders need no autoplay.
- Restrict media resolution and serving to approved configured public CMS folders. Do not expose a generic arbitrary-file or arbitrary-URL proxy. Validate supported file types, sizes and upstream responses; apply timeouts, quota/abuse controls and suitable caching.
- Remove deleted/replaced assets from the refreshed manifest. Previously cached or downloaded copies can remain accessible until expiration or purge; plan an explicit urgent-removal procedure for sensitive or withdrawn images.
- Only institution-approved public material belongs in these folders. Patient images require appropriate publication consent (guardian authorization where applicable); remove sensitive metadata or identifying details as appropriate. Never store private patient material in the public CMS.
- Maintain provider portability by isolating hosting-specific caching and image transformations from core CMS logic.

Proposed optimization defaults are a roughly five-minute metadata TTL, longer versioned image caching (illustratively 24 hours), and on-demand optimized image variants. Exact cache durations, browser cache behavior, invalidation and image-processing implementation remain open. Cloudflare image transformations are a candidate, subject to a proof of concept, compatibility, quota and cost review; do not assume free-tier availability or runtime transformation success. Verify actual cold/warm-cache performance and mobile loading before launch.

## Acceptance criteria

1. / renders the shared global header/navigation/footer, with hero photos, map and testimonials in the agreed order and no side pane.
2. Hero shows one photo at a time and automatically rotates; manual arrows/indicators and automatic hover/focus pause-resume work.
3. Clicking a hero photo opens that image in an expanded viewer; arrows navigate the current collection, and closing returns to the homepage without a full reload.
4. Map is interactive when available, with a working verified directions link.
5. Testimonials display approved Drive-sourced review screenshots with manual browsing and expanded viewing.
6. Adding, deleting or replacing an eligible image in a configured homepage folder changes the live media list or image after successful runtime refresh, without any application rebuild or redeployment. Named asset replacement resolves the current file identity/version.
7. Initial loading does not eagerly download all full-resolution images; responsive layouts and fallback states work on desktop and mobile.
8. Google credentials and unapproved content are not exposed; media endpoints are scoped to approved sources.

## Deferred

Exact visual dimensions, carousel timing and animation, default card counts, folder IDs and names, final media ordering convention, configuration schema, image viewer/carousel library, media endpoint design, refresh behavior for already-open sessions, cache TTLs, image resizing/compression and delivery technology, urgent purge mechanism, verified maps/reviews URLs and approved media assets will be finalized separately.

Documentation only; no application code, CMS folder configuration, credentials, photographs or deployment changes were made.
