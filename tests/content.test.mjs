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
  assert.ok(home.hero.intervalMs > 0);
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
