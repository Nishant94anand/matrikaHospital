# About Us local content preview

Implemented on the Phase 1 development branch, 2026-12-15.

- Source: Matrika Website (1).pdf, page 2 (Our Journey prose and original archival photograph; JPEG extracted byte-for-byte), page 4 (uncrossed final Vision and Mission text). Editorial adaptation preserves the institutional intent. Confirm wording and permission to publish the photo before release.
- The director message (page 3), careers/awards (page 5), and nursing/staff (page 6) had headings/notes but no substantive approved copy. Suggested text is explicitly tagged as unverified AI-generated content. No named director attribution, fabricated awards, actual staff identities or confirmed vacancies are implied.
- Five original SVG placeholder illustrations are used for sections without supplied photos. The caption of every illustration identifies it as a placeholder, not an actual hospital photo.
- The handwritten draft on page 1 includes contact information, but it does not establish an approved careers email. Leave Careers recipient null until the institution approves a recipient. The shared site email remains unchanged.
- Six nested About Us routes and the /about default alias reuse the existing shared layout. The alias renders Our Journey and has noindex metadata to avoid duplicate indexable content; a final production canonical/redirect can be established when a domain is confirmed.
- Desktop sidebar is sticky below the shared sticky header; mobile uses the existing nested global menu, no second sidebar.
- Content is stored in src/content/about.json with image references to public/media/about. A single renderer reads the typed content provider; future NoSQL/JSON or other approved storage integration replaces the provider, not the renderer. Local JSON changes require rebuilding the static site.
- Draft labels must remain until institutional approval. No Google Drive/SQL/NoSQL provisioning or backend changes in this iteration.
- Validate with npm test, npm run typecheck, npm run build, and responsive/browser navigation tests before publishing. This branch is a noindex development preview.
