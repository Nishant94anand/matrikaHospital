# Phase 2 — Free-tier learning and testing guide

- Recorded: 2026-12-15
- Status: Accepted deployment sequence (2026-12-15); individual free-tier services and production sizing remain subject to verification.
- Related: [ADR-011 — Phase 2 backend and data architecture](decisions/ADR-011-phase-2-backend-and-data-architecture.md)

## Objective

Build and deploy a real Node.js backend, practice SQL and document-oriented persistence, Google authentication, application authorization, API testing, Docker and CI/CD without recurring infrastructure spend where free allowances permit. Use synthetic data only. Keep the existing Phase 1 website and production configuration unchanged.

## Suggested stack

| Component | Learning provider | Notes |
| --- | --- | --- |
| Public/admin frontend | [Cloudflare Pages](https://pages.cloudflare.com/) or serve a static admin build from Node.js | Free static hosting; dynamic Next.js runtime needs a compatible deployment target. |
| Node.js backend | [Render](https://render.com/docs/free) | Free web service; use Docker for deployment portability. |
| SQL | [Neon PostgreSQL](https://neon.com/pricing) | Free-plan allowances; durable relational data within limits. |
| NoSQL | [MongoDB Atlas](https://www.mongodb.com/pricing) | Optional free cluster for explicit NoSQL practice, not an approved production dependency. |
| Authentication | [Google Identity Services](https://developers.google.com/identity/gsi/web) | Personal Google accounts are sufficient for learning. |
| Source control / CI | GitHub / GitHub Actions | Subject to account and runner allowances. |
| API testing | curl or Postman | Test public and protected endpoints. |

Target recurring hosting cost: zero within eligible free quotas. This is a planning target, not a guarantee. Provider plans, regional availability, card requirements and quotas must be checked at signup. Do not activate paid resources inadvertently.

## Stage 1 — Local development (no cloud bill)

1. Use a supported Node.js LTS release, TypeScript and a simple modular backend. Express is a candidate; Next.js Route Handlers are also a candidate per ADR-011.
2. Run PostgreSQL and optionally MongoDB using Docker Compose with named persistent volumes. Keep DB ports unpublished unless a local-only binding is needed for development.
3. Create SQL migrations and seed fake users, privileges and enquiries. Use JSON documents for editorial content, following ADR-011; optionally practice a MongoDB implementation separately.
4. Implement a health endpoint, enquiry creation and protected admin retrieval. Validate inputs, use parameterized queries and test constraints/transactions.
5. Create a separate Google OAuth web client for localhost. Verify Google ID tokens on the server; check signature, audience, issuer, expiry and verified email. For pre-provisioned Gmail accounts, bind the Google `sub` once; subsequently resolve by `sub` and check privileges using the internal user ID. Never overwrite a bound identity automatically.
6. Start with one application privilege, `SUPER_ADMIN`. Deny unregistered/inactive users and users without the privilege. Use server-side sessions, secure cookies in HTTPS environments, CSRF and replay protection; keep session state out of process memory for cloud deployment.

## Stage 2 — Deploy to free cloud services

### PostgreSQL (Neon)

- Create a personal learning project, database and dedicated application role. Use a separate migration role where practical.
- Obtain the TLS-enabled connection string and store it as `DATABASE_URL` in backend environment settings, not Git. Use a small connection pool or provider pooling endpoint as appropriate.
- Run schema migrations and synthetic seeds. Verify persistence after application restarts.

### MongoDB Atlas (optional)

- Create a free learning cluster, database and least-privileged database user. Obtain the connection URI and store it as `MONGODB_URI`.
- Configure network access for the backend's documented outbound IP ranges when supported. Do not assume free tiers provide private VPC connectivity; avoid unrestricted IP allowlists. Use TLS and unique credentials. If secure connectivity is impractical on the free plan, keep MongoDB local for learning instead.
- Practice document schema validation, CRUD and indexing with fake editorial content. Keep binary files outside database documents.

### Render backend

1. Create a separate learning service connected to the intended repository/branch (or an isolated practice repository). Never point the service at production credentials.
2. Choose the free web service and Docker runtime. Set the Dockerfile path and build context to the backend location once chosen.
3. Use the version-controlled Dockerfile to build and start the service. Bind the HTTP server to `0.0.0.0` and the provider's `PORT` environment variable.
4. Configure secrets: `DATABASE_URL`, optional `MONGODB_URI`, `GOOGLE_CLIENT_ID`, `SESSION_SECRET`, and an explicit allowed frontend origin if needed. Do not commit `.env` files. The Google client ID is public; any client secret must remain server-side.
5. Configure a health check and deploy. Render supplies an HTTPS service URL such as `https://matrika-learning-api.onrender.com` (illustrative, not reserved).
6. Free services may sleep after inactivity, cold-start on the next request, have ephemeral filesystems and usage limits. Do not rely on local filesystem persistence or continuous background processes. Check [Render free service limitations](https://render.com/docs/free).

### Frontend and Google authentication

- Deploy a static build to Cloudflare Pages if compatible, or serve the admin build and `/api` from the same Node.js origin. For authenticated learning flows, same-origin deployment is preferred to avoid cross-site cookie restrictions.
- Register the exact development and deployed HTTPS origins with Google Auth Platform. Use a separate test OAuth client, configure audience/test users as appropriate, and request only basic identity information. Gmail inbox permissions are unnecessary for login.
- If the frontend and API are on different sites, explicitly design CORS, cookie scope, SameSite and CSRF protections; do not assume `credentials: include` alone solves third-party cookie blocking. Do not use wildcard credentialed CORS.

## Stage 3 — Hostinger VPS testing (accepted next step)

After Render testing passes, and only after approval to incur VPS costs, provision an India-region Hostinger VPS in a client-owned account. KVM 2 (2 vCPU, 8 GB RAM) is a sizing candidate, not a purchased or final plan. Verify checkout, renewal rates, region and terms. Keep Phase 1 Cloudflare hosting unchanged.

- Harden Ubuntu, configure restricted key-based SSH, firewall, OS updates and Docker Engine/Compose. Use Cloudflare Tunnel as a candidate for HTTPS ingress; do not publish database ports. Nginx is optional if routing requires it.
- Deploy the same tested application image or build from the same Dockerfile and pinned release; configure provider-specific networking outside business logic.
- Run PostgreSQL and the selected durable JSON/document store using isolated networks, persistent volumes and least-privilege credentials. MongoDB is optional, consistent with ADR-011. Use fresh synthetic data and version-controlled migrations instead of copying Render test data into production.
- Use a separate test hostname (e.g. `test.<hospital-domain>`), OAuth client, session secret, database credentials and backup destination/prefix. Protect test endpoints from unauthorized access and indexing.
- Verify container restarts, persistent storage, Google login, `SUPER_ADMIN` authorization, TLS, private DB networking, logs, health checks, resource consumption, deployment rollback and encrypted off-server backup restoration. Perform load testing before any real data or live workloads are present.

## Stage 4 — Hostinger VPS production (only after acceptance)

The initial target is a single inexpensive self-managed VPS for one hospital and four doctor-owners, not enterprise-scale infrastructure. Reuse the validated Hostinger setup. Production activation requires client approval, verified privacy/security and recovery requirements, and a defined maintenance owner.

- Promote the validated immutable image digest (or reproduce the same pinned build) to a production Compose project; keep production credentials, OAuth client, networks and volumes separate. If using the same VPS, stop the test stack when unnecessary; enforce resource limits if retaining it, and never run aggressive tests against the shared live host. Same-host testing is not full fault isolation; prefer local/Render for routine tests after launch.
- Initialize a clean production database with migrations; provision only approved owner accounts and the single `SUPER_ADMIN` privilege. Do not migrate synthetic test records. Any later real-data migration needs a separately approved export/restore and reconciliation plan.
- Configure production HTTPS, admin/API hostname routing, secure cookies, least-privilege DB accounts, monitoring and audit logging. Retain the existing Workspace subscription and its email DNS records. No additional Workspace licenses assumed; actual Google accounts and OAuth audience to be verified.
- Schedule encrypted off-server backups and test restoration; agree recovery objectives and downtime tolerance with client. Single VPS is a single point of failure. Keep static public website/direct contact available independently where feasible. Establish patching, incident response and restore ownership.
- Use GitHub CI to test and build a versioned container image; release after manual approval, run compatible migrations, verify health and smoke tests, and document rollback. Image rollback alone does not reverse database migrations.
- Do not add Kubernetes, microservices, dedicated load balancers, replication or autoscaling unless requirements change. This is for website administration/enquiries and approved basic operations, not a clinical-records system by default.

## Portability contract

Use a standard Node.js runtime, one Dockerfile, versioned dependencies and migrations, environment-based configuration (`PORT`, `DATABASE_URL`, optional `MONGODB_URI`, OAuth configuration and session secrets), and standard database drivers. Avoid provider-specific business logic. Render uses its Docker web service; Hostinger uses Docker Compose with infrastructure managed by the engineer. Environment URLs, credentials, TLS settings, storage, networking and release configuration change between hosts, not the intended application behavior. Standard `pg_dump`/`pg_restore` can transfer PostgreSQL data if ever needed; check versions/extensions/roles and verify restoration. For initial production, create a clean database instead.

## Optional infrastructure learning alternatives (not the selected path)

| Option | What to learn | Caveats |
| --- | --- | --- |
| [Google Cloud Run](https://cloud.google.com/run/pricing) | Container builds, registry, revisions, scale-to-zero, cloud IAM | Billing setup may be required; free compute allowances do not cover every networking, registry or database charge. Set budget alerts and resource limits. |
| [Oracle Cloud Free Tier](https://www.oracle.com/cloud/free/) | Full Linux VM, SSH, Docker Compose, Nginx, firewall, private DB networking, backups | Capacity and eligibility vary; idle free instances may be reclaimed. Verify current terms. |
| Low-cost paid VPS | Same VM skills without depending on free capacity | Optional later; not part of the zero-cost target. |

For a VM, expose HTTPS through a reverse proxy only, restrict SSH, keep database ports private, enable database authentication, separate migration and runtime accounts, and practice backup/restore. A single VM is not inherently highly available.

## Verification checklist

- [ ] Public health endpoint responds over HTTPS.
- [ ] SQL record survives backend restart/redeploy; optional MongoDB document survives too.
- [ ] Authorized Google account logs in and receives a session; unregistered account is denied.
- [ ] Revoking `SUPER_ADMIN` or deactivating an account blocks protected operations, including existing sessions.
- [ ] Invalid/expired tokens and unauthorized API requests fail safely.
- [ ] Database credentials are not in frontend bundles, logs or Git history.
- [ ] Direct DB connectivity is restricted as far as the learning provider allows; production requires a separate security design.
- [ ] CI runs lint, type checks and tests; deployment can be repeated from a clean checkout.
- [ ] Free-tier usage, idle behavior, retention and backup constraints are recorded; no real hospital or patient data is uploaded.

## Production boundary

Free-tier services are for disposable practice and synthetic testing, not the approved Matrika production architecture. Reassess security, private networking, uptime, backups and tested recovery, region, ownership, billing and operational support before any production migration. The agreed path is Docker-based local development -> Render free testing -> Hostinger VPS testing -> Hostinger VPS production after explicit approval. Other providers are fallback candidates, not the selected path. Keep learning and production environments, OAuth clients, credentials and databases separate. No infrastructure purchases, application changes or deployment are authorized by this guide alone.
