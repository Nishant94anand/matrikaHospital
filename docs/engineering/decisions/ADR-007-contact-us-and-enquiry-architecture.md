# ADR-007: Contact Us and Enquiry Management Architecture

- Status: Accepted
- Date: 2026-12-14
- Scope: Phase 1 Contact Us page and general enquiry submission
- Related: [ADR-003](ADR-003-cms-and-backend-strategy.md), [ADR-004](ADR-004-about-us-page-architecture.md)

## Context

Visitors need a simple way to find the hospital's contact details and submit general enquiries. The hospital should be able to review those enquiries using a private Google Sheet, without a dedicated database or custom administration portal. The submission experience should resemble Google Forms in functionality while preserving Matrika's own website design.

## Accepted decision

- Provide a standalone Contact Us page at /contact with the global website header and footer. Do not use the persistent side-navigation layout on this page.
- Display the institution-approved postal address, mobile/telephone number and email address. Support click-to-call and click-to-email links.
- Provide a simple, responsive, accessible enquiry form styled consistently with the Matrika website, rather than embedding a Google Form.
- A successful form submission creates a new enquiry row in a separate private Google Sheet. Authorized hospital staff review entries and follow up manually.
- No dedicated application database, enquiry administration portal, appointment booking, payment processing or automatic outbound email workflow is required for this feature in Phase 1.
- A location map and visiting hours may be included if approved; they are not mandatory Contact Us requirements.

## User experience and proposed form fields

The intended desktop layout places contact information and the enquiry form alongside each other, with a stacked responsive layout on smaller screens. The detailed visual design is deferred.

Illustrative fields: full name, mobile number, email address, subject and message. Name, mobile and message were proposed as required fields; email and subject as optional. Exact fields, required/optional status, validation limits and wording remain open. Collect only information needed for a general enquiry, not clinical records or sensitive medical details.

On submission:
1. Validate the form and provide clear field-level errors when needed.
2. Show an in-progress state and prevent accidental repeated submissions while the request is pending.
3. Append a new row to the private enquiry sheet through an authorized server-side integration.
4. Confirm success only after the write has succeeded. On failure, give a clear retryable error and retain the visitor's input where practical.

Do not imply an appointment is confirmed, guarantee a staff response time, or represent the form as an emergency service.

## Proposed integration boundary

Conceptual flow:

Visitor -> custom Contact Us form -> server-side submission endpoint (e.g., POST /api/contact) -> authorized Google integration -> private Google Sheet -> authorized hospital staff.

The technical implementation remains deferred. Options discussed:

- Cloudflare serverless function with a narrowly scoped authorized Google identity (e.g., service account with access to the target spreadsheet).
- Google Apps Script executing under an authorized account, subject to institutional Workspace policies, with appropriate request authentication and abuse controls.

Choose a secure integration that does not expose write credentials or permit unauthorized direct access to the spreadsheet. Google API keys alone cannot authorize writes to a private spreadsheet. The public CMS API-key approach in ADR-003 remains unchanged: this is a separate, narrowly scoped write workflow and does not require adding a dedicated application backend or database in Phase 1.

The endpoint path, credential type, execution environment, request authentication between services and exact Google configuration are not finalized by this ADR.

## Private enquiry register

- Store responses in a separate, restricted Google Sheet, outside the publicly readable website CMS folder and its inherited sharing permissions.
- Allow only authorized hospital staff and the chosen submission identity to access it as required. Public visitors can submit new enquiries only; they cannot read, edit or delete existing entries.
- Proposed columns: enquiry ID, server-generated timestamp, name, mobile, email, subject, message and status. A staff-managed status column (e.g., New / Contacted) is optional; exact schema and workflow remain open.
- Store untrusted text safely as literal values, avoiding spreadsheet formula injection and preserving phone number formatting.
- Use institution-controlled accounts and permissions where feasible.

## Security, privacy and reliability requirements

- Validate and limit input on the server; use spam protection, rate limiting and suitable request size limits.
- Store credentials only in secure server-side configuration. Never expose them in browser code, public CMS, repository, logs or responses.
- Keep enquiry information confidential, minimize sensitive logging and avoid exposing existing rows or internal errors in API responses.
- Provide a concise privacy notice explaining collection and intended use, and establish an institution-approved access and retention/deletion policy before launch.
- Clearly discourage submission of prescriptions, medical records and sensitive clinical details. Provide appropriate guidance for urgent medical needs; the general enquiry form is not an emergency channel.
- Address duplicate submission/retry behavior and upstream failure handling during implementation. Report success only after confirmed persistence.
- Assess applicable privacy obligations and Workspace restrictions before production use.

## Acceptance criteria

1. /contact is directly accessible and has no section side pane.
2. Approved address, telephone/mobile and email are displayed, with functional call and email links.
3. Visitors can complete and submit a responsive, accessible custom enquiry form.
4. A successful submission creates a new row in the private Google Sheet and shows a success confirmation.
5. Invalid submissions and failed writes produce appropriate feedback without false success.
6. Existing enquiry data and write credentials are not exposed to public visitors.
7. Authorized staff can access the private enquiry register without a custom administration portal.

## Deferred

Exact form fields, required/optional rules, approved contact details, final UI design, optional map, spreadsheet schema, submission endpoint implementation, authorized Google integration, anti-spam mechanism, retention policy and operational workflow will be discussed separately.

Documentation only; no application code, Google Sheet, permissions, credentials, Apps Script or deployment configuration has been created by this ADR.
