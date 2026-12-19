import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync, mkdtempSync, mkdirSync, writeFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { readAlbumImages } from '../src/lib/content/gallery-files.mjs';
import { calculateDeliveryCount } from '../src/lib/content/delivery-counter.mjs';
const read = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const site = read('src/content/site.json');
const doctors = read('src/content/doctors.json');
const doctorGroup = site.navigation.find(group => group.href === '/doctors');
assert.deepEqual(doctorGroup.children, [], 'Doctor links must derive from doctors.json');
doctorGroup.children = doctors.groups.flatMap(group => group.doctors.map(doctor => ({ label: doctor.name, href: '/doctors/' + doctor.slug })));
const services = read('src/content/services.json');
const serviceGroup = site.navigation.find(group => group.href === '/services');
assert.deepEqual(serviceGroup.children, [], 'Service links must derive from services.json');
serviceGroup.children = services.services.map(service => ({ label: service.name, href: '/services/' + service.slug }));
const gallery = read('src/content/gallery.json');
const galleryGroup = site.navigation.find(group => group.href === '/gallery');
assert.deepEqual(galleryGroup.children, [], 'Album links must derive from gallery.json');
galleryGroup.children = gallery.albums.map(album => ({ label: album.name, href: '/gallery/' + album.slug }));



const home = read('src/content/homepage.json');
const config = read('src/content/config.json');
const media = read('public/content/homepage-media.json');
test('navigation is unique and all children belong to their section', () => {
  const links = [...site.navigation.flatMap(item => [item, ...item.children]), ...site.policies];
  assert.equal(new Set(links.map(item => item.href)).size, links.length);
  for (const group of site.navigation) for (const item of group.children) assert.ok(item.href.startsWith(group.href + '/'));
  assert.ok(links.some(item => item.href === '/about/careers'));
});
test('local manifest and all media paths are valid', () => {
  assert.equal(config.homepageMediaUrl, '/content/homepage-media.json');
  assert.ok(home.hero.intervalMs >= 2000 && home.hero.intervalMs <= 3000, 'Hero should advance every 2–3 seconds');
  for (const items of [media.hero, media.testimonials]) {
    assert.equal(new Set(items.map(item => item.id)).size, items.length);
    for (const item of items) {
      assert.ok(item.alt && item.caption && item.width > 0 && item.height > 0);
      assert.ok(existsSync(new URL('../public' + item.src, import.meta.url)), item.src);
    }
  }
  assert.ok(existsSync(new URL('../public' + site.logo.src, import.meta.url)));
});
test('preview has no fake contact or social links and is explicitly marked', () => {
  assert.equal(site.preview.enabled, true);
  assert.ok(site.preview.notice.includes('preview'));
  assert.ok(site.social.every(item => item.url === null || item.url.startsWith('https://')));
});

const about = read('src/content/about.json');
test('About Us navigation matches the six JSON-backed sections and the default entry', () => {
  const group = site.navigation.find(item => item.href === '/about');
  const slugs = group.children.map(link => link.href.split('/').pop());
  assert.equal(slugs.length, 6);
  assert.deepEqual([...slugs].sort(), Object.keys(about.sections).sort());
  assert.equal(about.defaultSection, slugs[0]);
  assert.ok(about.eyebrow && about.draftLabel);
});
test('About Us content is complete and referenced local media exist', () => {
  for (const [slug, section] of Object.entries(about.sections)) {
    assert.ok(section.title && section.description && section.lead, slug);
    assert.ok(Array.isArray(section.paragraphs), slug);
    assert.ok(section.paragraphs.length || section.cards?.length, slug);
    for (const p of section.paragraphs) assert.ok(typeof p === 'string' && p.trim(), slug);
    for (const card of section.cards ?? []) {
      assert.ok(card.title && card.paragraphs?.length, slug);
      for (const p of card.paragraphs) assert.ok(typeof p === 'string' && p.trim(), slug);
    }
    if (section.image) {
      const image = section.image;
      assert.ok(image.id && image.alt && image.caption && image.width > 0 && image.height > 0, slug);
      if (image.src.startsWith('/')) assert.ok(existsSync(new URL('../public' + image.src, import.meta.url)), image.src);
      else assert.ok(image.src.startsWith('https://'), image.src);
    }
    if (section.draft) assert.ok(section.reviewNote?.includes('IT IS NOT VERIFIED') && section.reviewNote.includes('AI-GENERATED TEXT'), slug);
  }
});
test('Careers remains email-only and does not invent a recipient', () => {
  const email = about.sections.careers.emailAction;
  assert.ok(email.heading && email.label && email.subject && email.pending);
  assert.ok(email.recipient === null || /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email.recipient));
});

