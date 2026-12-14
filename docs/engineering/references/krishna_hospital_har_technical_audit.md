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
