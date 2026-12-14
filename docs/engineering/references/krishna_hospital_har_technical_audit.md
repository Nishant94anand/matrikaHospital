# Krishna Hospital — Reference Website and Technical Audit

**Updated:** 2026-12-14  
**Purpose:** Internal reference for Matrika requirements and engineering discussions; not a Matrika PRD or an accepted technology decision.

## 1. Evidence and scope

- Primary evidence: project-supplied `KrishnaHospitalHAR.har` (14 December 2026, 12:01–12:32 UTC). Parsed HAR requests, response headers, captured HTML, CSS and JavaScript, including base64-encoded response bodies.
- Historical evidence: 30 October 2026 HAR audit, retained verbatim in the historical appendix below. Do not use its counts, PHP version or appointment behavior as current facts.
- Public web cross-check: [home](https://krishna-hospital.com/), [about](https://krishna-hospital.com/best-hospital-samastipur-bihar.html) and [appointment](https://krishna-hospital.com/appointment.html). The web text retrieval returned older cached/crawled content (reported as four months old); the December HAR takes precedence for changes. It does not constitute current visual verification.
- Stakeholder observation: desktop presentation feels unpolished; mobile layout reportedly breaks. This is qualitative feedback, not an independently reproduced defect. Attempted offline Chromium replay of captured responses at desktop/mobile sizes was blocked by browser environment policy before rendering. No screenshots, viewport measurements or live-device tests were obtained.
- No new form submission, authenticated access, active scanning, load test or server-side inspection was performed. Only existing recorded submission metadata was examined. No submitted personal values, cookies, tracking identifiers or payloads are reproduced here.

## 2. Executive summary and changes since October

| Metric / capability | October historical capture | December capture |
| --- | --- | --- |
| Network entries | 382 | 1,545 |
| Recorded page navigations | 7 | 25 |
| First-party / third-party entries | 262 / 120 | 1,095 / 450 |
| Distinct first-party URL paths (query removed) | 82 | 139 |
| Server header | LiteSpeed | hcdn on sampled home and PHP responses |
| Hosting fingerprints | Hostinger / hPanel | Hostinger / hPanel |
| PHP handler version | 8.2.35 | 8.3.37 |
| Appointment date field | Unnamed, not submitted | Named `appointment_date`, required and included in captured POST |
| Appointment POST result | HTTP 200 HTML + JS alert/redirect | HTTP 302 to `/appointment.html` |
| Visual implementation | Legacy template | Legacy template plus `modern-ui.css` skin |
| Image delivery | Earlier manifest includes JPEG/PNG | 400 first-party WebP entries across 81 distinct paths |

The two traces cover different browsing journeys and cache states. More requests or paths do not by themselves establish a regression. The site remains a traditional multipage HTML/CSS/JS implementation with a PHP form handler, not a demonstrated real-time appointment scheduling system.

## 3. Information architecture and user journeys

The new HAR contains 25 navigations including repeated visits, 18 distinct HTML paths with captured bodies (root and index are equivalent homepage content), and a PHP redirect. It is not an exhaustive crawl.

| Area | Captured paths |
| --- | --- |
| Home | `/`, `/index.html` |
| Institution and credibility | `/best-hospital-samastipur-bihar.html`, `/award-news.html` |
| Doctors | `/best-laparoscopic-surgeon-samastipur-dr-mahesh-kumar-thakur.html`, `/best-gynaecologist-samastipur-dr-shraddha-thakur.html` |
| Surgery | `/laparoscopic-surgery.html`, `/urological-surgery.html`, `/VVF-ureteric-prostatic.html`, `/general-surgery.html` |
| Women's health | `/delivery.html`, `/obstetrics.html`, `/infertility.html`, `/high-risk-pregnancy.html`, `/pregnancy.html`, `/female-care-section.html` |
| Patient resources | `/patient-area.html` |
| Contact and conversion | `/contact-best-hospital-samastipur-bihar.html`, `/appointment.html`, POST `/appointment.php` |

Global navigation groups About (journey, facilities, careers, awards, team and academics), Doctors, general/laparoscopic surgery, gynaecology, Patients Area, Contact and appointment. Many submenu items address specific procedures; some link to content sections within broader pages. The captured homepage includes a three-topic slider, two doctor introductions, specialty cards, team section, contact/map and enquiry form, patient testimonials and shared footer. Inner pages use specialty-specific content, shared navigation and footer. This provides several entry paths: hospital discovery, doctor discovery, procedure search, credibility verification and contact/appointment enquiry. Not all menu destinations were visited.

The useful benchmark is breadth of patient-facing information and clear doctor/service pathways, rather than copying the competitor's clinical claims, content, imagery or design.

## 4. Frontend implementation and responsive risks

### Direct observations

- Server-delivered HTML documents with repeated shared markup and traditional full-page navigation. No React/Next.js evidence in captured pages.
- Captured library banners still show jQuery 1.12.5-pre, Bootstrap CSS 4.0.0-alpha.6 and Bootstrap JS 3.3.7. The inconsistent Bootstrap generations remain a compatibility/maintenance concern, not proof of a particular defect.
- Revolution Slider, Owl Carousel, WOW.js, local icon fonts and jQuery-based custom scripts remain in use or loaded. Homepage has 26 script tags and 30 image elements; typical captured inner pages have 15 script tags and approximately 11–21 images.
- `assets/css/modern-ui.css` is a cosmetic layer using Poppins, rounded elements, altered colors and header treatments. It contains many important overrides and its own 991px/640px media queries. It is loaded before legacy style/responsive files on the homepage, so cascade and specificity need careful coordination.
- `responsive.css` contains numerous desktop-to-mobile overrides (including 1366, 1199, 1024, 992, 768, 767, 480 and 414px). It uses absolute positioning, fixed heights, hard-coded padding and negative margins in several template components.
- `main.js` changes the navigation DOM on load/resize at 1024px, renames and moves the desktop menu, inserts clickable submenu spans and uses sliding animations. The homepage nav contains 130 anchor elements including duplicate desktop/mobile surgery and gynaecology groups. Menu visibility also depends on Bootstrap responsive utility classes. The mobile menu gets a fixed 325px height with vertical scrolling at 767px and below.
- The captured hamburger is a div without role, accessible name or tabindex; inserted submenu spans are click-driven. This is a concrete keyboard/semantics concern based on source inspection, not an exhaustive accessibility test.
- Homepage has a viewport meta tag but no H1. The map iframe declares lazy loading and a title; 30 homepage image elements have no explicit loading=lazy attribute and one lacks alt. Slider/runtime behavior may still affect actual loading.

### Interpretation and open verification

The visual refresh is layered onto a legacy layout rather than a full component-level rebuild. Multiple breakpoint systems, duplicate menus, DOM relocation, fixed dimensions and override-heavy CSS create plausible risks of clipping, overlap, hidden navigation and inconsistent tablet/mobile behavior. They are possible contributors to the stakeholder-reported issue; the exact cause and affected viewports remain unverified. Do not state that horizontal overflow, specific clipping or broken tap interactions were measured.

For Matrika, consider a single responsive navigation model, natural document flow, mobile-first layout, restrained animation, coherent typography/spacing, accessible menu buttons and a deliberately small set of layout breakpoints. Validate actual rendering and keyboard/touch flows at 320, 360, 390, 414, 768, 1024 and desktop widths, plus real Android/iOS devices, before launch. These are discussion proposals, not accepted requirements.

## 5. Network and performance

December first-party response statuses: 1,093 HTTP 200, one 302, one 304. These are recorded statuses, not an uptime guarantee. First-party entries include 400 WebP images, 350 CSS responses, 274 JavaScript responses (application/x-javascript), 26 HTML responses and 45 local font responses. Repeated requests and cached responses are included; these are not unique downloads.

| Navigation | Entries | First party | Recorded browser onLoad |
| --- | ---: | ---: | ---: |
| Initial homepage | 83 | 67 | 1.81 s |
| About | 58 | 44 | 0.69 s |
| Obstetrics | 57 | 43 | 4.13 s |
| Infertility | 57 | 43 | 4.72 s |
| Patient area | 58 | 42 | 2.15 s |
| Appointment page | 55 | 38 | 2.71 s |
| Appointment redirect navigation | 54 | 39 | 5.53 s |
| Later index visit | 82 | 67 | 0.77 s |

Initial home sum of HAR response _transferSize values (negative/unknown treated as zero): 1,151,780 bytes, approximately 1.15 MB. Later index visit has approximately 10.9 KB recorded transfer, demonstrating the effect of this session's caching/measurement state. Recorded onLoad across all 25 navigations spans approximately 0.23–5.53 seconds. These are individual browser navigation observations, not cold-load benchmarks, Lighthouse scores, user-perceived loading times, LCP, INP, CLS, production traffic capacity or performance comparisons against Matrika.

Third-party activity: fonts.gstatic.com 155; fonts.googleapis.com 81; connect.facebook.net 50; maps.googleapis.com 49; analytics.google.com 30; www.facebook.com 30; www.googletagmanager.com 25; www.google.com 22; remaining domains 8. Google Fonts, Google Maps, GA4 and Meta Pixel are observed. External font and tracking calls add dependencies; actual impact requires measurement. Consider optimized responsive images, intentional font loading, lazy loading below the fold, lightweight map integration and minimal scripts for Matrika.

## 6. Updated appointment flow

December evidence supersedes the October missing-date and JavaScript-alert observations:

1. Appointment page renders HTML form posting multipart data to `appointment.php`.
2. Field names: name, email, subject, phone, appointment_date, doctor and message. Name, email, phone, appointment date and doctor are marked required; email is type=email, phone type=text without an observed pattern, date type=date without observed min.
3. Captured POST includes the named appointment date and receives HTTP 302 with Location `/appointment.html`. The subsequent GET was HTTP 304; no new success response body was captured.
4. Homepage has a shorter form posting to the same handler (name, phone, email, subject, message); no date or doctor field in that form.

The result establishes a browser-to-PHP enquiry workflow with redirect. It does not establish successful storage, email delivery, validation, confirmed appointment, real-time available slots, payment, staff dashboard or rescheduling. Whether user-visible success/error feedback exists after the redirect is unverified. No data values or new requests are needed for this analysis.

For Matrika Phase 1, do not infer that a booking backend is necessary. If enquiry/scheduling is later approved, distinguish a callback request from a confirmed booking, design accessible validation and clear feedback, minimize patient information, and separately address server-side validation, spam controls, privacy, retention and staff workflows. Real scheduling/payment requires additional architecture.

## 7. Hosting, SEO and privacy

- Sampled December home and PHP responses show Hostinger/hPanel and hcdn; PHP response shows 8.3.37. These are response fingerprints, not proof of origin infrastructure, hosting plan, database or mail service.
- Sampled responses show CSP upgrade-insecure-requests. The sampled home/PHP responses do not show HSTS, X-Frame-Options, X-Content-Type-Options, Referrer-Policy or Permissions-Policy. This is a limited header inventory, not a security assessment.
- Of 18 captured HTML paths, 17 have canonical links, descriptions and JSON-LD; award/news is the exception. Home/root and index share content and lack H1, as does award/news. Remaining 15 paths have one H1 each. Viewport metadata exists on all 18. Descriptive doctor/specialty slugs remain a useful local-discovery pattern. Claims about rankings are unsupported.
- GA4 and Meta Pixel are visible in traffic on a healthcare site. This merits a privacy review; it does not prove patient information was transmitted to trackers.
- The raw HAR is already present in the GitHub reference folder. Because HAR files can include submitted data, cookies and identifiers, review the repository's visibility and sanitize the trace before any further distribution. This update does not modify or remove that file, and does not expose raw values. If secrets are discovered, rotate them and address Git history separately.

## 8. Matrika benchmark takeaways (not approved PRD items)

| Learn from Krishna | Improve or verify for Matrika |
| --- | --- |
| Institution history, doctors, service pages, patient resources | Curate content around actual Matrika services and approved copy |
| Specialty-level discovery and local search pages | Simple navigation, semantic headings, accurate metadata and structured data |
| Prominent appointment and contact paths | Mobile-first access to call/directions and truthful enquiry/booking distinction |
| Image-based trust and facility information | Approved original photos, consistent visual hierarchy and responsive optimization |
| Traditional lightweight hosting model | Portable static build, few dependencies, no backend until justified |
| Cosmetic refresh and complex legacy menus | Cohesive design system, responsive component tests, accessibility and reduced-motion support |
| Analytics and map integrations | Purpose-limited integrations and privacy-aware defaults |

No Matrika requirements, sitemap, framework, backend or design decisions are finalized by this reference audit. Keep it as evidence for future discussions. Unverified items include actual mobile rendering, runtime menu behavior, real-device accessibility, current performance metrics, unvisited pages and internal server processing.

---

# Historical appendix — original October 2026 audit

The following is the original audit, preserved for comparison; statements apply only to its earlier capture.

# Krishna Hospital — Public Website HAR Technical Audit
**Evidence:** User-supplied `/mnt/data/download.har`, captured **2026-10-30**. Public browser network trace only. No authenticated access, new requests, scanning or server-side source access was performed.

## Executive findings
- **382 HTTP entries**, **7 page navigations**, **262 first-party requests** and **120 third-party requests**; **82 distinct first-party paths**. This is not a complete inventory of the entire website; it is the portion visited in the HAR.
- **Hosting fingerprints:** `platform: hostinger`, `panel: hpanel`, `server: LiteSpeed` on first-party responses. Plan type is not established.
- **Backend:** `appointment.php` responded with `x-powered-by: PHP/8.2.35`. No further server-side source, database, mail provider or administration stack can be inferred reliably.
- **Frontend:** traditional server-delivered `.html` pages using jQuery, Bootstrap, Owl Carousel, Revolution Slider, WOW.js, fonts/icons. No evidence of React/Next.js within these navigations.
- **Appointment:** form POST `multipart/form-data` to `/appointment.php`; HTML response contains a JavaScript success alert and redirect to `appointment.html`. This does **not** prove persistence or a scheduled time slot.
- **Inconsistent Bootstrap generation:** `/assets/css/bootstrap.css` identifies itself as Bootstrap **4.0.0-alpha.6**, while `/javascript/bootstrap.min.js` identifies itself as Bootstrap **3.3.7**. Compatibility risk, not proof of a bug.

## Pages captured
| Path | Visible page title | Images | Script tags | Forms |
|---|---|---:|---:|---:|
| `/appointment.html` | Book Appointment Best Hospital Samastipur, Bihar | 11 | 11 | 1 |
| `/index.html` | Best Laparoscopic and Gynaecologist Hospital in Samastipur, Bihar | 32 | 23 | 1 |
| `/patient-area.html` | Patient Care & Services / Patient's Blessings / Virtual Tour / Krishna Hospital | 15 | 11 | 0 |
| `/patients-info.html` | Patient Care / Information Leaflets / Periodic Newsletters / Krishna Hospital | 13 | 11 | 0 |
| `/best-gynaecologist-samastipur-dr-shraddha-thakur.html` | Best Gynaecologist in Samastipur Bihar / Dr Shraddha Thakur | 12 | 11 | 0 |
| `/contact-best-hospital-samastipur-bihar.html` | Contact Best Hospital Samastipur, Bihar / Krishna Hospital | 11 | 11 | 0 |

Additionally, one POST response from `/appointment.php` was captured. Six unique HTML documents and that one PHP handler comprise the seven navigations.

## Observed frontend technologies
| Technology | Evidence | Confidence |
|---|---|---|
| jQuery 1.12.5-pre | Version banner in `/javascript/jquery.min.js` | Direct |
| Bootstrap CSS 4.0.0-alpha.6 | Version banner in `/assets/css/bootstrap.css` | Direct |
| Bootstrap JavaScript 3.3.7 | Version banner in `/javascript/bootstrap.min.js` | Direct |
| jQuery Validation 1.11.1 | Version banner in `/javascript/jquery-validate.js` (loaded, usage not proven) | Direct |
| WOW.js 1.3.0 | Version banner in `/assets/animation/wow.min.js` | Direct |
| Revolution Slider core 5.3.1.6 | Version object in `/revolution/js/jquery.themepunch.revolution.min.js` | Direct |
| Font Awesome 4.7.0 | Version banner in `/assets/css/font-awesome.css` | Direct |
| Owl Carousel | Loaded `/owlcarousel/owl.carousel.min.js` and styles; exact version not confirmed | Direct |
| IcoMoon icons | `/assets/css/icomoon.css` and local font | Direct |
| Google Fonts | External `fonts.googleapis.com` and `fonts.gstatic.com` requests | Direct |
| Materialize 1.0.0 | Only observed on the `/appointment.php` **response page**, via CDN | Direct |

Note: a library being loaded is not proof that its APIs are actively used. React/Next.js are not seen in these recorded pages; this is not a site-wide absence proof.

## Appointment form and server response
**Flow:** HTML form → POST `https://krishna-hospital.com/appointment.php` (`multipart/form-data`) → HTTP 200 HTML → `alert('Your Appointment Successfully Submitted. We will contact you soon.')` → `location.replace('appointment.html')`.

**Appointment page** form action: `appointment.php`, method: `post`, enctype: `multipart/form-data`. The form includes `name`, `email`, `subject`, `phone`, `doctor`, and `message` fields, plus an `<input type="date">` **without a `name` attribute**, so native form submission does not include a date field. The supplied POST indeed contains no date/time.

The submitted dummy values for email/phone were nonconforming but the captured response returned a generic success alert. This supports a **user-feedback/validation concern**; server-side storage, validation decisions and email delivery are unobservable from this HAR.

The home page has another POST form to the same endpoint with `name`, `phone`, `email`, `subject`, `message`. In contrast with the appointment-page form, it declares `required` on name, phone, email. This is client-side markup, not a substitute for server-side validation.

**No observable evidence** of doctor slot inventory, authenticated patient accounts, appointment IDs, rescheduling API or a booking-status response. Avoid concluding these capabilities are definitively absent across all systems.

## Hosting, caching and headers
- Header evidence on first-party HTML/PHP: `server: LiteSpeed`, `platform: hostinger`, `panel: hpanel`; PHP response separately: `x-powered-by: PHP/8.2.35`.
- HTML delivered with Brotli content encoding (`br`) in recorded responses; `etag` and `last-modified` on HTML pages. Captured HTML `last-modified` values are **2025-01-21**; this is a server file metadata signal, **not** a proof of the latest site change.
- Captured static resources include `Cache-Control: public, max-age=604800` (7 days) and `public, max-age=31536000` (1 year). Actual cache rules vary by asset.
- Security header **observed**: `content-security-policy: upgrade-insecure-requests`. In the recorded first-party HTML/PHP responses, no `Strict-Transport-Security`, `X-Frame-Options`, `X-Content-Type-Options`, `Referrer-Policy` or `Permissions-Policy` header was observed. This is a **hardening review point**, not an exploit or an exhaustive security assessment.
- Page timings from one browser HAR should not be treated as representative performance/load-test measurements.

## Third-party services observed
| Provider / domain | HAR requests | Role / evidence |
|---|---:|---|
| `maps.googleapis.com` | 35 | Maps embedded and Google Maps JS services |
| `fonts.googleapis.com` | 17 | Web fonts / icons |
| `www.google.com` | 17 | Maps embedded and Google Maps JS services |
| `connect.facebook.net` | 12 | Meta Pixel / tracking |
| `fonts.gstatic.com` | 9 | Web fonts / icons |
| `analytics.google.com` | 8 | Analytics collection |
| `www.facebook.com` | 8 | Meta Pixel / tracking |
| `www.googletagmanager.com` | 7 | Google Analytics gtag loader |
| `maps.gstatic.com` | 3 | Maps embedded and Google Maps JS services |
| `cdnjs.cloudflare.com` | 2 | Third-party asset |
| `places.googleapis.com` | 2 | Maps embedded and Google Maps JS services |

The page HTML contains GA4 `gtag` integration and Meta Pixel `fbq` integration; HAR network calls corroborate both. Third-party tracking of visitors on a hospital website deserves a privacy and consent review.

## SEO and content structure
- All six captured HTML pages contain distinct page titles, meta descriptions, canonical links, `robots=index,follow`, Open Graph tags and `schema.org` `LocalBusiness` JSON-LD scripts.
- Location/specialty-oriented slug such as `/best-gynaecologist-samastipur-dr-shraddha-thakur.html` shows targeted page-level search optimization.
- In captured HTML, homepage has **0 `<h1>` tags**, whereas the other five each have one. This is an SEO/semantic HTML refinement opportunity, not a definitive ranking problem.
- A web browser accessibility, responsiveness, content accuracy or Core Web Vitals evaluation cannot be concluded from this HAR alone.

## Architecture reconstruction and uncertainty
```text
Visitors / Browsers
    |
    +--- Static *.html, CSS, JS, images ----> Hostinger / LiteSpeed
    |                                         (HTML static documents)
    +--- POST /appointment.php -------------> PHP 8.2.35
    |                                         `--> Unknown: mail / DB / other processing
    +--- Analytics -------------------------> Google Analytics 4 / Meta Pixel
    +--- Map embeds ------------------------> Google Maps
```

**Not established:** specific Hostinger plan, filesystem/server configuration, actual PHP source, database engine or its existence, outgoing mail service, admin panel, authentication details, data-retention policies and unvisited parts of website.

## Lessons for the proposed hospital system
1. For simple informational website plus callback enquiries, static pages + a small server-side form handler can be adequate and inexpensive. There is no inherent requirement for a complex framework.
2. For real bookable doctor slots, patient confirmations, admin workflow and availability, a more structured API, transaction-safe relational database and authentication become justified.
3. Ensure date inputs have names and relevant validation; distinguish **appointment requested** from **appointment confirmed**.
4. Avoid mixing incompatible major frontend framework versions; pin versions and inventory dependencies.
5. For sensitive hospital forms, minimize third-party tracking; consider security headers, spam prevention, privacy notice, retention rules and server validation before launch.

## Appendix — First-party resource path manifest
Paths below omit query strings, cookies, request bodies, headers containing sensitive values and all response payloads. Counts include repeated loads across navigations.

| Path | MIME | Requests | Status |
|---|---|---:|---|
| `/appointment.html` | text/html | 1 | 200 |
| `/appointment.php` | text/html | 1 | 200 |
| `/assets/animation/animate.css` | text/css | 6 | 200 |
| `/assets/animation/wow.min.js` | application/x-javascript | 6 | 200 |
| `/assets/css/all.css` | text/css | 6 | 200 |
| `/assets/css/bootstrap.css` | text/css | 6 | 200 |
| `/assets/css/color/color-1.css` | text/css | 6 | 200 |
| `/assets/css/font-awesome.css` | text/css | 6 | 200 |
| `/assets/css/icomoon.css` | text/css | 6 | 200 |
| `/assets/css/owl.carousel.css` | text/css | 6 | 200 |
| `/assets/css/responsive.css` | text/css | 6 | 200 |
| `/assets/css/shortcodes.css` | text/css | 6 | 200 |
| `/assets/css/style.css` | text/css | 6 | 200 |
| `/assets/font/fontawesome-webfont3e6e.woff` | application/font-woff | 6 | 200 |
| `/assets/font/icomoon277a.ttf` | application/x-font-ttf | 6 | 200 |
| `/assets/image/banner2-small.jpg` | image/jpeg | 4 | 200 |
| `/assets/image/banner3-small.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/best-laparoscopic-surgeon-dr-mahesh-kumar-thakur.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/best-laparoscopic-surgeon.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/best-obstetrician-gynaecologist-dr-shraddha-thakur.jpg` | image/jpeg | 2 | 200 |
| `/assets/image/best-obstetrician-gynaecologist.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/doctors.png` | image/png | 1 | 200 |
| `/assets/image/female-care-section.jpg` | image/jpeg | 6 | 200 |
| `/assets/image/general-surgery.jpg` | image/jpeg | 6 | 200 |
| `/assets/image/google-reviews.png` | image/png | 2 | 200 |
| `/assets/image/high-risk-pregnancy.jpg` | image/jpeg | 6 | 200 |
| `/assets/image/icons/general-laparoscopic-surgery.png` | image/png | 1 | 200 |
| `/assets/image/icons/gynae-obstetrics.png` | image/png | 1 | 200 |
| `/assets/image/icons/urology.png` | image/png | 1 | 200 |
| `/assets/image/infertility.jpg` | image/jpeg | 6 | 200 |
| `/assets/image/kidney-stones-surgery.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/laparoscopic-surgery.jpg` | image/jpeg | 6 | 200 |
| `/assets/image/laser-urological-surgery.jpg` | image/jpeg | 6 | 200 |
| `/assets/image/leading-lap-surgeon.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/logo-footer.png` | image/png | 6 | 200 |
| `/assets/image/logo-icon.png` | image/png | 1 | 200 |
| `/assets/image/logo-wide.png` | image/png | 6 | 200 |
| `/assets/image/obstetrics-gynaecology.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/obstetrics.jpg` | image/jpeg | 6 | 200 |
| `/assets/image/patient1.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/patient2.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/patient3.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/patient4.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/patient5.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/pattern/Ellipse924.webp` | image/webp | 1 | 200 |
| `/assets/image/pattern/Ellipse989.png` | image/png | 1 | 200 |
| `/assets/image/pattern/Group7027.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/patternphoto/MaskGroup12.webp` | image/webp | 1 | 200 |
| `/assets/image/patternphoto/World-Map-Free-PNG-Image.webp` | image/webp | 1 | 200 |
| `/assets/image/services/advanced-icu.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/services/modern-rooms.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/services/modular-ot.jpg` | image/jpeg | 1 | 200 |
| `/assets/image/urological-surgery.jpg` | image/jpeg | 6 | 200 |
| `/best-gynaecologist-samastipur-dr-shraddha-thakur.html` | text/html | 1 | 200 |
| `/contact-best-hospital-samastipur-bihar.html` | text/html | 1 | 200 |
| `/index.html` | text/html | 1 | 200 |
| `/javascript/animation.js` | application/x-javascript | 6 | 200 |
| `/javascript/bootstrap.min.js` | application/x-javascript | 6 | 200 |
| `/javascript/jquery-countTo.js` | application/x-javascript | 6 | 200 |
| `/javascript/jquery-validate.js` | application/x-javascript | 6 | 200 |
| `/javascript/jquery.easing.js` | application/x-javascript | 6 | 200 |
| `/javascript/jquery.min.js` | application/x-javascript | 6 | 200 |
| `/javascript/main.js` | application/x-javascript | 6 | 200 |
| `/javascript/rev-slider.js` | application/x-javascript | 1 | 200 |
| `/owlcarousel/assets/owl.theme.default.min.css` | text/css | 6 | 200 |
| `/owlcarousel/carousel.js` | application/x-javascript | 6 | 200 |
| `/owlcarousel/owl.carousel.min.js` | application/x-javascript | 6 | 200 |
| `/patient-area.html` | text/html | 1 | 200 |
| `/patients-info.html` | text/html | 1 | 200 |
| `/revolution/css/layers.css` | text/css | 6 | 200 |
| `/revolution/css/settings.css` | text/css | 6 | 200 |
| `/revolution/js/extensions/revolution.extension.actions.min.js` | application/x-javascript | 1 | 200 |
| `/revolution/js/extensions/revolution.extension.carousel.min.js` | application/x-javascript | 1 | 200 |
| `/revolution/js/extensions/revolution.extension.kenburn.min.js` | application/x-javascript | 1 | 200 |
| `/revolution/js/extensions/revolution.extension.layeranimation.min.js` | application/x-javascript | 1 | 200 |
| `/revolution/js/extensions/revolution.extension.migration.min.js` | application/x-javascript | 1 | 200 |
| `/revolution/js/extensions/revolution.extension.navigation.min.js` | application/x-javascript | 1 | 200 |
| `/revolution/js/extensions/revolution.extension.parallax.min.js` | application/x-javascript | 1 | 200 |
| `/revolution/js/extensions/revolution.extension.slideanims.min.js` | application/x-javascript | 1 | 200 |
| `/revolution/js/extensions/revolution.extension.video.min.js` | application/x-javascript | 1 | 200 |
| `/revolution/js/jquery.themepunch.revolution.min.js` | application/x-javascript | 1 | 200 |
| `/revolution/js/jquery.themepunch.tools.min.js` | application/x-javascript | 1 | 200 |