test('homepage map configuration uses HTTPS and provides independent directions and recovery copy', () => {
  const embed = new URL(site.mapEmbedUrl);
  const directions = new URL(site.directionsUrl);
  assert.equal(embed.origin, 'https://www.google.com');
  assert.equal(embed.pathname, '/maps');
  assert.equal(embed.searchParams.get('output'), 'embed');
  assert.ok(embed.searchParams.get('q'));
  assert.equal(directions.origin, 'https://www.google.com');
  assert.ok(directions.searchParams.get('query_place_id'));
  assert.ok(home.location.loadMapLabel && home.location.reloadMapLabel && home.location.mapHelp);
});

test('Doctors directory has ordered groups, unique routes and complete local preview content', () => {
  assert.deepEqual(doctors.groups.map(group => group.id), ['gynaecology', 'orthopaedics']);
  const requiredOrder = [['dr-manjula', 'dr-minal'], ['dr-uday-shankar-prasad', 'dr-rahul-kashyap']];
  const slugs = doctors.groups.flatMap(group => group.doctors.map(doctor => doctor.slug));
  assert.equal(new Set(slugs).size, slugs.length);
  for (const [index, group] of doctors.groups.entries()) {
    assert.ok(group.title && group.description);
    assert.deepEqual(group.doctors.slice(0, 2).map(doctor => doctor.slug), requiredOrder[index]);
    for (const doctor of group.doctors) {
      assert.ok(/^[a-z0-9-]+$/.test(doctor.slug));
      assert.ok(doctor.name && doctor.role && doctor.experience && doctor.summary && doctor.description && doctor.reviewNote);
      assert.ok(doctor.qualifications.length && doctor.paragraphs.length);
      assert.ok(Array.isArray(doctor.expertise));
      assert.ok(doctor.image.alt && doctor.image.caption && doctor.image.width > 0 && doctor.image.height > 0);
      assert.ok(existsSync(new URL('../public' + doctor.image.src, import.meta.url)), doctor.image.src);
    }
  }
  const rahul = doctors.groups.flatMap(group => group.doctors).find(doctor => doctor.slug === 'dr-rahul-kashyap');
  assert.ok(rahul.reviewNote.includes('IT IS NOT VERIFIED'));
  assert.ok(rahul.qualifications.every(item => item.includes('awaiting confirmation')));
  assert.equal(rahul.expertise.length, 0);
  assert.ok(doctors.draftLabel.includes('DEV'));
});

