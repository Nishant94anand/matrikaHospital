# ADR-007: Contact Us and Enquiry Management Architecture

- Status: Accepted (revised by owner)
- Date: 2026-12-14
- Last revised: 2026-12-15
- Scope: Phase 1 direct contact; Phase 2 first-party enquiry management
- Related: [ADR-003](ADR-003-cms-and-backend-strategy.md), [ADR-011](ADR-011-phase-2-backend-and-data-architecture.md)

## Context

The original Phase 1 proposal used a custom enquiry form and a private Google Sheet. After considering Sheets API, Apps Script and external form services, the owner explicitly chose to defer all website enquiry collection to Phase 2, prioritizing patient privacy and simplicity.

## Accepted decision — Phase 1

- Standalone responsive Contact Us page at /contact, with shared header/footer and no section navigation sidebar. Owner-approved Option B: on wide screens (64rem and above), a separate sidebar-styled contact-information pane displays email and phone to the left of the main column (map/address, then WhatsApp). Below 64rem preserve the existing stacked layout and order. The contact pane is not the shared navigation component; future first-party enquiry form can fit in the main column.
- Display a clickable Google Maps preview and address, followed by email (mailto:), telephone (tel:) and a prominent “Need immediate assistance? Chat with us” WhatsApp click-to-chat action (wa.me). The map preview opens the existing place-ID search link; exact pin confirmation remains required.
- Use existing shared address and telephone, and JSON configuration for page copy and contact destinations. Development-only email and WhatsApp contacts supplied by the owner must be labeled DEV and kept separate from official contacts; replace them before production. If an approved destination is missing, show a pending state rather than inventing one.
- No enquiry form, submission endpoint, Google Sheet enquiry register, Apps Script, automated email sending, WhatsApp Business API, Formspree or other third-party form processor. No website collection or persistence of enquiry messages.
- Native links open external mail, phone, Maps or WhatsApp clients. Visitors decide what to send and send messages manually. A generic prefilled WhatsApp greeting contains no patient information. Do not claim that the website sent or stored a message.
- Direct contact is for general enquiries, not emergencies. Discourage sharing confidential clinical records or sensitive health information through ordinary email/WhatsApp. Third-party services have their own privacy terms. Do not promise response times or imply an appointment is confirmed.
- The public editorial CMS workflow under ADR-003 is separate and unchanged; it must not be used for patient enquiries.

## Accepted direction — Phase 2

Implement a first-party custom enquiry form, a secure Node.js-based backend and a dedicated relational SQL enquiry table under ADR-011. Authorized hospital staff will review and manage enquiries in the authenticated hospital admin portal. Do not route patient enquiries through third-party form processors or a public CMS.

Visitor -> Matrika enquiry form -> first-party server endpoint -> private SQL enquiry table -> authenticated hospital admin portal.

The public submission endpoint need not require a patient account; staff access must be authenticated and authorized. Final fields, status workflow, schema, API, hosting, role permissions and retention policy remain subject to detailed design.

## Privacy and reliability requirements for Phase 2

- Collect only necessary information; discourage sensitive clinical details and attachments unless a separate approved workflow requires them.
- Server-side validation, request limits, spam/abuse protection, duplicate handling and clear error feedback.
- Confirm submission only after durable persistence. Never expose existing enquiries through a public endpoint.
- Protect data in transit and at rest, enforce least privilege, minimize sensitive logs, manage retention/deletion, backups and incident handling.
- Keep private operational records and secrets out of Git, public JSON, public buckets and public CMS folders. Assess applicable privacy obligations before launch.

## Acceptance criteria — Phase 1

1. /contact is directly accessible and responsive, with an independent contact-information pane on wide screens only, not a navigation sidebar; narrow screens retain the stacked contact layout.
2. The map preview opens Google Maps; address is visible independently of embed loading.
3. Email and telephone links open the appropriate client; WhatsApp opens the configured chat.
4. Preview contacts are clearly marked and not selected when preview mode is off.
5. No enquiry submission form, API or third-party form processing/storage exists.
6. General-enquiry and urgent-care guidance is visible.

## Decision history

- 2026-12-14: Proposed custom enquiry form with private Google Sheet storage.
- 2026-12-15: Superseded by explicit owner decision: direct contact only in Phase 1 (map, email, phone, WhatsApp); first-party SQL enquiry management and authenticated admin portal in Phase 2. No Formspree or intermediary enquiry service.
- 2026-12-15: Implemented local JSON-backed Contact Us development page. Production contacts, preview access protection, browser QA and deployment confirmation remain pending.

- 2026-12-15: Owner selected Option B desktop layout for visual consistency with inner pages and future enquiry form placement. Mobile/tablet layout and contact actions unchanged.
