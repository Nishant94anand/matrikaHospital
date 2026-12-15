# Matrika — Manjula Nursing Home

Development preview: local-content homepage, all six About Us pages and Doctors directory with four profiles, Services overview with six detail pages, folder-driven Gallery, and Contact Us direct-contact page; no Google Drive integration. See [architecture decisions](docs/engineering/decisions/) and [quality requirements](docs/engineering/NON_FUNCTIONAL_REQUIREMENTS.md).

## Run locally

Node 22 LTS and npm. From the repository root:

```sh
npm install
npm run dev
```

Open http://localhost:3000. Check the content fixtures with `npm test`, run `npm run typecheck` and `npm run build`. The static export is in `out/`; serve it over HTTP using `npm run preview`. This branch does not yet include a generated package-lock.json: commit the npm-generated lockfile after the first successful install and use npm ci thereafter. Cloudflare Pages development preview: https://matrika-hospital-dev.pages.dev/ (see [progress tracker](PROGRESS_TRACKER.md) for configuration and verification status).

## Content and components

- `src/content/site.json`: shared branding, contact, navigation, footer and verified/pending links.
- `src/content/services.json`: ordered service records, introduction, linked summaries, detailed care areas, draft notes and media; provider derives service links from these records.
- `src/content/gallery.json`: album ordering, descriptions, public folder paths and optional filename-keyed captions/alt text.
- `src/content/contact.json`: Contact Us copy, temporary DEV email/WhatsApp and official WhatsApp destination; official email/address/phone remain in site.json.
- `src/content/homepage.json`: homepage section text and carousel interval.
- `src/content/doctors.json`: doctor groups, profile details, qualifications, biographies, photo paths, draft notes and directory copy; provider derives doctor navigation from this file.
- `src/content/about.json`: all About Us page copy, descriptions, image metadata, cards, editorial review labels and Careers email configuration.
- `src/content/config.json`: runtime media manifest location and optional refresh interval (0 = load once on page entry).
- `public/content/homepage-media.json`: ordered local hero and testimonial media manifest.
- `public/media/`: original Matrika logo and explicitly labeled preview illustrations.
- `src/lib/content/`: typed local build-time provider and runtime manifest loader.
- `src/components/`: shared shell, responsive navigation, media viewer, carousel, testimonials and map.
- `src/app/`: route composition; all six primary sections are implemented, other routes remain labeled development placeholders.

### Future storage switch

For homepage media, expose the same JSON contract (`hero` and `testimonials` arrays of id, src, alt, caption, width, height) from a same-origin endpoint, and set `homepageMediaUrl` to that path. Image URLs must be same-origin; the proxy can deliver versioned media or CDN-backed variants without exposing credentials. Set a refresh interval if needed. The current static local manifest is also the initial/fallback media snapshot; change that snapshot to approved content or an empty state when integrating production data, especially when media must be removed. For other stable site text, replace the local provider at the build boundary with the future source adapter, retaining the typed contract. Moving to Google Drive requires that server-side adapter and configuration; no UI rewrite is intended. Do not put API keys in JSON or browser code.

### Scope and outstanding verification

This is a development preview only, marked noindex/nofollow. The original logo is reused from the repository. Hero artwork and testimonial cards are clearly labeled placeholders, not actual hospital photos or reviews. The public Maps listing and matching directories supply the preview address and telephone (checked 2026-12-15). Official email and social accounts remain unset pending institutional confirmation. Contact Us uses owner-supplied temporary email and WhatsApp only in preview mode; replace before launch. Noindex is not access control; temporary contact details are visible in the public preview/repository. The directions/reviews link targets the listed Google place ID; the iframe uses a name-and-address search and its exact pin must still be visually verified. Confirm all institutional contact details before production. Other inner routes and policy pages remain navigation placeholders. About Us copy based on the supplied PDF is adapted for the preview; missing copy and illustrations are explicitly marked as unverified AI drafts. Careers mailto is disabled until an approved recipient is configured. No contact form, Drive, Google credentials, serverless proxy or real patient/review content has been implemented.

This iteration uses Next.js App Router, React, TypeScript, static export and shared plain CSS design tokens (no additional UI framework, animation or carousel dependency). Tailwind was proposed earlier; it is not introduced here to keep this first slice simple. Verify the build, browser navigation, portrait/landscape, keyboard, image viewer, carousel, map, accessibility and performance before deployment. Do not publish the preview as the hospital website.

### Editing About Us

Edit `src/content/about.json` for text, image paths/dimensions/alt text/captions, cards and draft status. Place approved local media in `public/media/about/` (or point to an approved hosted image URL). Shared route labels and ordering live in `src/content/site.json`; the first About Us link must match `about.defaultSection`. The existing content provider supplies the JSON to one reusable renderer. Replace local JSON with a future content adapter at that boundary, not in page components. Rebuild/redeploy after editing repository JSON. Set `sections.careers.emailAction.recipient` to an institution-approved address to activate mailto. Review and approve all draft text, photographs and captions before removing preview labels; avoid implying real vacancies or awards without confirmation.

### Editing Doctors

Edit `src/content/doctors.json` to change the ordered department groups, add a profile, update the text or replace the media reference. Put approved portraits in `public/media/doctors/`. Doctor navigation and static profile URLs derive from the ordered records through the shared provider; do not duplicate the doctor links in `site.json`. All current content is a DEV preview, with abstract illustrated placeholders rather than actual doctor photographs. Obtain institutional approval and Dr. Rahul's actual details before publication. Rebuild to publish changes.

### Contact Us and enquiries

Edit `src/content/contact.json` for page copy and WhatsApp settings. Edit `src/content/site.json` for approved shared contact information. The Contact Us preview selects temporary email and WhatsApp when `site.preview.enabled` is true; when false, it selects only official destinations. The map, mailto, tel and wa.me actions are direct links. No form or submission service is used. Enquiry persistence and staff management are deferred to a first-party SQL backend and authenticated admin portal in Phase 2 (ADR-007). Do not use the preview for real patient enquiries.

### Editing Services

Edit `src/content/services.json` to update overview copy, order, service details, care areas and image paths. Approved photos can replace SVG placeholders under `public/media/services/`. The typed provider derives service navigation and static route generation from the same records; do not duplicate service links in `site.json`. Review all claims and facility scope, replace DEV artwork and rebuild before publication.

### Editing Gallery

Each album in `src/content/gallery.json` points to a folder under `public/media/gallery/`. Drop approved JPEG, PNG, WebP, AVIF, GIF or SVG images directly into that folder. The build discovers them automatically, in natural filename order (e.g. 01, 02, 10); commit/push to trigger a fresh static deployment. No per-photo JSON entry required. Remove old placeholders when replacing them. For an optional photo story, add an exact filename key to the album's `captions` object, such as `"07-celebration.jpg": { "alt": "Staff celebrating the anniversary", "caption": "First line.\nSecond line." }` (use escaped newlines in JSON). Either field can be omitted; missing caption means no caption rendered. Supply descriptive alt text for approved photos. New albums require one JSON record and a folder, not a page component. Only direct files are scanned; unsupported formats and hidden files ignored. Missing folder is an empty album. All sample illustrations are DEV only; obtain publication consent and remove private/unapproved material before pushing to the public media directory. No separate thumbnail pipeline yet; resize/optimize real photos before committing.
