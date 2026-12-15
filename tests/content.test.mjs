import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, existsSync } from 'node:fs';
const read = path => JSON.parse(readFileSync(new URL('../' + path, import.meta.url), 'utf8'));
const site = read('src/content/site.json');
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