test('Contact Us configuration separates temporary and official destinations', () => {
  const contact = read('src/content/contact.json');
  for (const email of [contact.development.email, site.email]) assert.ok(email === null || /^[^\s@?&#]+@[^\s@?&#]+\.[^\s@?&#]+$/.test(email));
  for (const number of [contact.development.whatsapp, contact.production.whatsapp]) assert.ok(number === null || /^\+[1-9]\d{6,14}$/.test(number));
  assert.ok(contact.devNotice.includes('DEV'));
  assert.ok(contact.privacyNote && contact.chatMessage && contact.chatLabel && contact.methodsHeading);
});

test('Services records preserve initial routes and contain complete preview content and media', () => {
  const required = ['obstetrics-gynaecology', 'ivf-infertility', 'obgyn-imaging', 'orthopaedics-sports-injuries', 'pharmacy', 'pathology'];
  const slugs = services.services.map(service => service.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.deepEqual(slugs.slice(0, required.length), required);
  assert.ok(services.draftLabel.includes('DEV') && services.overviewNote);
  for (const service of services.services) {
    assert.ok(service.name && service.summary && service.description && service.lead && service.reviewNote.includes('DEV'));
    assert.ok(service.paragraphs.length && service.areas.length && service.images.length);
    for (const area of service.areas) assert.ok(area.title && area.text);
    for (const image of service.images) {
      assert.ok(image.alt && image.caption && image.width > 0 && image.height > 0);
      assert.ok(existsSync(new URL('../public' + image.src, import.meta.url)), image.src);
    }
  }
});

test('Gallery album configuration and discovered media are valid', () => {
  const slugs = gallery.albums.map(album => album.slug);
  assert.equal(new Set(slugs).size, slugs.length);
  assert.deepEqual(slugs.slice(0,3), ['35-years','diwali-2026','patient-stories']);
  for (const album of gallery.albums) {
    const items = readAlbumImages(album);
    assert.ok(album.name && album.description && album.folder);
    assert.equal(new Set(items.map(item => item.id)).size, items.length);
    for (const item of items) assert.ok(item.alt && existsSync(new URL('../public' + item.src, import.meta.url)));
    for (const [name, meta] of Object.entries(album.captions ?? {})) {
      assert.ok(items.some(item => item.id === album.slug + ':' + name), 'Caption refers to missing file: ' + name);
      assert.ok(meta.alt || meta.caption);
    }
  }
});
test('Gallery automatically discovers new photos, filters non-images, sorts naturally and supports optional stories', () => {
  const root = mkdtempSync(join(tmpdir(), 'matrika-gallery-'));
  try {
    const folder = join(root,'media','gallery','test');
    mkdirSync(folder,{recursive:true});
    const album = {slug:'test',name:'Test album',folder:'/media/gallery/test',captions:{'2-photo.jpg':{caption:'Two lines\nA sample story.'}}};
    for (const name of ['10-photo.JPG','2-photo.jpg','ignore.txt','.hidden.png']) writeFileSync(join(folder,name),'fixture');
    mkdirSync(join(folder,'nested.png'));
    let items = readAlbumImages(album,root);
    assert.deepEqual(items.map(item=>item.src), ['/media/gallery/test/2-photo.jpg','/media/gallery/test/10-photo.JPG']);
    assert.equal(items[0].caption,'Two lines\nA sample story.');
    assert.equal(items[1].caption,'');
    assert.equal(readAlbumImages({...album,captions:undefined},root).every(item=>item.caption===''),true);
    assert.equal(readAlbumImages({...album,captions:{'2-photo.jpg':undefined}},root)[0].caption,'');
    assert.ok(items.every(item=>item.alt));
    writeFileSync(join(folder,'3 new photo.webp'),'fixture');
    items = readAlbumImages(album,root);
    assert.equal(items.length,3);
    assert.ok(items[1].src.endsWith('3%20new%20photo.webp'));
    rmSync(join(folder,'2-photo.jpg'));
    assert.equal(readAlbumImages(album,root).length,2);
    assert.deepEqual(readAlbumImages({...album,folder:'/media/gallery/missing'},root),[]);
    assert.throws(()=>readAlbumImages({...album,folder:'/media/gallery/../../private'},root));
  } finally { rmSync(root,{recursive:true,force:true}); }
});

const policies = read('src/content/policies.json');
test('Existing footer policy links each have one complete draft and no new routes', () => {
  assert.equal(policies.pages.length, 3);
  assert.deepEqual(policies.pages.map(page => ({ label: page.title, href: '/' + page.slug })), site.policies);
  assert.ok(policies.draftLabel.includes('not an approved policy'));
  for (const page of policies.pages) {
    assert.ok(page.description.trim() && page.intro.trim());
    assert.ok(page.sections.length >= 4);
    assert.equal(new Set(page.sections.map(section => section.heading)).size, page.sections.length);
    for (const section of page.sections) {
      assert.ok(section.heading.trim() && section.paragraphs.length);
      assert.ok(section.paragraphs.every(paragraph => typeof paragraph === 'string' && paragraph.trim()));
    }
  }
});

const deliveryCounter = read('src/content/delivery-counter.json');
test('Delivery counter uses configured IST calendar dates, not elapsed 24-hour intervals', () => {
  assert.deepEqual(Object.keys(deliveryCounter).sort(), ['startDate', 'startValue', 'timeZone']);
  assert.equal(deliveryCounter.timeZone, 'Asia/Kolkata');
  const sample = {"startDate":"2026-12-17","startValue":30000,"timeZone":"Asia/Kolkata"};
  for (const [instant, expected] of [["2026-12-16T18:29:59Z",30000],["2026-12-16T18:30:00Z",30000],["2026-12-17T18:29:59Z",30000],["2026-12-17T18:30:00Z",30005],["2026-12-18T18:30:00Z",30010],["2026-12-30T18:30:00Z",30070],["2026-12-31T18:30:00Z",30075],["2027-12-16T18:30:00Z",31825],["2028-02-28T18:30:00Z",32195]]) assert.equal(calculateDeliveryCount(sample, new Date(instant)), expected, instant);
  assert.throws(() => calculateDeliveryCount({...sample, startDate: '2026-02-30'}), RangeError);
  assert.throws(() => calculateDeliveryCount({...sample, startValue: -1}), RangeError);
});
