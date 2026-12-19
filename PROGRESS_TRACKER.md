# Matrika Website — Development Progress Tracker

**Last updated:** 2026-12-19 (IST)  
**Current phase:** Phase 1 — local JSON-backed static website, deployed online for development review  
**Repository:** [Nishant94anand/matrikaHospital](https://github.com/Nishant94anand/matrikaHospital)  
**Active development branch:** `users/nishant/landing-page-without-drive`  
**Merged baseline:** [PR #1 → main](https://github.com/Nishant94anand/matrikaHospital/pull/1), merged 2026-12-18; development branch retained. Future changes require a new PR.  
**Live development URL:** [https://matrika-hospital-dev.pages.dev/](https://matrika-hospital-dev.pages.dev/)  
**Application baseline before this tracker:** [c66a1f1](https://github.com/Nishant94anand/matrikaHospital/commit/c66a1f154aebd1ec6920ebd41e97a8d34d5a56e4)

## 1. Start here in a new chat/session

This is the living handover document for the Matrika (Manjula Nursing Home) website. It records the implemented state, decisions, known limitations and next work; it does not replace the accepted architecture decision records (ADRs) or institutional content approvals.

- Read this file from the **development branch**, not main. Then read [AGENTS.md](AGENTS.md), [README.md](README.md), the relevant ADRs and actual source files at the latest branch HEAD. Check PR #1 and recent commits before changing anything.
- Continue on `users/nishant/landing-page-without-drive` unless the owner explicitly authorizes a different branch or merge. Do not push to main or publish an official production site without approval.
- Use the simplest maintainable solution satisfying functional and non-functional requirements. Reuse shared components, CSS tokens, content contracts and the provider boundary. Avoid speculative infrastructure or duplicated UI.
- Record meaningful implementation, verification, deployment and decision changes in this tracker after each substantial work item. Distinguish implemented, verified, owner-reported and pending work. Do not mark unapproved content or untested behavior as production-ready.
- The live URL is a **development/stakeholder preview** only. A Cloudflare setting called "Production branch" refers to this Pages project's default deployed branch, not the official hospital production environment.
- Some earlier documents describe the state at their original creation, before deployment or About Us implementation. This tracker records the later implementation status; accepted ADR requirements still apply. Use the current README and this tracker for the live development deployment configuration.

- Before any Phase 1 release work, read the [Phase 1 production launch plan and runbook](docs/engineering/PHASE_1_PRODUCTION_LAUNCH_PLAN.md). It contains the full DEV/PROD setup, CMS gate, content approval, QA, DNS/TLS, SEO, monitoring, cutover, rollback, cost and handover checklists. It is a plan, not authorization to launch.

Suggested new-session prompt:
> Continue the Matrika website project from GitHub branch users/nishant/landing-page-without-drive. Read PROGRESS_TRACKER.md, docs/engineering/PHASE_1_PRODUCTION_LAUNCH_PLAN.md, AGENTS.md, the relevant ADRs and current source before making changes. Keep the existing architecture and work only in the development branch unless I say otherwise. Live dev URL: https://matrika-hospital-dev.pages.dev/.

## Main-to-DEV down-sync — 2026-12-15 (IST)

- Owner explicitly requested down-sync from main into the existing working branch; no DEV-to-main merge. Source main SHA: `cb689442a7e084afc1c4ed5a8015eda6207d6740`; prior DEV SHA: `2708decfda23cdbff22163e09dbcc0fce9cb0584`. Reverse [PR #3](https://github.com/Nishant94anand/matrikaHospital/pull/3) initially had documentation conflicts.
- Conflict resolution: use main's newer accepted Docker local → Render free testing → Hostinger VPS testing → Hostinger production deployment guide; merge that direction into TECH_STACK and ADR-011 while preserving DEV's accepted Phase 2 first-party SQL enquiry/admin scope and Phase 1 direct-contact-only decision. Keep all DEV application files and Phase 1 production runbook.
- Documentation-only merge; no application tests or Cloudflare deployment status verified by the sync itself. Phase 2 provisioning and Phase 1 production launch remain separately gated.

## Production launch planning — 2026-12-15 (IST)

- Owner requested a durable, detailed Phase 1 plan to production in the DEV branch. Recorded in [Phase 1 production launch plan and runbook](docs/engineering/PHASE_1_PRODUCTION_LAUNCH_PLAN.md) ([runbook commit](https://github.com/Nishant94anand/matrikaHospital/commit/311a2defefc85a29ddc9425633291f50eb39a363)).
- Recommended same repository, separate DEV and PROD Pages projects, current working branch vs main, Free static hosting subject to usage limits. Actual official domain/registrar and account ownership remain unconfirmed.
- Accepted CMS integration remains pending; JSON-only release requires explicit approved scope deferral. Production hardening, environment separation, content/policy approvals, QA, DNS/SSL, SEO, monitoring and launch sign-off are pending. Do not mark them complete on the basis of this planning commit.
- No application, main branch, production deployment, DNS or indexing changes authorized or performed by this documentation task. DEV Git-connected builds may trigger on documentation commits; deployment outcome not independently verified.

## Session close — 2026-12-15 (IST)

**Milestone: all six primary website sections implemented for local-content development review.** Owner expressed satisfaction with the website and latest Gallery styling. This is stakeholder feedback, not formal production acceptance or comprehensive test certification.

- Application checkpoint: [4233a78](https://github.com/Nishant94anand/matrikaHospital/commit/4233a78d35402a5162db06bcf647cd5b54761683). At this historical session checkpoint, PR #1 was not yet merged; see the 2026-12-18 baseline below.
- Home, About Us, Our Doctors, Services, Gallery and Contact Us are implemented. Current inventory: 28 configured URLs, including three policy drafts now implemented and the About Us entry/default Journey duplication (27 distinct pages).
- Today's final refinements: stable centered homepage pagination without visible captions or Play/Pause, automatic mouse-hover pause/resume; Gallery folder discovery and optional photo stories, swipe viewer, uniform soft-teal event cards and solid View All links; Contact Us desktop information pane and direct Maps/email/phone/WhatsApp actions.
- Owner reviewed live screens during the session, including Gallery and Contact Us. Exact latest deployed SHA and complete build/postbuild, accessibility and device QA remain unconfirmed independently.
- Next work: approve real imagery and medical/institutional copy, confirm official contacts and map, finish policies, approved Phase 1 editorial CMS integration, staging protection, SEO/performance and production-readiness review. No production launch or merge authorized.
- SEO discussion: static HTML, metadata and crawlable links provide the foundation. Keep DEV noindex/nofollow; before launch evaluate canonical URLs, sitemap, robots.txt, accurate hospital/doctor structured data, Search Console, Google Business Profile, internal cross-links, image optimization and Core Web Vitals. Enable indexing only for approved production content. Rankings are not guaranteed. No SEO implementation changes made in this discussion.
- Phase 2 remains separate: first-party enquiry form, SQL storage and authenticated admin portal, Node.js backend and JSON-style editorial content. No external enquiry processor.

## Client demo baseline — 2026-12-18 (IST)

- Owner reported positive client demo feedback and additional requests to be handled incrementally.
- At explicit owner request, PR #1 merged into main using a normal merge commit, preserving commit history. Main baseline: `ec28da76691d10a98568b50112ae4746d413d203`; reviewed DEV head: `449516c6021966e6806dbde73f6a1d2d21028769`.
- Automatic branch deletion is disabled; existing development branch retained and verified. This handover documentation commit advances DEV from the merged main baseline (fast-forward, no force push), so further client feedback work can continue on the same branch. Open a new PR for future DEV-to-main changes.
- Merged main tree matches the pre-merge DEV tree exactly. No production launch, DNS, CMS or application-code changes made in this step. Deployment/build status remains independently unverified. Client's additional requirements have not yet been specified.

## Client feedback 1 — Desktop navigation dropdowns (2026-12-18)

Owner approved the visual preview and implementation on the retained DEV branch only. Desktop top navigation now offers compact vertical dropdowns at the existing 64rem breakpoint, for About Us, Doctors, Services and Gallery. Parent links retain their landing-page destinations; Home and Contact Us have no children. Existing provider navigation supplies every child, with no new URLs or hardcoded duplicate list. Hover opens, leaving closes unless keyboard focus remains; a separate chevron disclosure supports keyboard and touch laptops, Escape/outside click dismiss, route changes close the panel. Existing teal palette, active state, 160ms opacity animation, zero hover gap, viewport-bounded scrollable overlay and wrapped long names. The original mobile markup/behavior and persistent section sidebar are unchanged. Added static-export assertions for direct links and accessible disclosure controls; actual build, desktop interaction and responsive browser QA pending. ADR-008 updated. Owner requested a new DEV-to-main PR for review, not a merge.

## Client feedback 2 — Desktop sidebar visibility (2026-12-18)

Owner approved the visual mock-up and requested a commit on the same DEV branch. Updated the shared desktop sidebar for About Us, Doctors, Services and Gallery at the existing 64rem/1024px breakpoint only: 2px primary-teal border, solid primary-teal heading with white text, 12px white padding between heading and menu items, 8px gaps, unselected #E5F0EE teal tint with #CCE2DE hover, existing selected primary/white style retained. Sidebar width, sticky position, scroll limits, route handling, markup, top navigation and mobile behavior unchanged. CSS-only application change; no new routes, data or dependencies. Included in existing [PR #4](https://github.com/Nishant94anand/matrikaHospital/pull/4), no merge. Actual build and live visual/device verification pending.

## Client feedback 3 — Single-page About Us (2026-12-18)

Owner approved continuous About Us on both laptop and mobile. All six sections render in existing order at /about/ with one H1 and individual section headings/anchors; original JSON and review notices retained, first image eager and later images lazy. Shared SectionLayout uses scroll mode only on /about; passive rAF-throttled scroll tracking and measured sticky-header offset update the selected desktop sidebar item, including short last-section handling. About Us links in desktop dropdown, mobile nested menu, sidebar and footer Careers use /about/#slug; native anchor navigation preserves direct sharing and browser history. Explicit clicks update the fragment; passive scroll updates selection only, avoiding history churn. Normal document scrolling, existing reduced-motion and sticky-header scroll padding, no extra mobile sidebar. Six original nested routes remain exported as noindex client-side location.replace compatibility pages with native fallback links (static hosting, not HTTP 301). Other modules retain route mode, layout and URLs. 28 exported URLs retained including six compatibility entries; 22 actual content-page URLs. Static-export checks updated; full build and browser QA pending (direct hash, refresh, old URLs, back/forward, sticky offset, final section, mobile menu). Existing PR #4, no merge. ADR-004/010 updated.

## Client feedback refinement — Wider desktop sidebar (2026-12-18)

Owner requested trying a wider left navigation pane. Shared desktop .about-shell grid maximum sidebar width increased from 17rem (272px at default root size) to 18.75rem (300px); minimum 13rem (208px), existing outer container/gutters, sidebar styling, sticky behavior and navigation logic retained. Applies to About Us, Doctors, Services and Gallery at the existing 64rem breakpoint only. Main content remains flexible and may have up to 28px less width; mobile and top navigation unchanged. CSS-only change, included in existing PR #4; no merge. Browser visual verification pending.

## Client feedback correction — Expand sidebar toward left margin only (2026-12-18)

Owner clarified with a laptop screenshot that the prior 300px grid-column trial expanded toward the main content and left excess whitespace on the far left. Superseded that trial: restore the original 13–17rem grid track and right-hand content geometry, end-align the sidebar within its unchanged track, and extend its width only into the available left-side page gutter/outer container margin. Responsive outset uses the viewport/container difference plus existing gutter, reserving 1.5rem at the viewport edge (with allowance for conventional scrollbar width), and is capped at 8rem to avoid an oversized sidebar on ultrawide displays. Main content start, width, gap and right boundary match the pre-trial layout; the sidebar right boundary is restored to its pre-trial position. Desktop only at 64rem and above; phones, top navigation, colors, scroll-spy and sticky behavior unchanged. CSS-only application change in existing PR #4, no merge. Actual rendering and Cloudflare build pending verification.

## Client feedback bug fix — About Us anchor focus outline (2026-12-18)

Owner reported an unwanted rectangular highlight around the destination section after navigating from the desktop top dropdown. The anchored articles have tabindex=-1 for native fragment focus, which can display a browser-default focus outline. Suppress that outline only on the About Us article container itself; retain semantic anchor focus, normal section dividers, sticky-header offset, scroll-spy selection, and visible focus indicators on actual links/buttons. Applies to all About Us anchor entry points on desktop and mobile, with no other layout or behavior changes. CSS-only fix on existing DEV branch/PR #4; live browser confirmation pending.

## Client feedback 4 — Compact footer delivery counter (2026-12-18)

Owner approved a horizontal box (icon left, plain Indian-formatted number and Successful Deliveries label right), bottom-right under contact information on desktop and last before the policy strip on mobile. Dedicated src/content/delivery-counter.json contains startDate 2026-12-17, startValue 30000, timeZone Asia/Kolkata; pure calculateDeliveryCount uses configured Gregorian calendar dates and five per elapsed day, clamped before baseline. Client-only calculation once on initial component load after hydration (or when configuration changes); no automatic refresh while the page stays open. No database, API, persistent storage, visit tracking or daily rebuild. Browser clock determines date. Sample values are illustrative, not verified hospital outcomes. Counter displays in development preview only, with the existing global preview notice explicitly covering sample delivery figures; no approximation symbol or separate estimate text inside box. Before production, replace with institution-verified count or explicitly identified projection and approve publication. Added deterministic date-boundary/year/leap-day tests and static-export placement checks. Executed the pure calculation against nine sample instants in connector runtime, all passed; full repo build, npm tests and live browser QA pending. Existing PR #4; no merge.

## Client feedback 4 refinement — Load-only delivery counter (2026-12-18)

Owner explicitly rejected automatic minute/midnight updates and focus/visibility listeners as unnecessary complexity. DeliveryCounter now calculates on initial component mount after hydration (and only if configuration changes thereafter); reload recalculates using the configured IST date. Remove timers, event listeners and cleanup entirely. JSON, pure calculation, preview publication gate, footer placement and styling unchanged. Owner requires approval before adding nonessential behavior beyond agreed scope. Source inspection confirms no timer or listener remains in the component. Full build and live browser QA pending. Existing PR #4; no merge.

## Client feedback 5A — Delivery celebration modal trial (2026-12-18)

Owner requested a dismissible centre-screen celebration popup for client comparison. Native dialog opens on initial document load in DEV only, uses the existing delivery calculation/configuration and a compact responsive teal design. Close button, Continue and native Escape dismiss it; no timers, storage, auto-dismiss or new calculation logic. Internal client navigation preserves dismissal while the root is mounted; full reload can show it again. Global preview gating and sample-figure notice retained; footer counter unchanged. Independent commit; browser/build verification pending.

## Client feedback bug fix — Preserve celebration dismissal on About Us navigation (2026-12-19)

Owner reported that both celebration trials reappear when navigating from Home to an About Us section after dismissing them. Source inspection identified native cross-document anchor links in the desktop dropdown, mobile submenu and footer Careers entry, which remount the shared root and reset popup state. Replace those links with Next.js Link using the same /about/#slug targets; retain native in-page sidebar anchors, legacy URL compatibility redirects, all existing scroll-spy and content styling, and current popup behavior. The shared URL helper leaves every non-About destination unchanged. No changes to popup components, timers, storage, footer counter or routes. Source checks confirm all three cross-page entry points now use Link; actual navigation, hash positioning, browser history and dismissal persistence require live browser verification. Existing DEV PR #4, no merge.

## 2. Progress at a glance

| Area | Status | Notes |
| --- | --- | --- |
| Requirements and architectural baseline | Recorded | ADR-001 through ADR-011; implementation decisions and remaining open choices below |
| Global header, navigation, footer and responsive shell | Implemented | Shared across pages; full device/browser QA pending |
| Home page | Implemented for development preview | Local placeholder media; contact and map verification pending |
| About Us | Single continuous page implemented for development preview | Six anchored sections, scroll-spy sidebar, mobile menu anchors; six legacy redirects retained |
| Static route generation | Fixed in c66a1f1 | 8 top-level and 19 nested parameter sets checked against navigation; all 6 About Us nested routes included |
| Cloudflare Pages deployment | Live, owner-confirmed on 2026-12-15 | GitHub-connected development project; independent deployment logs/full browser QA not reviewed |
| Doctors | Implemented for development preview | Grouped directory and four reusable static profiles; approved photos and final copy pending |
| Services | Implemented for development preview | Linked overview and six data-driven detail pages; service scope and photos awaiting approval |
| Gallery | Implemented for development preview | Three folder-driven albums, responsive previews and full album viewer; approved media pending |
| Contact Us | Implemented for development preview | Clickable map, address, email, telephone and WhatsApp; temporary contacts pending replacement |
| Policies | Three sample drafts implemented | Existing footer links retained; client/legal review and approval pending |
| Google Drive/Sheets CMS | Deferred in current slice | Accepted Phase 1 direction; not connected yet |
| Backend, database, admin portal | Not implemented | Phase 2 direction accepted; concrete technology choices and feature scope remain open |
| Official domain and production launch | Not started | PR #1 baseline merged; no production launch approval |

## 3. Current implementation stack and structure

- Next.js App Router (package range `^16.0.0`), React/React DOM `^19.2.0`, TypeScript `^5.9.0`, Node.js 22 LTS baseline, npm.
- `next.config.ts`: `output: 'export'`, `trailingSlash: true`, `images: { unoptimized: true }`. Build output: `out/`. No Next.js runtime server is required for this slice.
- Plain shared CSS in `src/app/globals.css` with central design tokens. Tailwind was proposed but not introduced. Do not treat every earlier proposed technology as formally accepted.
- Shared local build-time content provider: `src/lib/content/provider.ts`, typed contracts in `src/lib/content/types.ts`. UI does not directly depend on Google APIs or a database.
- `src/content/site.json`: branding, navigation, contact, footer, policy links, preview flags.
- `src/content/homepage.json`: homepage text and controls; `src/content/about.json`: institutional page content.
- `src/content/config.json`: homepage media source and refresh interval; `public/content/homepage-media.json`: ordered local hero/testimonial media data.
- `public/media/`: original logo assets, development placeholder media, About Us archive image.
- `src/components/`: layout, home, about and media modules. `src/app/`: route composition.
- No lockfile was present at the application baseline. Generate and commit an npm lockfile from a verified install, then adopt reproducible installs (`npm ci`) as appropriate.

### Shared layout

Implemented shared root layout, skip link, preview notice, header, footer and metadata. The header includes the institution's actual logo, tagline and contact details, full-width responsive branding, active navigation and compact sticky behavior on scroll. A mobile expandable menu closes on navigation; inner pages share section layouts. Desktop About Us has a sticky side-navigation panel; mobile uses the global nested menu instead of a duplicate sidebar. Footer has quick links, services, directions/contact and policy links; official social/email links are unset when unverified.

See [ADR-008](docs/engineering/decisions/ADR-008-global-layout-header-footer.md), [ADR-010](docs/engineering/decisions/ADR-010-responsive-ui-architecture.md), [design system](docs/design/DESIGN_SYSTEM.md) and [color palette](docs/design/COLOR_PALETTE.md).

## 4. Home page — implemented

Route: [Home /](https://matrika-hospital-dev.pages.dev/).

| Module | Implemented behavior |
| --- | --- |
| Hero carousel | Full-bleed image showcase with uncropped aspect-preserving images and a responsive stable frame, 2.5-second interval, 550ms crossfade, arrows, centered pagination dots, expansion to image viewer; next image pre-decoding and outgoing-image crossfade; automatic mouse-hover/leave and keyboard-focus/blur pause/resume; no visible playback button; reduced-motion handling |
| Find Us | Responsive Google Maps iframe with explicit mobile height, viewport-triggered eager loading, manual load/reload, institutional name, preview address/phone, directions button and confirmation note |
| Testimonials | Responsive review cards: one on mobile (<40rem), two on tablet (40rem–<64rem), three on desktop (64rem+); native horizontal swipe/trackpad scroll-snap, previous/next controls when more cards exist, position counter, keyboard arrows, expanded image viewer, link to Google reviews |
| Shared image viewer | Native dialog, previous/next navigation, keyboard arrows, Escape/close, focus restoration |
| Media refresh | Validated same-origin JSON manifest; initial local fallback, fetch timeout, error notice and Retry; optional refresh interval (currently 0, fetch once per page entry) |

Key files: `src/app/page.tsx`, `src/components/home/{HomeMedia,HeroCarousel,Location,Testimonials}.tsx`, `src/components/media/{ImageViewer,MediaImage}.tsx`, `src/lib/content/media-client.ts`.

Current media is illustrative: three local hero SVGs and three review placeholder SVGs, not real hospital photographs or actual patient testimonials. Do not invent reviews or use identifiable patient material without appropriate authorization. Replace with approved media before public launch.

Preview contact information from public listing: Azad Nagar Rd, Azad Nagar, Samastipur, Bihar 848101, India; +91 99347 43577. Google place ID: `ChIJu73VKJuQ7TkRYLZwC3KyXcU`. Institutional confirmation and visual verification of the iframe's exact pin are outstanding. Email/social links remain pending.

See [local homepage preview notes](docs/engineering/LOCAL_HOMEPAGE_PREVIEW.md), [contact source notes](docs/engineering/CONTACT_SOURCE_NOTES.md) and [ADR-009](docs/engineering/decisions/ADR-009-homepage-architecture-and-media-showcase.md).

### Responsive media refinement (2026-12-15)

Owner clarified the testimonial layout: one photo on mobile, three on desktop, with two as the intermediate tablet layout. Implemented responsive native scroll-snap cards, measured card-width-plus-gap navigation, position counter, keyboard arrows and click-to-expand on every screen. Controls are shown only when more cards exist than fit in the track. Mobile hero photos must not be cropped and rotation should be faster. Hero uses contain sizing with a stable narrow-screen frame based on the first photo's aspect ratio (bounded between 4:3 and 2.4:1); desktop retains its wide frame. The current 1440×600 images fit without side cropping. Mixed aspect ratios may show neutral letterboxing; separate mobile images are optional, not required. For a taller mobile hero use approved 4:3 or 3:2 compositions in a future mobile-specific asset variant if needed; no second asset contract introduced. Rotation is configured at 2500ms with a 550ms crossfade, still waiting for incoming decode and preserving pause/reduced-motion behavior. Expanded viewer controls sit below the image on narrow screens to maximize image width. Full responsive/browser interaction verification and Cloudflare redeployment status remain pending.

### Mobile map reliability refinement (2026-12-15)

Owner reported the homepage map did not load on mobile. Potential causes in the prior implementation were percentage iframe height inside an aspect-ratio grid item and browser-native lazy iframe loading. The fix gives the narrow-screen map a definite responsive height (17–24rem), positions the iframe to fill the frame, and uses an IntersectionObserver to mount an eager iframe within 300px of the viewport (immediate fallback without observer support). Manual Load/Reload controls and the independent Google Maps directions link remain available. The embed uses the existing name/address query at www.google.com/maps; place identity and directions remain unchanged. No API key, dependency or backend added. The exact original mobile failure could not be reproduced remotely; real-device verification, third-party embed response and exact pin confirmation remain pending. Cross-origin iframe content cannot be reliably inspected by the website, so the reload/help UI remains available without claiming to detect every Google Maps error.

## 5. About Us — implemented (original route baseline, superseded by client feedback 3 above)

`/about` renders Our Journey as the default entry and retains noindex metadata in the preview. All pages use the same shared layout and `src/components/about/AboutPage.tsx` renderer; title, description, lead, prose, cards, image and review status are controlled through `src/content/about.json`. Each nested route has independent metadata and static HTML output. Approved changes to bundled JSON require a rebuild.

| Section | Route | Content/approval status |
| --- | --- | --- |
| Our Journey | [/about/our-journey](https://matrika-hospital-dev.pages.dev/about/our-journey/) | Adapted from page 2 of supplied Matrika Website PDF, with original archival photo; final copy and photo permission pending |
| Director's Message | [/about/directors-message](https://matrika-hospital-dev.pages.dev/about/directors-message/) | Explicitly unverified AI draft; not attributable to an actual director before approval |
| Vision & Mission | [/about/vision-mission](https://matrika-hospital-dev.pages.dev/about/vision-mission/) | Adapted from final uncrossed page 4 PDF text; illustrative image and final approval pending |
| Awards & Achievements | [/about/awards](https://matrika-hospital-dev.pages.dev/about/awards/) | AI draft; no invented awards/accreditations/dates |
| Nursing & Staff | [/about/nursing-staff](https://matrika-hospital-dev.pages.dev/about/nursing-staff/) | AI draft; no invented staff identities, qualifications or staffing claims |
| Careers | [/about/careers](https://matrika-hospital-dev.pages.dev/about/careers/) | AI draft; email-only enquiry scope; recipient is null and CTA disabled until approved; no advertised vacancies or application form |

Five SVG placeholders accompany the five non-Journey sections and are explicitly identified as illustrative. Keep unverified-content labels until institutional approval. No separate `/careers` page, CV upload or recruitment database in Phase 1.

See [About Us content preview](docs/engineering/ABOUT_US_CONTENT_PREVIEW.md), [ADR-004](docs/engineering/decisions/ADR-004-about-us-page-architecture.md) and [institution-supplied PDF](docs/engineering/references/Matrika%20Website%20%281%29.pdf).

### Routing incident and resolution (2026-12-15)

Owner reported that only the default Journey page rendered; navigation to the other About Us sections triggered Next.js 16.5.1/Turbopack runtime error:
`Page "/[section]/[item]" returned an empty array from "generateStaticParams()". With "output: export", at least one route must be generated.`

The old shared parent layout generated parameters for sections without children (Contact and policies). The child generator was dependent on each parent parameter and could return an empty array. Fix in [c66a1f1](https://github.com/Nishant94anand/matrikaHospital/commit/c66a1f154aebd1ec6920ebd41e97a8d34d5a56e4):
- Removed parent static-param generator from `src/app/[section]/layout.tsx`; retained shared layout.
- Moved top-level generator into `src/app/[section]/page.tsx`.
- Changed nested generator in `src/app/[section]/[item]/page.tsx` to enumerate complete `{ section, item }` pairs bottom-up from site navigation.
- Verified generated parameter sets against all configured links: 8 top-level and 19 nested, including all 6 About Us routes; homepage is separate (28 configured page URLs total).
- Added `tests/static-export.test.mjs` and npm `postbuild` hook to check every configured route's exported HTML and About Us headings/aria-current markup. This is an export regression check, not a browser interaction test.
- No content, shared UI or dependency changes were needed for the fix. Keep this pattern when implementing remaining sections.

### Doctors directory and profiles — implemented (2026-12-15)

- `/doctors` overview: introductory draft, vertically stacked Gynaecology (Dr. Manjula, Dr. Minal) and Orthopaedics (Dr. Uday Shankar Prasad, Dr. Rahul Kashyap) groups; two cards per group on wider screens (40rem+), one native swipe/scroll-snap card at a time on mobile with arrow controls and position counter. Each whole card links to a unique profile; independent expand button opens the existing image viewer, without navigating. The desktop sidebar remains mounted, with an All Doctors overview link; mobile uses the existing nested menu.
- Four dedicated pages at the existing `/doctors/[slug]` URLs, one reusable profile template with portrait, role, qualifications, experience, biography and expertise. The `src/content/doctors.json` collection is the source for department order, profile data, photo paths, UI copy, sidebar/global menu and static route generation through the existing typed provider. Add records and rebuild; no new page component required.
- Dr. Manjula, Dr. Minal and Dr. Uday text is adapted from the supplied PDF Doctors section (page 7); Dr. Rahul's name/group is supplied, but his actual qualifications, designation, experience and expertise are not known. His AI draft explicitly marks unknown fields pending and invents no credentials. Four original non-identifying SVG portrait placeholders, not photos or representations of the actual doctors. All profiles and intro remain DEV-marked pending institutional approval.
- Static metadata, content tests and export checks for the overview and four profiles added. Canonical production URLs/sitemap and final CMS integration remain deferred until approved launch. Actual build/browser/deployment verification pending.
- See `src/components/doctors/`, `public/media/doctors/`, [Doctors requirements](docs/requirements/DOCTORS.md) and [ADR-002](docs/engineering/decisions/ADR-002-doctors-page-architecture.md).

### Services overview and details — implemented (2026-12-15)

- `/services` contains an introductory quality/compassion statement and simple linked list with six summaries; each anchor and shared desktop sidebar entry leads to the same existing dedicated static route. All Services overview link; nested mobile menu, active navigation and shared layout reused.
- Six detail pages rendered by one template: heading, introductory text, two expandable illustrations, grouped care descriptions, editorial review note and Contact Us link. Two-column image/care grid on wider screens; stacked on phones. All content and media references from `src/content/services.json`, also the source for service menu, footer and route generation through the typed provider. No new library or runtime API.
- PDF-derived drafts: IVF/infertility (p. 9), orthopaedics (p. 10), obstetrics/gynaecology (mission and doctor bios, pp. 4, 7), fetal ultrasound reference (p. 2). Imaging additional details, pharmacy and pathology are explicitly DEV drafts; no unverified equipment, licence, accreditation, stock, outcome or test-menu claims. Advanced andrology availability remains in-house or partner as stated in the source, pending confirmation. Twelve original SVG illustrations are not real facility/patient photographs. Replace with approved photos and verify service scope before launch.
- Content/export regression tests extended; actual Next.js build and responsive browser verification pending. See [ADR-005](docs/engineering/decisions/ADR-005-services-page-architecture.md).

### Gallery — implemented (2026-12-15)

- Owner-approved overview visual refinement: uniform light teal event cards using existing theme tokens, subtle 3px teal top border, rounded corners, responsive 14–24px padding and 24–32px separation; replaced thin divider with white space between cards. View All uses the existing solid primary teal button. No alternating lavender backgrounds. Detail pages, white photo cards, viewer, folder discovery, captions and responsive photo counts unchanged. Static-export regression assertions added; live rendering/build verification pending.

- `/gallery` introduces the gallery and lists events vertically, with up to three preview thumbnails on tablet/desktop and one on phone; View All and shared sidebar links open the same album detail. All Albums return link, active navigation and mobile menu reused.
- Existing three albums have a reusable detail template with all discovered files, three columns on desktop, two on tablet and one on phone. Click/tap opens shared image viewer scoped to that album; arrows, keyboard, mobile swipe, counter, close and focus restoration. Original aspect ratio retained in viewer; uniform thumbnail crop only.
- `src/content/gallery.json` defines album names, descriptions, folders, ordering and optional filename-keyed `captions` (alt and/or caption). `src/lib/content/gallery-files.mjs` discovers direct image files at build time, naturally sorted by filename, supported JPEG/PNG/WebP/AVIF/GIF/SVG, ignores hidden files, directories and unsupported types. Adding/removing a photo requires commit/push and rebuild, not code or JSON change. Captions are optional and shown only when nonempty, both below thumbnail and in expanded viewer. Optional alt metadata recommended for approved photographs. No client-side filesystem access, runtime server or API. Full-size images currently lazy-loaded; separate optimized thumbnails deferred.
- Six original illustrative SVGs per album (18 total), clearly DEV-marked, no actual event/patient photos or fictional testimonials. Replace with approved photos and consent before launch. Only direct files in configured folder are discovered. Tests cover discovery after file addition/removal, order, format filtering, captions, empty folder and route exports. Actual build and browser verification pending.

### Homepage carousel control stability (2026-12-15)

Owner observed pagination dots shifting as slide captions changed length. Removed the visible hero caption below the carousel; retained caption metadata for accessibility and the expanded viewer. Pagination is centered in a symmetric three-column CSS grid independently of slide content, with a fixed-width Play/Pause control on the right. No empty controls row for a single slide. Applies to desktop and mobile; existing 2500ms rotation, 550ms decoded crossfade, arrows, reduced-motion and viewer behavior unchanged. Static-export regression check added; browser and Cloudflare build confirmation pending.

### Homepage carousel automatic playback (2026-12-15)

Owner requested removal of the visible Play/Pause control. Autoplay now pauses while a mouse is over the carousel (including pagination), resumes after mouse leave, and is not paused by touch hover. Keyboard focus pauses rotation until focus leaves; reduced-motion preference and open-viewer pause remain respected. Pending decode is invalidated when entering a pause state. Centered pagination remains; timing, manual arrows and viewer unchanged. Static-export test updated; actual browser behavior and Cloudflare build remain pending. Before production, evaluate WCAG 2.2.2 compliance because hover/focus-only pausing does not provide a persistent user-operated stop control.

### Gallery build incident (2026-12-15)

Cloudflare build of cd7c856 compiled but failed TypeScript TS2322 in provider.ts: imported JSON infers absent caption filename keys as optional undefined properties across album variants. Fixed GalleryAlbum.captions to use Partial<Record<string, ...>>, accurately representing sparse metadata without casts or relaxed TypeScript settings. The loader already handles absent entries. Added regression checks for absent caption maps and undefined keys. A targeted local TypeScript 5.8.3 reproduction failed with the old type and passed with the fixed type; full Next.js/Cloudflare build confirmation remains pending.

### Contact Us — implemented (2026-12-15)

- Owner-approved desktop refinement (Option B): at 64rem (1024px) and wider, use the full existing site container with a standalone contact-information pane styled like the inner-page sidebar on the left (email, telephone), and map/address plus WhatsApp CTA on the right. This is not the shared navigation sidebar. Below 64rem retain the previous stacked layout, spacing and contact order. No link destinations, map behavior, privacy copy or DEV contacts changed. Future Phase 2 enquiry form remains deferred; the main column can accommodate it.

- `/contact` is a standalone JSON-driven page: clickable Google Maps preview, written address, email, phone, and WhatsApp CTA, in that order. Map uses the existing embed and place-ID link; map iframe is a preview rather than an interactive in-page map so the full surface opens Maps. No form or enquiry API. Native mailto/tel and wa.me links; generic greeting only, no automatic message sending.
- Owner supplied temporary DEV email and WhatsApp contacts in `src/content/contact.json`; only the Contact Us page selects them when preview mode is enabled. Shared official email remains unset and official WhatsApp remains null. Replace temporary contacts before launch. DEV warning and urgent-care/privacy guidance shown. Public preview and repository history are not access-controlled merely by DEV labels/noindex; restrict staging access and do not use for actual patient enquiries.
- ADR-007 revised: Phase 1 direct contact only; Google Sheets enquiry register, Apps Script, Formspree and all website enquiry collection removed from scope. Phase 2 first-party enquiry form + private SQL table + authenticated hospital admin portal. Editorial CMS decision unchanged.
- Tests for static links, preview contact selection and lack of a form added; actual build, deployment, map pin and client launch behavior still need verification.

### Footer policy drafts — implemented (2026-12-15)

Owner requested sample content for the three existing footer links only, to review with the client and then edit or remove. `/privacy-policy`, `/disclaimer` and `/terms-of-use` now render one reusable static `PolicyPage` template with content in `src/content/policies.json` via the typed provider. No new links, routes, third-party services, forms or dependencies. The previous placeholder has been replaced with readable English drafts and an explicit not-approved notice; policy routes remain noindex/nofollow even if preview mode changes, until separately approved. Existing footer, layout and route inventory unchanged. Content and static-export regression checks added; build and live review pending.

Reference themes reviewed: [Max privacy](https://www.maxhealthcare.in/privacy-policy), [Max disclaimer](https://www.maxhealthcare.in/disclaimer), [Max terms](https://www.maxhealthcare.in/terms-and-conditions), [Fortis privacy](https://www.fortishealthcare.com/privacy-policy). Original wording tailored to informational Phase 1, not copied corporate terms. No claim of legal compliance, no invented grievance officer, response SLA, retention period or security guarantee. Actual hospital practices, approved privacy contact, cookie/logging arrangements, applicable obligations and wording require client/legal confirmation. Keep review notice until approval; reconsider whether to retain all three links with client.

## 6. Actual cloud deployment — Cloudflare Pages

Owner completed the GitHub-integrated deployment on **2026-12-15** and confirmed that the website is running at [https://matrika-hospital-dev.pages.dev/](https://matrika-hospital-dev.pages.dev/). This is a real hosted development site, not localhost. The configuration below was reviewed from the owner's Cloudflare setup screenshot before deployment.

| Setting | Value |
| --- | --- |
| Provider | Cloudflare Pages (not Workers for this phase) |
| Project name | `matrika-hospital-dev` |
| Repository | `Nishant94anand/matrikaHospital` |
| Production branch (within this dev Pages project) | `users/nishant/landing-page-without-drive` |
| Framework preset | Next.js (Static HTML Export) |
| Build command | `npm run build` |
| Build output directory | `out` |
| Root directory | Blank (repository root) |
| Build environment variable | `NODE_VERSION=22` |
| Provider URL | `https://matrika-hospital-dev.pages.dev/` |
| Custom domain | Not configured for this development deployment |
| Expected cost | Zero within Cloudflare Pages free-tier limits; domain and future backend costs separate |

Deployment workflow:
1. Develop/review code locally or through the GitHub workflow; push approved changes to the current dev branch.
2. Cloudflare's Git integration triggers a build on branch pushes, subject to project build settings.
3. Cloudflare installs dependencies, runs `npm run build` (which includes `postbuild` export checks), and publishes `out/` on a successful build.
4. Check the latest Cloudflare deployment status/commit and live URL. A failed build must be investigated; do not assume a push is already live.

Dashboard: [Cloudflare](https://dash.cloudflare.com/) → Workers & Pages → matrika-hospital-dev → Deployments/Settings. Never store Cloudflare credentials or tokens in Git.

**Owner decision:** use Pages now for the static phase; revisit Workers when backend work begins. Workers migration, runtime compatibility, architecture and database selection must be evaluated then; no Worker or backend is deployed now. The official hospital domain and production hosting remain separate decisions. PR #1 was subsequently merged into main on 2026-12-18; this did not authorize production launch.

**Deployment evidence:** owner reported successful deployment and a working URL. Cloudflare build logs, deployed commit SHA and independent per-route browser/HTTP checks have not been inspected in this session. Do not claim full cloud QA passed solely from the successful deployment report.

**Security:** current content is explicitly a noindex/nofollow development preview, including AI drafts and sample media. Noindex is not access control. Restrict staging access (including the default pages.dev production alias and preview URLs as applicable), verify the restriction, and share only with authorized reviewers. Access protection is pending, not confirmed configured. Never put patient data, credentials, private Drive content or operational records in publicly served assets.

## 7. Local development and verification

Use Node 22 LTS at repository root:
```sh
git switch users/nishant/landing-page-without-drive
git pull --ff-only origin users/nishant/landing-page-without-drive
npm install
npm run dev
```
Local development: http://localhost:3000.

Quality checks:
```sh
npm test
npm run typecheck
npm run build
npm run preview
```
`npm test` checks JSON navigation/content consistency, media references, preview configuration, all About Us content and Careers email configuration. `npm run build` invokes Next.js static export followed by the automated export regression test. `npm run preview` serves the built output locally. Review [NFRs](docs/engineering/NON_FUNCTIONAL_REQUIREMENTS.md).

| Check | Evidence/status |
| --- | --- |
| Static route parameter enumeration | Passed at c66a1f1 by direct generator evaluation |
| Content tests / typecheck | Present; execution results not independently recorded in this tracker |
| Static production build and postbuild checks | Configured; owner reports successful cloud deployment; logs not independently reviewed |
| Live homepage accessibility | Owner confirms site is running |
| All About Us links, direct URLs, hard refresh, browser back/forward | Pending explicit live browser verification |
| Desktop, mobile, portrait/landscape, sticky header/sidebar and menu | Pending comprehensive device QA |
| Carousel autoplay, hover/focus pause-resume, crossfade, viewer controls, keyboard, reduced motion | Implemented; comprehensive interaction QA pending |
| Maps pin, directions, phone/reviews links | Pending institutional and visual verification |
| Accessibility, performance, SEO, security/privacy and 404 behavior | Pending launch-readiness review |

## 8. Remaining functional scope

Existing route shells must not be mistaken for completed feature pages.

- **Our Doctors:** implementation complete for development preview; confirm missing biographies, photos, credentials and institutional approval, especially Dr. Rahul Kashyap. See the Doctors implementation note below and [ADR-002](docs/engineering/decisions/ADR-002-doctors-page-architecture.md).
- **Services:** overview and six detail pages implemented for development preview. Review service descriptions and approve actual photographs, particularly imaging, pharmacy and pathology scope; verify all six routes. See [ADR-005](docs/engineering/decisions/ADR-005-services-page-architecture.md).
- **Gallery:** overview and three album pages implemented. Replace illustrative placeholders with approved media and patient consent as required; verify folder discovery and viewer on mobile/desktop. See [ADR-006](docs/engineering/decisions/ADR-006-gallery-page-architecture.md).
- **Contact Us:** direct-contact page implemented; confirm final official email/WhatsApp, map pin and phone, and verify link behavior. No Phase 1 enquiry form. First-party SQL enquiry management is Phase 2 per revised [ADR-007](docs/engineering/decisions/ADR-007-contact-us-and-enquiry-architecture.md). Privacy Policy, Medical Disclaimer and Terms of Use now contain sample website-specific drafts pending approved wording or removal by the client.
- **CMS:** ADR-003's Phase 1 Google Drive/Sheets approach remains accepted but deferred in this implementation slice. No Drive integration, serverless proxy, API keys or database provisioned. Preserve the typed content boundary. A future same-origin endpoint can return the homepage media manifest contract without exposing credentials.
- **Phase 2:** [ADR-011](docs/engineering/decisions/ADR-011-phase-2-backend-and-data-architecture.md) accepts Node.js-based backend, JSON/NoSQL-style editorial documents and relational SQL for transactional/operational data. Separate NoSQL database is not mandatory. First-party enquiry management (SQL table and authenticated admin portal) is accepted Phase 2 scope. Appointments, doctor scheduling, counters and payments remain potential future scope. Runtime/provider, framework, SQL engine, durable JSON storage, object storage, authentication and security design remain open. Keep deployment portable and patient data private.

## 9. Suggested next steps (not a new authorization or fixed priority)

- [ ] Confirm Cloudflare latest successful deployment and commit; capture build/postbuild results.
- [ ] Configure and verify restricted staging access; review all preview content exposure.
- [ ] Verify live Home and every About Us route (desktop/mobile, direct access, refresh, back/forward, navigation active state).
- [ ] Run complete local content/type/build checks; generate and commit a verified dependency lockfile.
- [ ] Review and approve actual homepage imagery, testimonials, institutional contact/map pin, About Us text and photographs; obtain approved Careers email.
- [ ] Verify Doctors overview, grouped card swiping, image viewer, links, active sidebar and all four profiles; obtain approved portraits and Dr. Rahul's details. Agree on next implementation slice with owner.
- [ ] Verify all six primary sections, review/approve or remove the three sample policy pages, approve content/media and implement approved CMS integration incrementally.
- [ ] Complete NFR, privacy, accessibility, SEO, content and production launch checks; confirm domain ownership/DNS and explicit merge authorization.
- [ ] Verify Contact Us on desktop/mobile: Maps, mailto, tel, WhatsApp; replace DEV contacts with approved official destinations and protect staging access.
- [ ] Evaluate Workers and Node.js backend deployment options when Phase 2 is authorized.

## 10. Milestones and references

| Date | Milestone |
| --- | --- |
| 2026-12-14 | Initial Phase 1 decisions, ADRs, modular local-content homepage preview and global navigation |
| 2026-12-15 | Header/logo/contact and carousel refinements; Phase 2 hybrid storage direction recorded; About Us implemented and documented |
| 2026-12-15 | Nested static routing failure diagnosed and fixed; export regression test added (c66a1f1) |
| 2026-12-15 | Cloudflare Pages development site successfully deployed, as reported by owner; this handover tracker created |
| 2026-12-15 | Responsive homepage media refined: one review on mobile, two on tablet, three on desktop; uncropped hero, 2.5-second rotation and shorter smooth crossfade |
| 2026-12-15 | Mobile homepage map reliability: explicit frame sizing, near-viewport loading, manual reload and directions fallback |
| 2026-12-15 | Doctors directory and four JSON-backed profiles implemented, with responsive cards and clearly marked portrait/content placeholders |
| 2026-12-15 | Contact Us direct-contact page implemented; enquiry capture deferred to first-party Phase 2 SQL/admin portal |
| 2026-12-15 | Contact Us Option B desktop layout: independent left contact pane, map/address and WhatsApp in main column; narrow layout retained |
| 2026-12-15 | Services overview and six JSON-backed service pages implemented with expandable illustrative media |
| 2026-12-15 | Gallery overview, three folder-driven albums, optional photo stories and swipe-enabled viewer implemented |
| 2026-12-15 | Gallery overview event cards styled with uniform soft teal, clearer spacing and filled View All buttons |
| 2026-12-15 | Homepage hero caption removed; pagination centered independently of slide text and fixed-width playback control |
| 2026-12-15 | Visible hero Play/Pause removed; automatic hover/focus pause-resume and centered pagination |
| 2026-12-15 | Cloudflare gallery build TS2322 fixed: sparse optional caption keys modeled with Partial<Record>; targeted TypeScript reproduction passes |
| 2026-12-15 | All six primary sections implemented; owner expressed satisfaction; consolidated session-close handover and pending SEO/production checklist recorded |

| 2026-12-15 | Three existing footer policy placeholders replaced with JSON-backed review drafts; no new routes or links |

Read [engineering instructions](AGENTS.md), [technology stack](docs/engineering/TECH_STACK.md), [repository structure](docs/engineering/REPOSITORY_STRUCTURE.md), [all ADRs](docs/engineering/decisions/), [design documents](docs/design/) and [reference materials](docs/engineering/references/) for the complete context.

**Maintenance rule:** Update this tracker when implementation, branch, deployment configuration, QA evidence, approvals or outstanding work changes. Keep it factual and concise enough to onboard a new session without redoing completed work.

## Client feedback 5B — Non-blocking celebration card trial (2026-12-18)

Owner requested both trials in separate commits, with centre modal first and floating card after dismissal. A single responsive fixed bottom-right card appears on document load in DEV; CSS hides it only while the native celebration dialog is open. Closing the modal reveals the card; its own close button removes it. If the modal commit is reverted, the card appears directly on initial load; if the card commit is reverted, only the modal remains. Reuse existing JSON baseline and pure calculation, no timers, storage, tracking or new dependencies. Keep the footer counter unchanged. Full reload can show trials again; normal client navigation keeps dismissal while mounted. Sample figure notice retained. Separate component, stylesheet and copy JSON for straightforward removal. Build and browser verification pending; existing PR #4, no merge.
