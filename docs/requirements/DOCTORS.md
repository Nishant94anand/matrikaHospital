# Doctors — Page Requirements and Routing Decision

**Status:** Accepted
**Date:** 2026-12-14
**Scope:** Phase 1

## Decision

Adopt Option B: a doctors listing and a single reusable, data-driven doctor profile template with individual, pre-rendered URLs. Do not create a separate implementation for each doctor. Keep the design and navigation experience consistent throughout the Doctors section.

## Routes

| Route | Purpose |
| --- | --- |
| `/doctors` | Doctors directory |
| `/doctors/dr-manjula` | Dr. Manjula |
| `/doctors/dr-uday-shankar-prasad` | Dr. Uday Shankar Prasad |
| `/doctors/dr-minal` | Dr. Minal |
| `/doctors/dr-rahul-kashyap` | Dr. Rahul Kashyap |

These are the initial planned routes; publish only approved profile content. The supplied Matrika Website PDF has detailed profiles for the first three doctors and a name-only entry for Rahul Kashyap. Obtain his approved profile before publication; do not invent missing details.

## Directory and profile layout (owner-approved 2026-12-15)

- Introduction, then vertically stacked Gynaecology and Orthopaedics groups, ordered Manjula/Minal and Uday/Rahul respectively. Two cards per group on wide screens; one at a time with horizontal scroll-snap on mobile. All cards open their dedicated profile, with a separate portrait-expansion control.
- Shared profile template: portrait, role, qualifications, experience, biography and expertise. Local JSON preview with clearly marked illustrative images and draft text; do not fabricate Rahul's credentials. All institutional content must be approved before launch.

## Data and rendering

- Use one structured doctor data collection (e.g., JSON) sourced from the institution's Google Drive, which will serve as a lightweight CMS-like content source.
- Generate individual profile URLs and SEO-critical HTML at build time from approved records. The same template renders each doctor's name, qualifications, biography, expertise and approved photograph.
- Adding a doctor should require a data/content update and rebuild, not a new page implementation.
- If the proposed Next.js static-export stack is adopted, a directory route and one dynamic route template using `generateStaticParams()` can implement this. This is an implementation option, not a separate approval of the frontend stack.
- Keep static delivery compatible with Cloudflare Pages and portable to other static hosts. Optimize images and avoid fetching the entire doctor dataset or unnecessary resources on each individual profile load.
- Use the logo-derived colour palette in [COLOR_PALETTE.md](../design/COLOR_PALETTE.md).

## SEO and acceptance checks

- Each published doctor has a unique, stable, shareable URL, descriptive title, meta description, canonical URL and meaningful heading.
- Profile information is present in initial generated HTML, not dependent on a click or a browser-only Drive request.
- The directory links to each published profile using crawlable links; published profile URLs are included in the production sitemap.
- Direct navigation, refresh and doctor switching work on static hosting; unknown or unpublished slugs return a suitable not-found response.
- Profiles render consistently and responsively, with optimized assets.
- A new approved doctor record produces a new profile through the same template at the next successful build.
- These measures improve indexability and search relevance; search engine indexing or ranking is not guaranteed. Testing deployments should not be indexed.

## Rationale

A single URL with click-loaded profiles risks weaker individual discoverability. Separate hand-coded pages duplicate effort. The accepted shared-template approach combines individual SEO-friendly URLs, consistent presentation, fast static delivery and scalability without a Phase 1 application server.

## Deferred

- Detailed page layout, navigation interactions and visual component design.
- Final doctor data schema, Drive folder structure, permissions, synchronization, credentials and publishing workflow.
- Mixed build-time/runtime fetching strategy for the broader website; frequently changing doctor information may use runtime fetching if needed, subject to separate approval.
- Appointment scheduling, live availability, payment integration and any backend.
- Final frontend framework selection and production hosting.

No implementation or deployment is authorized by this document alone.
