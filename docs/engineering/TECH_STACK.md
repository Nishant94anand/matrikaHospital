# Technology Stack

Last updated: 2026-12-15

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
| CMS | Google Drive + Google Sheets (public read, authorized Google account editors) |
| CMS integration | Google Drive v3 / Sheets v4 REST APIs, server-side API keys |
| Runtime backend | Lightweight cached read-only Cloudflare Pages Functions proxy |
| Content fetching | Mixed build-time static generation + selective runtime fetching |
| Dedicated backend / database | Deferred to Phase 2 |
| Admin portal | Phase 2 |
| Contact Us | Static direct links: Maps, mailto, tel, WhatsApp click-to-chat; no enquiry capture |
| Production hosting | Deferred |

See [ADR-001](decisions/ADR-001-testing-infrastructure.md) for testing infrastructure, [ADR-002](decisions/ADR-002-doctors-page-architecture.md) for doctor profile architecture and [ADR-003](decisions/ADR-003-cms-and-backend-strategy.md) for the accepted CMS and phased backend strategy.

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
- Phase 2 accepted direction: Node.js-based application backend and authenticated admin portal, using a hybrid JSON/NoSQL-style content store and relational SQL storage for dynamic/transactional application data. See [ADR-011](decisions/ADR-011-phase-2-backend-and-data-architecture.md).
- Content: structured JSON documents behind the shared content provider; no separate NoSQL database engine is required unless justified. Dynamic data: SQL with appropriate transactions and constraints. Media: separate object/blob storage is a candidate, not a selected provider.
- Phase 2 enquiry management: first-party form, private SQL enquiry table and authenticated hospital admin portal (ADR-007). Other possible features: visitor counter, appointment booking, doctor scheduling and payments; detailed scope and sequencing remain open. Phase 1 direct-contact and editorial CMS decisions remain separate.
- Phase 2 deployment direction (accepted 2026-12-15): Docker-based local development -> Render free-tier testing -> Hostinger VPS testing -> Hostinger VPS production after client approval. Keep environments isolated, promote the same validated application image and use fresh production data. See [Phase 2 testing and deployment guide](PHASE_2_FREE_TESTING_GUIDE.md).
- Phase 2 backend framework, SQL engine, JSON persistence mechanism, exact hosting plan/region and supporting infrastructure, object storage provider, authentication provider, transactional API design and payment provider remain to be finalized.
- Project-wide implementation preference: fulfill all accepted functional and non-functional requirements using the simplest maintainable solution; avoid speculative infrastructure and abstractions. See [engineering instructions](../../AGENTS.md).
- Preserve hosting portability; assess privacy, security, backups, reliability and costs before handling patient information or payments.
