# ADR-001: Development and Testing Infrastructure

- Status: Accepted
- Date: 2026-12-14
- Scope: Phase 1 development and testing

## Context

Matrika needs a professional, predominantly static institutional website. Keep development and maintenance simple and infrastructure costs minimal. The website must be available online for stakeholder review.

## Decision

- Develop and debug locally.
- Use Git and the matrikaHospital GitHub repository as the source of truth.
- Use Cloudflare Pages free tier for online testing and stakeholder demos.
- Plan GitHub-integrated automatic deployments.
- Use the Cloudflare-provided URL during testing; no custom domain is required yet.
- No dedicated backend or database is required for the initial static website.
- Keep the frontend hosting-provider-independent.

## Rationale

Local-only testing is insufficient for convenient remote review. Cloudflare Pages offers static hosting and Git integration within its free-tier limits. Firebase Hosting was also considered and remains a viable future production option, particularly given the institution's existing Google Workspace usage. Google Workspace and Firebase hosting are separate services.

## Consequences

- Expected testing infrastructure cost: zero within applicable free-tier limits.
- Production hosting (Cloudflare or Firebase) is deferred until launch planning.
- The institution intends to own its production domain. Preserve existing Google Workspace MX, SPF, DKIM and DMARC records when configuring website DNS.
- A portable static build can be redeployed to Firebase Hosting or another compatible host without rewriting the frontend. Hosting configuration, routing, redirects, headers, DNS and TLS may require changes. Provider-specific backend services would increase migration effort.
- Future appointment booking, scheduling, payment integration, authentication, APIs and databases require separate decisions, including security, privacy and operational costs.

## Implementation status

Decision accepted; local application, Cloudflare account integration, deployment and domain configuration have not been set up as part of this documentation commit. Branch strategy and preview access/indexing controls are proposals, not finalized policies.
