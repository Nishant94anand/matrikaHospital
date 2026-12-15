# Matrika — Manjula Nursing Home

First implementation preview: local-content homepage, no Google Drive integration. See [architecture decisions](docs/engineering/decisions/) and [quality requirements](docs/engineering/NON_FUNCTIONAL_REQUIREMENTS.md).

## Run locally

Node 22 LTS and npm. From the repository root:

```sh
npm install
npm run dev
```

Open http://localhost:3000. Check the content fixtures with `npm test`, run `npm run typecheck` and `npm run build`. The static export is in `out/`; serve it over HTTP using `npm run preview`. This branch does not yet include a generated package-lock.json: commit the npm-generated lockfile after the first successful install and use npm ci thereafter. No cloud deployment is configured.

## Content and components

- `src/content/site.json`: shared branding, contact, navigation, footer and verified/pending links.
- `src/content/homepage.json`: homepage section text and carousel interval.
- `src/content/config.json`: runtime media manifest location and optional refresh interval (0 = load once on page entry).
- `public/content/homepage-media.json`: ordered local hero and testimonial media manifest.
- `public/media/`: original Matrika logo and explicitly labeled preview illustrations.
- `src/lib/content/`: typed local build-time provider and runtime manifest loader.
- `src/components/`: shared shell, responsive navigation, media viewer, carousel, testimonials and map.
- `src/app/`: route composition; non-home routes intentionally render clearly labeled development placeholders, not finished content.

### Future storage switch

For homepage media, expose the same JSON contract (`hero` and `testimonials` arrays of id, src, alt, caption, width, height) from a same-origin endpoint, and set `homepageMediaUrl` to that path. Image URLs must be same-origin; the proxy can deliver versioned media or CDN-backed variants without exposing credentials. Set a refresh interval if needed. The current static local manifest is also the initial/fallback media snapshot; change that snapshot to approved content or an empty state when integrating production data, especially when media must be removed. For other stable site text, replace the local provider at the build boundary with the future source adapter, retaining the typed contract. Moving to Google Drive requires that server-side adapter and configuration; no UI rewrite is intended. Do not put API keys in JSON or browser code.

### Scope and outstanding verification

This is a development preview only, marked noindex/nofollow. The original logo is reused from the repository. Hero artwork and testimonial cards are clearly labeled placeholders, not actual hospital photos or reviews. The public Maps listing and matching directories supply the preview address and telephone (checked 2026-12-15). Email and social accounts remain unset pending institutional confirmation. The directions/reviews link targets the listed Google place ID; the iframe uses a name-and-address search and its exact pin must still be visually verified. Confirm all institutional contact details before production. Inner routes and policy pages are navigation placeholders. No contact form, Drive, Google credentials, serverless proxy or real patient/review content has been implemented.

This iteration uses Next.js App Router, React, TypeScript, static export and shared plain CSS design tokens (no additional UI framework, animation or carousel dependency). Tailwind was proposed earlier; it is not introduced here to keep this first slice simple. Verify the build, browser navigation, portrait/landscape, keyboard, image viewer, carousel, map, accessibility and performance before deployment. Do not publish the preview as the hospital website.
