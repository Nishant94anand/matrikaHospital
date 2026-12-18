# Local homepage preview

Branch: users/nishant/landing-page-without-drive

This implementation slice is authorized for the local JSON-backed homepage only. It does not supersede ADR-003 or ADR-009: runtime Google Drive delivery is deferred, not removed. The static text provider and runtime media manifest loader establish a small storage boundary. The media manifest can be switched to a same-origin endpoint via config; the future proxy must return the same contract. Other content providers may change later without rewriting presentation.

Next.js App Router + React + TypeScript static export follows the proposed framework direction. Plain CSS with central design tokens is used for this initial slice to avoid extra dependencies. Framework/styling decisions can be formalized after review.

Actual content is not approved for launch: use the original logo; use clearly labeled placeholder illustrations for missing hero and review images; do not fabricate patient reviews or contact/social details. The map search embed requires exact pin verification. Non-home routes are intentionally preview-only shells for validating global navigation, not implementations of their business requirements.

No Google Drive access, proxy, database, credentials, deployment, CI or production changes. Follow the NFR test matrix after npm dependencies are installed.
