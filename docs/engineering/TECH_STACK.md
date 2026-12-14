# Technology Stack

Last updated: 2026-12-14

## Phase 1 scope

A predominantly static, professional hospital website. Requirements are being finalized incrementally. Do not initialize application code until authorized.

## Accepted baseline

| Component | Decision |
| --- | --- |
| Development | Local machine |
| Source control | Git + GitHub |
| Repository | Nishant94anand/matrikaHospital |
| Testing hosting | Cloudflare Pages free tier |
| Testing URL | Provider-assigned URL |
| Deployment approach | GitHub-integrated automatic deployment |
| Backend / database | Not required for initial static scope |
| Production hosting | Deferred |

See [ADR-001](decisions/ADR-001-testing-infrastructure.md) for rationale and consequences.

## Proposed frontend stack — not yet approved

| Component | Proposal |
| --- | --- |
| Framework | Next.js (App Router) + React |
| Language | TypeScript |
| Styling | Tailwind CSS |
| Rendering | Static export |
| Development tools | Node.js LTS + npm |
| Build command | npm run build |
| Build output | out/ |
| Local development URL | http://localhost:3000 (default) |

React + Vite, Astro and Angular were discussed as alternatives. Next.js is the proposed choice for pre-rendered pages, SEO and future extensibility, but the framework, language and styling decisions remain open. Exact versions will be selected at implementation time.

## Proposed workflow

Local development -> GitHub -> Cloudflare Pages -> stakeholder review.

A main/develop branch strategy with preview deployments was suggested but is not finalized. Testing sites should avoid unintended search indexing and use access restrictions if required. No actual build, deployment or branches are created by these documents.

## Future production and Phase 2

- Production hosting: evaluate Cloudflare Pages versus traditional Firebase Hosting before launch; Firebase App Hosting is not required for the static phase.
- Custom domain: institution-owned; configure DNS and HTTPS at launch.
- Possible future features: appointment booking, doctor scheduling, payments and administration.
- Backend, database, authentication, APIs and payment provider are undecided.
- Preserve hosting portability; assess privacy, security, backups, reliability and costs before handling patient information or payments.
