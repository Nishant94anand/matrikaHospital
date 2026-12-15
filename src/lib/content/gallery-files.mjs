// Build/server-only adapter. Never import from a client component.
import { readdirSync, realpathSync } from 'node:fs';
import { resolve, relative, isAbsolute, extname, sep } from 'node:path';

const formats = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.svg']);
const order = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

export function readAlbumImages(album, publicRoot = resolve(process.cwd(), 'public')) {
  if (!/^\/media\/gallery\/[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)*$/.test(album.folder)) {
    throw new Error('Invalid gallery folder for ' + album.slug);
  }
  const folder = resolve(publicRoot, '.' + album.folder);
  let entries;
  try {
    const actualRoot = realpathSync(publicRoot);
    const actualFolder = realpathSync(folder);
    const rel = relative(actualRoot, actualFolder);
    if (!rel || isAbsolute(rel) || rel === '..' || rel.startsWith('..' + sep)) throw new Error('Gallery folder escapes public directory');
    entries = readdirSync(actualFolder, { withFileTypes: true });
  } catch (error) {
    if (error.code === 'ENOENT') return [];
    throw error;
  }
  return entries.filter(entry => entry.isFile() && !entry.name.startsWith('.') && formats.has(extname(entry.name).toLowerCase()))
    .sort((a, b) => order.compare(a.name, b.name) || (a.name < b.name ? -1 : a.name > b.name ? 1 : 0))
    .map((entry, index) => {
      const filename = entry.name;
      const stem = filename.slice(0, -extname(filename).length).replace(/^[0-9]+[-_ ]*/, '').replace(/[-_]+/g, ' ').trim();
      const fallback = stem ? stem[0].toUpperCase() + stem.slice(1) : 'Photo ' + (index + 1);
      const meta = album.captions && Object.hasOwn(album.captions, filename) ? album.captions[filename] : undefined;
      return {
        id: album.slug + ':' + filename,
        src: album.folder + '/' + encodeURIComponent(filename),
        alt: meta?.alt?.trim() || album.name + ' — ' + fallback,
        caption: meta?.caption?.trim() || '',
        // Nominal layout hints; viewer CSS preserves the file's intrinsic aspect ratio.
        width: 1200, height: 800
      };
    });
}
