import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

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
for (const { href } of [{ href: '/about' }, ...aboutLinks]) {
  test('About Us exports the correct page heading for ' + href, () => {
    const slug = href === '/about' ? about.defaultSection : href.split('/').pop();
    const html = exportHtml(href);
    assert.ok(html.includes('<h1>' + escapeHtml(about.sections[slug].title) + '</h1>'), href);
    assert.ok(html.includes('aria-current="page"'), href);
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
