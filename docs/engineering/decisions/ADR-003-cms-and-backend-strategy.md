# ADR-003: CMS and Phased Backend Strategy

- Status: Accepted
- Date: 2026-12-14
- Scope: Phase 1 content delivery and Phase 2 backend direction
- Related: [ADR-001](ADR-001-testing-infrastructure.md), [ADR-002](ADR-002-doctors-page-architecture.md), [Technology stack](../TECH_STACK.md)

## Context

Matrika Phase 1 is primarily an informational website. Authorized hospital staff should be able to manage content without editing application code or using GitHub. Keep infrastructure and ongoing maintenance minimal, protect Google API keys from browser exposure, preserve SEO and performance, and avoid unnecessary hosting-provider lock-in. A proper backend and admin portal are planned for the next phase.

## Options considered

- Direct browser requests to Google Drive/Sheets APIs: simple but exposes API keys to browser users.
- Keyless public published links: simple for some content, but less consistent programmatic access; not the selected integration.
- Private Drive with service-account or OAuth access: unnecessary complexity for deliberately public website content.
- Google Drive/Sheets CMS with server-side API integration and a lightweight cached serverless proxy: selected.
- Dedicated backend, database and custom admin portal in Phase 1: deferred to Phase 2.

## Accepted decision — Phase 1

- Use Google Drive and Google Sheets as a lightweight CMS: Sheets for structured content, Drive for media and other approved source files.
- Use official Google Drive v3 and Sheets v4 REST APIs with API keys.
- Public read, restricted write: use a dedicated CMS folder containing only information approved for public release. Grant public viewer access as needed; only explicitly authorized Google accounts can edit. Google handles editor authentication and authorization. Check institutional Workspace sharing policies before implementation.
- Do not use a service account, OAuth flow, dedicated CMS admin portal, application database or dedicated always-running backend for this initial public CMS.
- Keep Google API keys server-side: build environment secrets for build-time fetching and serverless runtime secrets for dynamic fetching. Never include keys in browser bundles, generated HTML, public assets, responses, logs or Git. Restrict keys to the required APIs; use separate build/runtime keys and compatible application restrictions where practical. Do not assume browser referrer restrictions are suitable for server-side requests.
- Use Cloudflare Pages Functions as the lightweight serverless proxy for testing and initial deployment on Cloudflare. Production hosting remains open under ADR-001.
- Expose only purpose-specific read-only endpoints (e.g., /api/announcements), not a generic Drive proxy accepting arbitrary file IDs or upstream URLs. The public API may be called directly; the objective is to protect credentials and control upstream usage, not to make public data confidential.
- Use mixed fetching: pre-render stable and SEO-critical content during builds; fetch frequently changing content at runtime via the cached proxy where needed. The main website must not depend on runtime CMS requests to render core content.
- Optimize media and serve static copies through the website CDN where appropriate, rather than treating Drive as a production image CDN.
- Keep CMS data access separate from UI components. Normalize and validate upstream content in a provider-independent content layer; isolate Cloudflare-specific request handling, secrets and cache integration in a thin adapter. Prefer standard HTTP and Fetch APIs and relative frontend API paths.

## Reliability, security and performance

- Apply schema validation, safe rendering, request timeouts, suitable caching, upstream quota monitoring and abuse controls. Avoid exposing arbitrary upstream errors or credentials.
- Where appropriate, retain a last-known-good response or use a safe fallback if Google APIs are unavailable. Do not present stale availability as confirmed booking inventory.
- Only public, institution-approved content belongs in the public CMS. Hidden rows, inactive records and unlisted files are not private. Never store patient records, credentials or confidential internal information there.
- A cache miss adds a network hop; cache hits avoid an upstream Google request. Build-time content avoids runtime Google dependencies entirely. Actual performance must be measured on representative mobile devices and connections; faster performance than the competitor is a goal, not a guarantee.
- Suggested cache durations and performance budgets discussed previously (such as five-minute caching for announcements/timings) are proposals, not finalized acceptance criteria.

## Accepted direction — Phase 2

**Decision update (2026-12-15):** The Phase 2 backend and data-storage direction below is superseded by [ADR-011](ADR-011-phase-2-backend-and-data-architecture.md), which selects a Node.js-based backend with JSON/NoSQL-style content storage and relational SQL for dynamic data. Phase 1 decisions remain accepted. The following paragraphs are retained for historical context.

Introduce a proper application backend and an authenticated administration portal in the next phase. Plan a dedicated database for transactional workflows when those requirements are defined. Potential features include appointment scheduling, doctor availability management, staff operations and payments; exact scope and sequencing are not yet approved.

Google Drive/Sheets may continue as the informational content source alongside the new backend, or be replaced with a dedicated CMS/database later. Preserve the content-provider boundary so that this choice does not require rewriting the public UI. Backend framework, database engine, authentication provider, object storage, deployment provider, admin portal scope and payment integration remain undecided.

Patient/transaction data must be kept separate from the public CMS. Before enabling such features, plan access control, privacy and applicable compliance, secure storage, backups, monitoring, booking concurrency and payment security.

## Migration and consequences

- Phase 1 remains predominantly static but includes a small server-side read-only runtime layer. This clarifies ADR-001's earlier no-dedicated-backend baseline; no dedicated application server or database is being introduced in Phase 1.
- Static frontend output and Google CMS content remain portable. If moving from Cloudflare to Firebase/another host, migrate the thin serverless adapter, API routing, secrets, cache behavior and deployment configuration; regression-test the endpoints and frontend. Provider-specific functions are not automatically portable.
- Firebase-hosted server-side functions may require a billing-enabled plan; reevaluate provider terms, free allowances and costs before production migration.
- Build-time content changes require a rebuild/redeploy; runtime changes appear after a successful fetch/cache refresh.

## Deferred implementation details

CMS folder structure, Sheets schema, file identifiers, exact build-time/runtime split beyond ADR-002, update triggers, endpoints, cache TTLs, fallback rules, quotas, key configuration, frontend framework and production hosting will be finalized separately.

Documentation only: no code, Google Cloud project, API keys, Drive sharing, Cloudflare deployment or admin portal has been created by this decision.
