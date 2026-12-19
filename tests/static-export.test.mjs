import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { readAlbumImages } from '../src/lib/content/gallery-files.mjs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const site = JSON.parse(read('src/content/site.json'));
const doctors = JSON.parse(read('src/content/doctors.json'));
const doctorGroup = site.navigation.find(group => group.href === '/doctors');
assert.deepEqual(doctorGroup.children, [], 'Doctor links must derive from doctors.json');
doctorGroup.children = doctors.groups.flatMap(group => group.doctors.map(doctor => ({ label: doctor.name, href: '/doctors/' + doctor.slug })));
const services = JSON.parse(read('src/content/services.json'));
const serviceGroup = site.navigation.find(group => group.href === '/services');
assert.deepEqual(serviceGroup.children, [], 'Service links must derive from services.json');
serviceGroup.children = services.services.map(service => ({ label: service.name, href: '/services/' + service.slug }));
const gallery = JSON.parse(read('src/content/gallery.json'));
const galleryGroup = site.navigation.find(group => group.href === '/gallery');
assert.deepEqual(galleryGroup.children, [], 'Album links must derive from gallery.json');
galleryGroup.children = gallery.albums.map(album => ({ label: album.name, href: '/gallery/' + album.slug }));



const about = JSON.parse(read('src/content/about.json'));
const allLinks = [...site.navigation.flatMap(group => [group, ...group.children]), ...site.policies];
const exportHtml = href => read('out' + (href === '/' ? '' : href) + '/index.html');
const escapeHtml = text => text.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll("'", '&#x27;').replaceAll('"', '&quot;');

for (const { href } of allLinks) {
  test('static export contains ' + href, () => {
    assert.ok(exportHtml(href).includes('<html'), href);
  });
}

const aboutLinks = site.navigation.find(group => group.href === '/about').children;
test('About Us exports all six ordered sections, direct anchors and initial sidebar selection', () => {
  const html = exportHtml('/about');
  assert.ok(html.includes('<h1>About Us</h1>'));
  let previous = -1;
  for (const { href } of aboutLinks) {
    const slug = href.split('/').pop();
    const offset = html.indexOf('id="' + slug + '" data-about-section');
    assert.ok(offset > previous, slug);
    previous = offset;
    assert.ok(html.includes('<h2 id="' + slug + '-heading">' + escapeHtml(about.sections[slug].title) + '</h2>'), slug);
    assert.ok(html.includes('href="/about/#' + slug + '"'), slug);
  }
  assert.ok(html.includes('aria-current="location"'));
  assert.equal((html.match(/<h1>/g) ?? []).length, 1);
});
for (const { href } of aboutLinks) {
  test('Legacy About Us URL exports an accessible anchor redirect fallback: ' + href, () => {
    const slug = href.split('/').pop();
    const html = exportHtml(href);
    assert.ok(html.includes('class="about-page about-legacy"'));
    assert.ok(html.includes('href="/about/#' + slug + '"'));
    assert.ok(/<meta name="robots" content="[^"]*noindex/.test(html));
  });
}

test('homepage static export includes map address, manual load control and directions fallback', () => {
  const html = exportHtml('/');
  const home = JSON.parse(read('src/content/homepage.json'));
  assert.ok(html.includes(escapeHtml(home.location.loadMapLabel)));
  assert.ok(html.includes(escapeHtml(site.address)));
  assert.ok(html.includes('href="' + escapeHtml(site.directionsUrl) + '"'));
});

test('Doctors directory exports both department headings and every crawlable profile link', () => {
  const html = exportHtml('/doctors');
  assert.ok(html.includes('<h1>' + escapeHtml(doctors.title) + '</h1>'));
  for (const group of doctors.groups) {
    assert.ok(html.includes(escapeHtml(group.title)));
    for (const doctor of group.doctors) {
      assert.ok(html.includes('href="/doctors/' + doctor.slug + '/"'), doctor.slug);
      assert.ok(html.includes(escapeHtml(doctor.summary)), doctor.slug);
    }
  }
});
for (const doctor of doctors.groups.flatMap(group => group.doctors)) {
  test('Doctor profile exports unique name, biography and qualifications: ' + doctor.slug, () => {
    const html = exportHtml('/doctors/' + doctor.slug);
    assert.ok(html.includes('<h1>' + escapeHtml(doctor.name) + '</h1>'));
    assert.ok(html.includes(escapeHtml(doctor.paragraphs[0])));
    assert.ok(html.includes(escapeHtml(doctor.qualifications[0])));
    assert.ok(html.includes(escapeHtml(doctor.description)));
    assert.ok(html.includes(escapeHtml(doctors.draftLabel)));
  });
}

