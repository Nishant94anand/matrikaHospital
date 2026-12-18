# Matrika — Phase 1 Plan to Production & Launch Runbook

- Date: 2026-12-15 (IST)
- Status: Owner-requested planning document; implementation and launch gates are pending unless verified in the progress tracker.
- Repository: [matrikaHospital](https://github.com/Nishant94anand/matrikaHospital)
- Working branch: `users/nishant/landing-page-without-drive`
- Existing PR: [#1 → main](https://github.com/Nishant94anand/matrikaHospital/pull/1)
- Existing DEV: https://matrika-hospital-dev.pages.dev/
- Official domain, registrar, account ownership and go-live date: **TBD — confirm with owner/client**.
- Read alongside [PROGRESS_TRACKER.md](../../PROGRESS_TRACKER.md), [AGENTS.md](../../AGENTS.md), [README.md](../../README.md), [NFRs](NON_FUNCTIONAL_REQUIREMENTS.md), [ADR-003](decisions/ADR-003-cms-and-backend-strategy.md), [ADR-007](decisions/ADR-007-contact-us-and-enquiry-architecture.md), [ADR-009](decisions/ADR-009-homepage-architecture-and-media-showcase.md) and [ADR-011](decisions/ADR-011-phase-2-backend-and-data-architecture.md).

## 1. Goal, baseline and scope

Turn the current stakeholder preview into the official, approved, secure, performant, searchable hospital website with a reproducible release process, isolated DEV and PROD, and minimal ongoing hosting expense. This runbook captures the 15 December production planning discussion; it is not a new architecture decision overriding accepted ADRs or a permission to merge, change DNS or publish.

Verified repository baseline at planning time: Next.js 16 / React 19 / TypeScript, Node 22, static export (`output: 'export'`, `trailingSlash: true`, unoptimized Next image setting), build directory `out/`, local JSON provider and local media. All six primary sections (Home, About Us, Doctors, Services, Gallery, Contact Us) are implemented for review. Tracker records 28 configured URLs including About default duplication and three draft policies; regenerate actual route inventory before launch. Main currently contains documentation rather than the application; PR #1 is not merged. DEV is Git-connected and owner-confirmed live; exact deployed SHA and complete test results not independently verified. Repo is public. No lockfile at time of review. Preview contacts, media and medical/institutional drafts need approval.

Phase 1 remains informational, with direct phone/email/WhatsApp/directions actions and the accepted public editorial CMS. No patient account, booking engine, enquiry persistence, SQL database, custom admin or dedicated Node server in this release. Phase 2 follows ADR-011 (Node backend, SQL operational data, JSON-style editorial content); no external enquiry processor. Do not introduce a paid VPS, containers, Kubernetes or a separate backend merely to launch a static site.

**CMS gate:** ADR-003 remains accepted: Google Sheets structured data, Google Drive approved media, restricted editors/public approved content, build-time SEO-critical data and a thin cached read-only Pages Functions runtime adapter where needed, server-side API keys. This integration is not implemented yet. Complete and validate it for Phase 1, or obtain explicit owner/client approval to defer it and record the revised scope/ADR decision before launching a JSON-only release. Do not silently equate current UI completion with all Phase 1 requirements being satisfied.

## 2. Target topology and ownership

```
GitHub: Nishant94anand/matrikaHospital (one repository)
  users/nishant/landing-page-without-drive → DEV Pages project
     matrika-hospital-dev.pages.dev → restricted development review
  main → PROD Pages project (proposed name: matrika-hospital-prod)
     matrika-hospital-prod.pages.dev → approved temporary endpoint / redirect
     <official-domain> → canonical public hospital website

Registrar (registration/renewal) → Cloudflare authoritative DNS
     → PROD Pages custom domains → CDN / HTTPS
```

| Setting | DEV | PROD |
| --- | --- | --- |
| Pages project | Existing matrika-hospital-dev | New matrika-hospital-prod (name subject to availability) |
| Project production branch | Current working branch | main |
| Purpose | Developer/client review | Approved public release |
| Build | npm run build, out/, Node 22 | Same |
| Content | Test/approved public fixtures only | Approved institutional content only |
| Preview UI | Enabled | Disabled |
| Search | noindex/nofollow; access-controlled | indexable only after release approval |
| Canonical | Do not publish DEV as official | Actual HTTPS official domain |
| Auto deployment | Working branch | Approved merges to main |
| Extra preview branches | Restrict to needed branches, protect previews | Disable unless explicitly needed |
| Secrets/CMS | Separate least-privilege test configuration | Production-only credentials/source configuration |
| Domain | Existing pages.dev; optional protected dev subdomain later | Purchased root and optional www alias |

Separate Pages projects are the recommended approach to preserve existing DEV and simplify environment isolation. One Pages project with preview deployments is technically possible but not chosen for this proposal. The Pages setting called “production branch” is per-project; it does not imply the existing DEV site is official production. Avoid unnecessary branch renames. If introducing a long-lived develop branch later, explicitly coordinate with owner and update deployment config and tracker.

Protect main with PR review, required CI checks where available, no direct/force pushes and documented approval; actual GitHub rule configuration depends on plan and permissions. Use least privilege, MFA, recovery contacts and owner-controlled access for GitHub, Cloudflare, registrar, Google Cloud/CMS and Search Console. Document account owners and renewal responsibilities without committing credentials. Confirm whether public repo visibility is appropriate; if changing visibility, check integration access first. A private repo does not make a public site private.

## 3. Milestones and release sequencing

| Milestone | Deliverable / exit gate | Suggested responsibility | State |
| --- | --- | --- | --- |
| 1.1 | Final content, approved media/contact details and approval record | Hospital + owner | Pending |
| 1.2 | Accepted CMS integration or formally approved deferral | Engineering + owner/client | Pending |
| 1.3 | Hardening, deterministic builds, full QA evidence | Engineering | Pending |
| 1.4 | Separate PROD project and controlled CI/CD, release candidate | Engineering + owner | Pending |
| 1.5 | DNS inventory, domain, TLS and redirects verified | Registrar/DNS owner + engineering | Pending |
| 1.6 | SEO, monitoring and analytics foundations | Engineering + hospital | Pending |
| 1.7 | Final acceptance, authorized cutover, release verification | Owner/client + engineering | Pending |
| 1.8 | Tag, handover, maintenance and rollback documentation | Engineering + owner | Pending |

Parallelize 1.3 hardening, tests, DEV protection, environment configuration and SEO preparation while waiting for final content. Re-test after content/CMS changes. Prepare DNS without changing live delegation or public routing until approved. The final go/no-go must precede public activation; any earlier PROD candidate must remain protected or non-public with indexing disabled. If initial main merge is needed to build the candidate, obtain separate explicit merge approval; do not assume this document authorizes it.

## 4. Content and client acceptance checklist

- [ ] Confirm legal/public hospital name, logo, tagline, address, PIN, phone numbers, official email, WhatsApp, social profiles, opening hours and emergency/appointment wording. Confirm exact Google Maps pin, place identity and directions on actual mobile devices.
- [ ] Home: approved hero photos, accurate captions/alt text, authorized testimonials or hide the section if none; no invented ratings, reviews or patient stories.
- [ ] About: institutional history, director message attributed only after approval, vision/mission, awards/accreditations, nursing/staff and careers details. Do not invent awards, staffing or vacancies; enable careers email only with an official recipient.
- [ ] Doctors: approved names, portraits, qualifications, professional credentials, specialties, experience, biographies and available consultation details; confirm Dr. Rahul's actual details.
- [ ] Services: verify actual offered treatments and facilities, including whether IVF/andrology or other services are in-house or via partner centres; no unsupported clinical outcomes, guaranteed results or misleading claims. Medical team approves clinical copy.
- [ ] Gallery: replace placeholder illustrations, optimize real photos, confirm copyright and consent for publication; avoid identifiable patient or sensitive material without appropriate authorization.
- [ ] Contact: replace owner-supplied temporary DEV contacts with verified hospital contacts; test phone, mailto, WhatsApp and Maps actions. No patient-facing submissions in Phase 1. Remove or disable unavailable actions. Advise users not to send sensitive clinical records through unapproved channels.
- [ ] Review and approve all three policy drafts, privacy disclosures and other applicable institutional/legal obligations with the client; accurately describe analytics, third-party embeds and contact flows. Do not claim legal compliance solely because a policy exists.
- [ ] Remove unapproved drafts, placeholders, DEV banners and review labels from PROD only when replacement is approved. Hide incomplete optional sections/routes rather than falsely labeling them approved.
- [ ] Record approval of the exact content snapshot, media permissions and sign-off by authorized client representative; keep private approvals/consent records in an appropriate restricted location, not in this public repo.

Content entry points: `src/content/{site,homepage,about,doctors,services,gallery,contact,config}.json`, `public/content/homepage-media.json`, `public/media/` and the typed provider in `src/lib/content/`. Preserve existing data-driven routes, shared UI and content contracts. Rebuild static content; do not hardcode institution copy in UI. Remove obsolete assets and runtime fallback media, not just visible links. Treat public Git history and immutable deployment URLs as potentially persistent; if sensitive material/credentials were exposed, restrict access, rotate credentials and plan removal of old artifacts/history as appropriate.

## 5. CMS and environment implementation

- [ ] Confirm dedicated public-only CMS folder, Sheets schemas, approved media, editor permissions and Workspace sharing rules. No patient data, secrets or internal records; hidden rows/files are not private.
- [ ] Implement provider adapter using official Drive v3 / Sheets v4 APIs, schema validation and explicit allowlists. Fetch stable SEO-critical content at build; preserve runtime media behavior per ADR-009. Keep same-origin read-only endpoints, bounded timeout, cache and approved last-known-good/empty fallback. Avoid a generic arbitrary-file/URL proxy. Optimize/version media rather than loading huge originals.
- [ ] Configure separate build/runtime credentials and restrictions where practical; never embed keys in `NEXT_PUBLIC_*`, HTML, browser JSON, source control, logs or responses. Keep test and prod environments isolated.
- [ ] Define editorial workflow: who can edit, who approves/publicizes, when a rebuild is triggered, how runtime refresh works, how content is validated, and how urgent media removal is propagated to fallback snapshots, caches, static artifacts and old deployments. Record quotas and failure behavior.
- [ ] Test missing/invalid content, upstream timeout/quota failure, cache miss/hit, image failure, fallback accuracy and editor changes end-to-end. Keep core site usable if Google APIs fail.
- [ ] Implement explicit build-time site mode and public canonical base URL; proposed names `SITE_ENV=development|production` and `SITE_URL` (not existing settings). Prefer central validated configuration and derive existing `site.preview.enabled`, contact selection, metadata/robots, notices and output artifacts. Fail closed for missing/invalid PROD configuration rather than accidentally exposing DEV data or enabling indexing. Preserve accepted ADRs; avoid broad UI rewrites. Do not assume setting NODE_ENV or changing the Pages project name toggles preview behavior.
- [ ] Separate production readiness from indexability so a release candidate can be reviewed safely before enabling public indexing. Verify final built output and response headers, not just source config.

## 6. Engineering hardening and QA

### Build and CI
- [ ] Generate npm lockfile on verified Node 22 installation, commit it, use `npm ci` thereafter. Review resolved versions, dependency audit and security advisories; update compatible dependencies deliberately (do not blindly run audit fix --force).
- [ ] Run locally/CI in a clean checkout and preserve logs. Current package scripts: content tests, typecheck, build and postbuild static-export test (npm runs postbuild automatically); preview serves out/. Record commit SHA, Node/npm versions and results.
```bash
# First time, if lockfile still absent:
npm install
# review/commit package-lock.json; subsequent clean verification:
npm ci
npm run typecheck
npm test
npm run build
npm run preview
```
- [ ] Add/verify PR CI for clean install, typecheck, tests, build/postbuild, route assertions and relevant regression tests; block release on failure. Follow ADR-001; select browser automation tooling deliberately rather than assuming it already exists.
- [ ] Inspect out/ for expected HTML routes, assets, correct 404 behavior, metadata, robots/sitemap, no secrets, no unapproved public assets or DEV leakage. Check missing direct/nested routes and trailing-slash behavior. Record route inventory and link/status report.
- [ ] Review production build artifacts, console/network errors, dependencies, map embeds, cache headers and image optimization. Ensure no real personal data in tests.

### Browser, device and functional acceptance
- [ ] Test every published route for correct status and basic render; verify shared header/footer, nav/menu, active states, sidebar, back/forward, direct URLs, deep links, gallery filters/albums/swipe/viewer, hero autoplay/manual controls, testimonials, map and contact actions.
- [ ] Test 320/360/390/430 px mobile, landscape, 768/1024 tablet, 1366/1440 desktop, 1920/2560/3440 wide; intermediate widths, rotation, zoom and long/empty content. Use real Android Chrome and iOS Safari plus desktop Chrome, Safari, Firefox, Edge; record versions and actual coverage. No clipped controls, unintended overlap or horizontal overflow.
- [ ] Test keyboard navigation, focus visibility/restoration, dialog escape/close, screen reader names, headings/landmarks, skip link, contrast, text resize/reflow, alt text and reduced motion. Review autoplay against NFR/WCAG pause/stop requirements; hover/focus alone may not satisfy accessible persistent pause for automatically rotating content. Resolve or document/block as appropriate. Target WCAG 2.2 AA; automated scores do not prove conformance.
- [ ] Simulate slow/mobile networks, offline/CMS/map/image failures and empty data; maintain useful fallback and retry where appropriate. Confirm map location and directions independent of embed success.
- [ ] Optimize real photos (responsive variants, WebP/AVIF where appropriate, dimensions, first hero prioritized, offscreen assets lazy), minimize JS/CSS and third-party scripts, defer map. No need to replace Next static export.
- [ ] Measure representative production routes with Lighthouse/PageSpeed and mobile testing. NFR targets: LCP ≤2.5s, INP ≤200ms, CLS ≤0.1 at 75th percentile field visits; mobile Lighthouse ≥90 lab goal; initial homepage transfer ≤800KB provisional budget; cached CMS ≤150ms provisional goal. Define measurement context; lab data does not certify field INP/CWV. Record cold/warm data, deviations, remediation and approved exceptions.
- [ ] Use QA evidence log: date, commit/build URL, route, environment/device/browser, test expected/actual, pass/fail, evidence and owner for defects. Mandatory issues block release; no claims of tested behavior without evidence.

### Security, privacy, DEV protection
- [ ] Protect DEV default deployment URL and any branch/hash previews/custom hostnames, not just one preview alias; evaluate Cloudflare Access capabilities for each hostname and verify logged-out access denial. If a hostname cannot be protected via current setup, use a supported protected configuration or remove sensitive previews and document exposure; no real confidential content anywhere on public DEV/repo. noindex is not authentication.
- [ ] Keep DEV noindex/nofollow via generated meta and/or X-Robots-Tag; verify on all preview hosts. Do not rely on robots.txt alone for deindexing (blocked crawlers may not see noindex).
- [ ] Configure/test security headers using static `_headers` in exported output (e.g. X-Content-Type-Options: nosniff, Referrer-Policy, frame-ancestors or X-Frame-Options, appropriate Permissions-Policy, CSP tailored to required scripts/images/maps). Pages Functions must set their own headers where static rules do not apply. Test CSP with map/analytics and Next output; do not paste a policy that breaks the site. HSTS only after HTTPS and subdomain readiness; don't enable preload casually.
- [ ] Check no exposed keys/tokens, leaked temporary personal contacts, private data or debug output in repo/build/network; remove sensitive public assets and rotate compromised keys. No arbitrary CMS proxy or unrestricted upstream usage.
- [ ] Preserve client privacy; avoid advertising pixels, session replay or collecting patient-related browsing identifiers unnecessarily. Verify privacy notice and analytics configuration; no patient data in public CMS or analytics/logs.

## 7. Create PROD Pages deployment (after appropriate authorization)

1. Confirm DEV configuration and deployed commit in Cloudflare dashboard; leave existing project working. Record branch/build/env and permissions, limit DEV preview branches.
2. Prepare reviewed release candidate and CI checks. Obtain explicit approval before merging PR #1 to main. Use reviewed merge strategy; record resulting SHA. Protect main for future releases.
3. Cloudflare dashboard → Workers & Pages → Create application/project → Pages → Connect to Git. Select existing repository (authorize GitHub app access only as needed). Dashboard labels can change; verify current official docs.
4. Proposed configuration:

| Field | Value |
| --- | --- |
| Project | matrika-hospital-prod (check available) |
| Git repo | Nishant94anand/matrikaHospital |
| Production branch | main |
| Framework | Next.js Static HTML Export preset if available, or equivalent manual |
| Build command | npm run build |
| Build output | out |
| Root | repository root |
| NODE_VERSION | 22 (verify build image / .nvmrc and installed npm) |
| SITE_ENV / SITE_URL | Proposed validated production settings, after implementation |
| Secrets | Approved build/runtime CMS configuration if in scope |
| Automatic production deployments | Enabled after approval, with main PR checks |
| Preview branches | Disabled or strictly limited/protected |

5. Deploy and inspect Cloudflare build logs, postbuild output, successful status and exact commit. Review temporary pages.dev candidate using access controls or equivalent safe review mode; no public patient-facing launch until approval. Validate the same artifact intended for release (or revalidate exact rebuilt artifact if settings change). Keep DEV separate. If docs-only commits trigger builds, consider build watch paths later without skipping real configuration/content changes.
6. If the first candidate fails, diagnose build logs, install/version drift, env, route export, size limits or missing assets. Fix in DEV and repeat approval process; do not patch PROD manually. Record results.

## 8. Purchased domain, DNS and TLS cutover runbook

The purchased domain name and registrar are not known in this document. `matrikahospital.com` and `matrika-hospital-prod.pages.dev` below are examples, not confirmed assets. Prefer apex (without www) as primary subject to client approval. No transfer/re-purchase required solely to host with Pages.

### Before changing anything
- [ ] Confirm registrar, registrant/account owner, renewal date, MFA/recovery access, actual desired primary hostname, current DNS provider/nameservers, existing website/email/subdomains, DNSSEC/DS and CAA records. If domain is already active on Cloudflare in the proper account, skip nameserver migration.
- [ ] Export/record entire current DNS zone and nameservers (A/AAAA/CNAME/MX/TXT/SRV/CAA, SPF, DKIM, DMARC, verification and service records). Verify Cloudflare's import against original; auto-scan may miss records. Preserve mail, verification and unrelated hosts; mail records/hosts that must not be proxied remain DNS-only. Coordinate DNSSEC migration with registrar/provider guidance; stale DS can break resolution. Document old values and rollback plan.
- [ ] Confirm no conflicting records for apex/www, access permissions, change window and client authorization. If replacing an existing site, plan continuity and avoid destroying prior hosting. Lower applicable TTL in advance where appropriate; allow for resolver caching.

### Activate Cloudflare DNS (apex domain)
1. In correct Cloudflare account, Add a domain/site → actual purchased domain → Free plan (unless requirements justify paid). Review DNS records.
2. Cloudflare assigns two authoritative nameservers; copy actual values (not sample values). At current registrar, replace authoritative nameservers with those assigned. Do not change domain ownership or transfer registrar unnecessarily.
3. Confirm zone active, NS delegation, DNSSEC state, existing mail and service resolution. DNS activation may take time; verify via multiple resolvers, not a fixed promise. Re-enable DNSSEC safely after migration if applicable. For subdomain-only Pages use, external DNS CNAME can be supported without moving the apex zone; root/apex on Pages requires a Cloudflare zone in the Pages account.

### Attach custom domains to PROD only
4. Workers & Pages → matrika-hospital-prod → Custom domains → Set up a domain → actual primary apex. Complete Pages custom-domain association first; do not just add a CNAME without association. For www, add it as a custom domain as needed or configure an appropriate redirect hostname with valid TLS. Cloudflare can create DNS records for same-account managed zone.
5. Illustrative records (verify what Cloudflare creates; apex CNAME flattening handled by Cloudflare):
   
| Type | Name | Example target |
| --- | --- | --- |
| CNAME | @ | matrika-hospital-prod.pages.dev |
| CNAME | www | matrika-hospital-prod.pages.dev (if both attached to Pages) |

6. Wait for Pages domain verification and certificate status to become active; check CAA/certificate validation issues if pending. Cloudflare provisions HTTPS certificates subject to successful validation. Test HTTPS certificate hostname/chain, HTTP→HTTPS redirect, mixed content, every hostname and route. Do not use Flexible TLS as a workaround; keep end-to-end HTTPS. Check actual domain SSL/TLS configuration before changes.
7. Implement permanent redirects to the chosen canonical HTTPS hostname: HTTP apex → HTTPS apex; www → apex (or inverse if client chooses www); PROD pages.dev → official hostname, preserving path/query where appropriate, avoiding loops. Use supported Cloudflare Redirect Rules/Bulk Redirects for host redirects (not assume Pages static _redirects can match the source hostname). Verify www TLS before HTTPS redirect, direct nested routes, trailing slashes and final status codes. DEV must not redirect to PROD. Review hash/preview aliases separately; prevent duplicate public indexable URLs. Redirects and canonical tags are signals, not guarantees of indexing behavior.
8. Verify public DNS with e.g. `dig NS <domain>`, `dig A <domain>`, `dig MX <domain>`, and `curl -I https://<domain>/` (and http, www, Pages endpoint); check from multiple networks/resolvers. Verify actual mail sending/receiving with authorized test. Record DNS/certificate status and release SHA.

### DNS rollback
If delegation or email breaks, first assess affected records and restore correct values; do not blindly switch NS repeatedly. For a failed cutover restore previous web DNS target or approved prior site, or revert delegation with coordinated DNSSEC handling if necessary; old DNS must be intact. DNS caches can delay recovery. Pages rollback alone does not restore DNS, certificates, CMS or domain ownership. Document incident and reverify mail/services.

## 9. SEO and discoverability

- [ ] Production-only official origin and consistent trailing-slash canonical URLs for every distinct page. Resolve duplicate /about and /about/our-journey with canonical or intentional redirect based on approved route design. Ensure Open Graph URL/image metadata and sharing previews use approved assets.
- [ ] Unique descriptive title/description, logical headings (one clear main H1 where appropriate), internal crawlable links, descriptive slugs and alt text. HTML contains meaningful core content without runtime CMS/JS.
- [ ] Generate `sitemap.xml` listing only canonical, approved, successful, indexable PROD URLs; verify XML and absolute HTTPS URLs. Generate PROD robots.txt with sitemap URL and appropriate crawling rules. Remove any global DEV noindex/nofollow response/meta from approved PROD at launch only; inspect actual HTML and HTTP headers. Do not block crawl of URLs whose noindex needs to be observed. DEV remains noindex + access protected.
- [ ] Add accurate, validated schema.org structured data appropriate for hospital and doctor profiles (e.g. Hospital/MedicalOrganization and appropriate person/physician semantics); ensure visible content matches, official address/phone, hours, URLs and approved details. No invented review stars, accreditation or guaranteed rich results.
- [ ] Verify client-owned Google Search Console domain property via provided DNS TXT, submit sitemap, inspect priority pages and request indexing as appropriate; review coverage and errors. Link official website in authorized Google Business Profile and reconcile name/address/phone/hours/map. Do not create duplicate listings.
- [ ] Local SEO topics to address naturally when actually offered: gynaecologist, maternity hospital, IVF/fertility care, orthopaedic hospital in Samastipur, Manjula Nursing Home. No keyword stuffing or unsupported “best” claims. Medical accuracy and patient trust are more important than search ranking.
- [ ] Validate share previews, mobile performance, Core Web Vitals, structured data and indexability. Search indexing/rankings are not immediate or guaranteed. Check after launch and resolve errors.

## 10. Analytics, availability and operations

Recommended minimal stack: Cloudflare Web Analytics for aggregate traffic/performance, Search Console for search visibility, PageSpeed Insights for diagnostics and an uptime monitor for the canonical homepage plus important path. Select actual monitoring provider/plan separately. Cloudflare dashboard build/deployment notifications and CMS quota/error monitoring as applicable.

- [ ] Verify analytics installed only as intended; privacy notice reflects actual services. Avoid ad pixels, session replay, patient-level event tracking and capturing contact data. Exclude test traffic where practical.
- [ ] Set up uptime checks from relevant regions, HTTPS/certificate checks and alert routing to agreed responsible engineer/owner. Test a non-disruptive alert path. Define incident triage, acknowledgement and recovery expectations with client (no unapproved SLA).
- [ ] Monitor deploy failures, HTTP errors, broken links, performance and indexability; if CMS active, upstream quotas, response/cache errors and content freshness. Use privacy-safe logs.
- [ ] Suggested routine: after every release check critical journeys; weekly during early launch review uptime/errors and search coverage; monthly review dependencies, performance, content/contact accuracy and usage; check domain expiry well ahead of renewal. Agree actual cadence and responsible people.
- [ ] Keep recovery access, DNS snapshots, approved content/media source, lockfile, build/config instructions and CMS backup/export process documented securely. Never commit secrets or patient data.

## 11. Release day go/no-go and rollback

**Go only with documented approvals and verification:**
- [ ] Client approves final content, media and policies; CMS complete or explicitly deferred with scope amendment.
- [ ] Clean build/test/QA evidence and no release-blocking defects; approved exceptions recorded.
- [ ] DEV isolation verified; PROD config, canonical domain and official contacts correct; no secrets or unapproved data.
- [ ] Release candidate SHA, deployment ID, previous known-good release (if any), DNS snapshot and rollback owner recorded.
- [ ] Owner explicitly authorizes public launch and domain/DNS changes; do not treat DEV approval or this plan as launch permission.

Sequence: freeze approved content → verify/approve release PR and CI → authorize merge → build PROD candidate → verify candidate and prepare DNS/TLS → final client/owner go/no-go → attach/activate official domain and redirects as authorized → enable PROD indexability only for approved site → re-run final smoke tests on public hostname → submit Search Console sitemap and update Business Profile → monitor initial release → record release and handover. Adapt order safely if domain verification requires attachment before public opening; keep candidate protected until authorization.

Smoke test: home, each primary section, nested doctor/service/About URLs, Gallery, policies, 404, menu/viewer/map/contact actions on mobile and desktop; check all published route statuses, HTTPS and redirects, headers, source/metadata, robots/sitemap and no DEV markers. Verify analytics/monitoring, exact deployment SHA and DNS/email status. Record actual results. Stop on incorrect clinical information, broken contacts, security/privacy exposure, critical route failures or widespread DNS/TLS errors.

Rollback: Cloudflare PROD project → Deployments → previous successful **production** deployment → Rollback (verify eligibility; preview deployments are not rollback targets). Confirm canonical URL and critical routes after restore. Revert/fix bad Git change via reviewed PR so a later auto-deploy cannot reintroduce it. If no previous PROD deployment (first launch), use a pre-agreed maintenance/previous-site fallback or disable public routing with authorized DNS rollback; do not assume one-click rollback exists. Static artifact rollback does not revert runtime CMS contents, secrets, DNS or external services; restore those separately using approved snapshots/config. For harmful content or credential exposure, prioritize removal/rotation and access controls, including old immutable deployments/caches where possible. Document incident, recovery and corrective release.

After successful authorized release, tag exact verified source commit `v1.0.0` (proposed first release version; check existing tags), add release notes, update tracker with deployed SHA, timestamp IST, production URL and tests. Do not create tag before release is verified.

## 12. Ongoing release workflow

```
Local change → working branch push → automatic DEV build
  → automated checks + DEV/browser/client review
  → PR to main → explicit release approval → merge
  → automatic PROD build → smoke tests → monitor / release notes
```

Keep DEV available for ongoing phases. Do not merge experimental Phase 2 work into main before separate scope, security and release approval. For CMS edits that affect build-time content, trigger a reviewed/reproducible rebuild using agreed editorial workflow; runtime changes follow approved cache/fallback rules. Confirm actual deployment and test output after each change, rather than assuming git push equals successful deployment.

## 13. Costs and capacity

Proposed Phase 1 base infrastructure: ₹0/month for DEV + PROD Pages static hosting, Cloudflare Free DNS/CDN/managed TLS, free GitHub usage, Cloudflare Web Analytics and Search Console, subject to current provider limits, terms and actual configuration. Domain annual renewal, business email, paid monitoring, developer maintenance, taxes and optional paid services excluded. This is an estimate, not a contractual guarantee. Google API quotas and any runtime Functions/Workers usage are separate; check current allowances, caching and abuse protections before CMS launch. Avoid committing to unlimited dynamic usage. Review free-plan usage (Cloudflare documents 500 builds/month on Free, up to 20,000 files/site and individual asset size limit of 25 MiB; verify account scope and current limits). Two projects consume build allowance; large photo galleries need optimization. Phase 2 backend/database/auth/storage, transactional workloads and backup costs require separate evaluation. Upgrade only when justified by measured needs, limits, support or compliance requirements.

## 14. Handover and decision register

Store non-secret handover details in tracker/release docs and private operational credentials/contacts in approved restricted storage.

| Item | Status / decision |
| --- | --- |
| PROD hosting | Recommended Cloudflare Pages Free; confirm at launch |
| DEV/PROD separation | Proposed two projects, same repo, current working branch vs main |
| Domain and registrar | TBD; confirm actual purchased domain, ownership and existing services |
| Primary hostname | Proposed apex/non-www; client to approve |
| CMS | ADR-003 accepted, implementation pending; deferral requires explicit approval |
| Environment settings | Proposed SITE_ENV/SITE_URL; not implemented |
| Content/policy approval | Pending authorized hospital sign-off |
| Repository visibility and access | Currently public; review with owner |
| CI/branch protection | Proposed; inspect actual permissions and implement/test |
| Access/monitoring provider/config | TBD; verify effective DEV coverage and alert ownership |
| Launch date and release approver | TBD; record explicit approval |
| Handover | Domain/renewal, Cloudflare/GitHub/Google ownership, CMS editorial instructions, support/maintenance and incident responsibilities |

Suggested release record template:
```
Release version:
Approval reference / approver:
Content snapshot and CMS scope:
Git commit / PR:
DEV and PROD deployment IDs:
Canonical domain / DNS and TLS verification:
QA evidence and outstanding exceptions:
Launch timestamp (IST):
Search Console / sitemap / analytics:
Rollback target / responsible person:
Post-launch observations / next actions:
```

## 15. References and future-session instructions

Official platform references (recheck limits/UI at implementation):
- [Cloudflare Pages Git integration](https://developers.cloudflare.com/pages/configuration/git-integration/)
- [Cloudflare Next.js static export guide](https://developers.cloudflare.com/pages/framework-guides/nextjs/deploy-a-static-nextjs-site/)
- [Branch deployment controls](https://developers.cloudflare.com/pages/configuration/branch-build-controls/)
- [Preview deployments](https://developers.cloudflare.com/pages/configuration/preview-deployments/)
- [Custom domains](https://developers.cloudflare.com/pages/configuration/custom-domains/)
- [Pages headers](https://developers.cloudflare.com/pages/configuration/headers/)
- [Pages redirects](https://developers.cloudflare.com/pages/configuration/redirects/)
- [Rollback](https://developers.cloudflare.com/pages/configuration/rollbacks/)
- [Pages limits](https://developers.cloudflare.com/pages/platform/limits/)
- [Cloudflare Web Analytics](https://developers.cloudflare.com/web-analytics/)
- [Google Search Console](https://search.google.com/search-console/)
- [Google SEO starter guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide)
- [PageSpeed Insights](https://pagespeed.web.dev/)

At every new session, read the latest DEV-branch progress tracker, this runbook, AGENTS.md, applicable ADRs/NFRs and current source. Reconcile status with actual commits/builds before executing. Update checkboxes only with evidence and link the result from the tracker. Keep changes on DEV unless expressly approved. This document is a plan only: no application changes, merge, PROD deployment, DNS/SSL change, Google indexing submission or launch has been performed by recording it.
