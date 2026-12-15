# ADR-011: Phase 2 Node.js Backend and Hybrid Data Architecture

- Status: Accepted
- Date: 2026-12-15
- Scope: Phase 2 backend and persistence architecture; project-wide implementation simplicity
- Related: [ADR-003](ADR-003-cms-and-backend-strategy.md), [ADR-007](ADR-007-contact-us-and-enquiry-architecture.md), [Technology stack](../TECH_STACK.md), [Engineering instructions](../../../AGENTS.md)
- Supersedes only the Phase 2 backend and data-storage direction in ADR-003. Phase 1 decisions remain unchanged.

## Context

Phase 1 is a predominantly static public hospital website with a lightweight serverless integration layer. Phase 2 will introduce a proper application backend and authenticated administration capabilities. Website content and operational data have different storage and consistency requirements. The owner has selected Node.js and a hybrid JSON/NoSQL-style plus relational SQL approach, with simplicity as an explicit implementation preference.

## Accepted decision

| Layer | Decision |
| --- | --- |
| Backend | Node.js-based application backend |
| Content data | JSON documents (NoSQL-style document model) |
| Dynamic application data | Relational SQL database |
| Media | Keep binary media separate from structured data; object/blob storage is a candidate |
| Implementation | Simplest maintainable solution that satisfies all accepted requirements |

Use the existing provider boundary to isolate content access from UI components. Store descriptive and editorial website content (institutional information, navigation, doctor biographies, service descriptions, gallery metadata and similar content) as structured, validated JSON documents. JSON files or objects can fulfill the document-model requirement; this does not mandate MongoDB or another dedicated NoSQL database. Select durable storage and authorized update mechanisms for runtime-editable documents. Bundled read-only JSON is appropriate for stable content; ephemeral runtime files are not durable storage.

Use SQL for changing operational records requiring reliable persistence, queries, concurrency control or transactional integrity. Examples include visit counters, enquiries, booking records, doctor availability and payment records if those features are approved. Apply atomic updates, constraints and transactions where needed. Editorial content remains JSON even if an administrator updates it at runtime; the distinction is the nature of the data, not merely whether it can change. Store references to images and files rather than embedding binary media in JSON or relational records by default.

## Implementation preference — simplicity first

- Meet all agreed functional and non-functional requirements, including accessibility, responsiveness, security, privacy, reliability, performance and maintainability.
- Prefer a straightforward modular application, conventional framework features, reusable components and clear data contracts. Avoid microservices, extra frameworks, duplicated storage, generic abstraction layers and speculative features unless a concrete requirement justifies them.
- Keep frontend and backend in the existing repository by default. A unified Next.js backend is a candidate; a separate Node.js service is not mandatory. Choose runtime and deployment arrangements based on actual requirements and compatibility, not architectural fashion.
- Introduce only the storage services and dependencies that are needed. Keep design extensible at real boundaries without building unused adapters or capabilities prematurely.
- Simplicity does not justify omitting validation, secure access, persistence guarantees, testing, backups or required safeguards. Prefer the least complicated correct implementation.

## Enquiry management — accepted Phase 2 scope

Owner decision (2026-12-15): first-party enquiry form, dedicated SQL enquiry table and authenticated hospital admin management are Phase 2. Phase 1 only offers direct contact links; no Google Sheets enquiry register, third-party form service or enquiry API. See revised ADR-007. Design detailed data fields, staff roles, validation, retention and security before implementation.

## Phase boundary and migration

Do not convert the current Phase 1 static implementation or Google Drive/Sheets workflows merely because this Phase 2 decision is accepted. Preserve the public content contract and UI components. Evaluate and approve any migration of existing CMS content or private enquiry records separately; use a verified migration and rollback plan. Do not place patient information, credentials or private operational records in public JSON, public buckets or Git.

## Accepted deployment sequence — 2026-12-15

Use a Docker-based, portable Node.js application. Develop locally, deploy to Render for free-tier synthetic-data testing, then validate on a Hostinger VPS before promoting to a separately configured Hostinger production environment after client approval. Reuse the same application artifact and versioned migrations; keep secrets, OAuth clients and databases isolated. Start with a simple single-VPS production topology, subject to sizing, security, backup/recovery and operational acceptance. The existing Phase 1 deployment remains unchanged. See [Phase 2 testing and deployment guide](../PHASE_2_FREE_TESTING_GUIDE.md) for the full sequence and release gates.

## Deferred choices

Exact backend framework (including whether Next.js Route Handlers suffice), relational database engine, schema, JSON storage implementation, exact hosting plans and region, object storage provider, admin feature scope, API contracts, authentication, deployment configuration, migration schedule and costs remain open. Cloudflare Workers/R2 and other hosting options discussed earlier remain alternatives or supporting-service candidates; Render testing and Hostinger VPS testing/production are the accepted deployment direction. Evaluate runtime compatibility with Node.js requirements before choosing hosting.

Documentation only. No backend, SQL database, NoSQL engine, storage bucket or deployment is provisioned by this decision.