test('Contact Us static export has ordered direct-contact links and no enquiry form', () => {
  const contact = JSON.parse(read('src/content/contact.json'));
  const html = exportHtml('/contact');
  assert.ok(html.includes('<h1>' + escapeHtml(contact.title) + '</h1>'));
  const map = html.indexOf('class="contact-map-link"');
  const email = site.preview.enabled ? contact.development.email ?? site.email : site.email;
  const phone = site.phone;
  const whatsapp = site.preview.enabled ? contact.development.whatsapp ?? contact.production.whatsapp : contact.production.whatsapp;
  assert.ok(map >= 0);
  assert.ok(html.includes('class="contact-page-grid"'));
  assert.ok(html.includes('<h2 class="contact-methods-heading">' + escapeHtml(contact.methodsHeading) + '</h2>'));
  assert.ok(html.includes('href="' + escapeHtml(site.directionsUrl) + '"'));
  const mailLink = email ? html.indexOf('href="mailto:' + email + '"', map) : -1;
  const phoneLink = phone ? html.indexOf('href="tel:' + phone.replace(/[^+\d]/g, '') + '"', map) : -1;
  const chatLink = whatsapp ? html.indexOf('href="https://wa.me/' + whatsapp.replace(/\D/g, '') + '?text=', map) : -1;
  if (email) assert.ok(mailLink > map);
  if (phone) assert.ok(phoneLink > Math.max(map, mailLink));
  if (whatsapp) assert.ok(chatLink > Math.max(map, mailLink, phoneLink));
  if (site.preview.enabled) assert.ok(html.includes(escapeHtml(contact.devNotice)));
  assert.ok(!/<form(?:\s|>)/i.test(html), 'No website enquiry submission form in Phase 1');
});

test('Services overview contains the correct heading and all crawlable service links', () => {
  const html = exportHtml('/services');
  assert.ok(html.includes('<h1>' + escapeHtml(services.title) + '</h1>'));
  for (const service of services.services) {
    assert.ok(html.includes('href="/services/' + service.slug + '/"'), service.slug);
    assert.ok(html.includes(escapeHtml(service.summary)), service.slug);
  }
});
for (const service of services.services) {
  test('Service detail exports unique heading, content and media: ' + service.slug, () => {
    const html = exportHtml('/services/' + service.slug);
    assert.ok(html.includes('<h1>' + escapeHtml(service.name) + '</h1>'));
    assert.ok(html.includes(escapeHtml(service.paragraphs[0])));
    assert.ok(html.includes(escapeHtml(service.areas[0].title)));
    assert.ok(html.includes(escapeHtml(service.description)));
    assert.ok(html.includes(escapeHtml(services.draftLabel)));
    for (const image of service.images) assert.ok(html.includes('src="' + escapeHtml(image.src) + '"'));
    assert.ok(html.includes('href="/contact/"'));
  });
}

