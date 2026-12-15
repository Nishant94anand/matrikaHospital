# Phase 2 — Free-tier learning and testing guide

- Recorded: 2026-12-15
- Status: Proposed learning environment; not a production hosting decision.
- Related: [ADR-011 — Phase 2 backend and data architecture](decisions/ADR-011-phase-2-backend-and-data-architecture.md)

## Objective

Build and deploy a real Node.js backend, practice SQL and document-oriented persistence, Google authentication, application authorization, API testing, Docker and CI/CD without recurring infrastructure spend where free allowances permit. Use synthetic data only. Keep the existing Phase 1 website and production configuration unchanged.

## Suggested stack

| Component | Learning provider | Notes |
| --- | --- | --- |
| Public/admin frontend | [Cloudflare Pages](https://pages.cloudflare.com/) or serve a static admin build from Node.js | Free static hosting; dynamic Next.js runtime needs a compatible deployment target. |
| Node.js backend | [Render](https://render.com/docs/free) | Free web service; native Node.js or Docker. |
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
2. Choose the free web service, Node.js runtime or Docker. Set the root directory to the backend location once chosen.
3. Example native build command: `npm ci && npm run build`; start command: `npm start`. Adapt to actual scripts; Docker is an alternative. Bind the HTTP server to `0.0.0.0` and the provider's `PORT` environment variable.
4. Configure secrets: `DATABASE_URL`, optional `MONGODB_URI`, `GOOGLE_CLIENT_ID`, `SESSION_SECRET`, and an explicit allowed frontend origin if needed. Do not commit `.env` files. The Google client ID is public; any client secret must remain server-side.
5. Configure a health check and deploy. Render supplies an HTTPS service URL such as `https://matrika-learning-api.onrender.com` (illustrative, not reserved).
6. Free services may sleep after inactivity, cold-start on the next request, have ephemeral filesystems and usage limits. Do not rely on local filesystem persistence or continuous background processes. Check [Render free service limitations](https://render.com/docs/free).

### Frontend and Google authentication

- Deploy a static build to Cloudflare Pages if compatible, or serve the admin build and `/api` from the same Node.js origin. For authenticated learning flows, same-origin deployment is preferred to avoid cross-site cookie restrictions.
- Register the exact development and deployed HTTPS origins with Google Auth Platform. Use a separate test OAuth client, configure audience/test users as appropriate, and request only basic identity information. Gmail inbox permissions are unnecessary for login.
- If the frontend and API are on different sites, explicitly design CORS, cookie scope, SameSite and CSRF protections; do not assume `credentials: include` alone solves third-party cookie blocking. Do not use wildcard credentialed CORS.

## Stage 3 — Alternative infrastructure learning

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

Free-tier services are for disposable practice and synthetic testing, not the approved Matrika production architecture. Reassess security, private networking, uptime, backups and tested recovery, region, ownership, billing and operational support before any production migration. Cloud Run, Cloud SQL and managed document storage are candidates, not approved choices. Keep learning and production environments, OAuth clients, credentials and databases separate. No infrastructure or application changes are authorized by this guide.
