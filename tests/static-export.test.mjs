import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const site = JSON.parse(read('src/content/site.json'));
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