test('Gallery overview links to each album and renders at most three preview thumbnails per album', () => {
  const html = exportHtml('/gallery');
  assert.ok(html.includes('<h1>' + escapeHtml(gallery.title) + '</h1>'));
  assert.ok(html.includes('class="about-page gallery-page gallery-overview"'));
  assert.equal((html.match(/class="primary-button gallery-view-all"/g) ?? []).length, gallery.albums.length);
  assert.equal((html.match(/class="gallery-event"/g) ?? []).length, gallery.albums.length);
  for (const album of gallery.albums) {
    assert.ok(html.includes('href="/gallery/' + album.slug + '/"'));
    const items = readAlbumImages(album);
    for (const item of items.slice(0,3)) assert.ok(html.includes('src="' + escapeHtml(item.src) + '"'));
  }
  assert.equal((html.match(/class="gallery-photo-button"/g) ?? []).length,gallery.albums.reduce((sum,album)=>sum+Math.min(3,readAlbumImages(album).length),0));
});
for (const album of gallery.albums) {
  test('Gallery album exports every discovered photo and optional stories: ' + album.slug, () => {
    const html = exportHtml('/gallery/' + album.slug);
    const items = readAlbumImages(album);
    assert.ok(html.includes('<h1>' + escapeHtml(album.name) + '</h1>'));
    assert.equal((html.match(/class="gallery-photo-button"/g) ?? []).length,items.length);
    for (const item of items) {
      assert.ok(html.includes('src="' + escapeHtml(item.src) + '"'),item.src);
      if (item.caption) assert.ok(html.includes('<figcaption>' + escapeHtml(item.caption) + '</figcaption>'));
    }
    assert.equal((html.match(/<figcaption>/g) ?? []).length,items.filter(item=>item.caption).length);
  });
}

test('Homepage carousel has centered pagination without visible captions or playback buttons', () => {
  const html = exportHtml('/');
  const media = JSON.parse(read('public/content/homepage-media.json'));
  assert.ok(!html.includes('class="hero-caption"'));
  if (media.hero.length > 1) {
    assert.ok(html.includes('class="container hero-controls"'));
    assert.ok(html.includes('class="slide-dots"'));
    assert.ok(!html.includes('aria-label="Pause slideshow"'));
    assert.ok(!html.includes('aria-label="Resume slideshow"'));
  }
});

const policies = JSON.parse(read('src/content/policies.json'));
for (const policy of policies.pages) {
  test('Policy exports draft content rather than an under-development placeholder: ' + policy.slug, () => {
    const html = exportHtml('/' + policy.slug);
    assert.ok(html.includes('<h1>' + escapeHtml(policy.title) + '</h1>'));
    assert.ok(html.includes(escapeHtml(policy.intro)));
    assert.ok(html.includes(escapeHtml(policies.draftLabel)));
    for (const section of policy.sections) assert.ok(html.includes('<h2>' + escapeHtml(section.heading) + '</h2>'));
    assert.ok(!html.includes('class="preview-page"'));
    assert.ok(/<meta name="robots" content="[^"]*noindex/.test(html));
  });
}

// Hidden desktop submenus must still contain ordinary static links; no extra routes.
test('Desktop primary navigation exports direct subpage links and accessible disclosures', () => {
  const html = exportHtml('/');
  const desktop = html.slice(html.indexOf('class="container desktop-nav"'), html.indexOf('class="container mobile-nav"'));
  assert.ok(desktop.length > 0);
  assert.equal((desktop.match(/class="desktop-nav-parent"/g) ?? []).length, site.navigation.length);
  assert.equal((desktop.match(/class="desktop-nav-toggle"/g) ?? []).length, site.navigation.filter(group => group.children.length).length);
  for (const [index, group] of site.navigation.entries()) {
    const href = group.href === '/' ? '/' : group.href + '/';
    assert.ok(desktop.includes('href="' + href + '"'));
    if (group.children.length) {
      assert.ok(desktop.includes('aria-controls="desktop-subnav-' + index + '"'));
      assert.ok(desktop.includes('id="desktop-subnav-' + index + '"'));
      assert.ok(desktop.includes('aria-expanded="false"'));
      for (const child of group.children) {
        const target = group.href === '/about' ? '/about/#' + child.href.split('/').pop() : child.href + '/';
        assert.ok(desktop.includes('href="' + target + '"'), child.href);
      }
    }
  }
});

test('Preview footer exports a single compact delivery counter before the policy strip', () => {
  for (const href of ['/', '/contact', '/about', '/services']) {
    const html = exportHtml(href);
    const marker = 'class="delivery-counter"';
    assert.equal((html.match(/class="delivery-counter"/g) ?? []).length, site.preview.enabled ? 1 : 0);
    if (site.preview.enabled) {
      assert.ok(html.indexOf(marker) < html.indexOf('class="footer-bottom"'));
      assert.ok(html.includes(escapeHtml(site.footer.deliveryCounterLabel)));
      assert.ok(html.includes(escapeHtml(site.preview.notice)));
    }
  }
});
