import type { HomeMedia, MediaItem } from './types';

function isItem(value: unknown): value is MediaItem {
  if (!value || typeof value !== 'object') return false;
  const item = value as Partial<MediaItem>;
  return typeof item.id === 'string' && !!item.id &&
    typeof item.src === 'string' && item.src.startsWith('/') && !item.src.startsWith('//') &&
    typeof item.alt === 'string' && typeof item.caption === 'string' &&
    typeof item.width === 'number' && Number.isFinite(item.width) && item.width > 0 &&
    typeof item.height === 'number' && Number.isFinite(item.height) && item.height > 0;
}
export function isHomeMedia(value: unknown): value is HomeMedia {
  if (!value || typeof value !== 'object') return false;
  const data = value as Partial<HomeMedia>;
  return [data.hero, data.testimonials].every(list => Array.isArray(list) && list.every(isItem) && new Set(list.map(item => item.id)).size === list.length);
}
// The future Drive/blob adapter can expose the same manifest at a same-origin endpoint.
// UI components never know folder IDs, Google APIs, or credentials.
export async function loadHomeMedia(url: string, signal: AbortSignal): Promise<HomeMedia> {
  if (!url.startsWith('/') || url.startsWith('//')) throw new Error('Invalid manifest source');
  const response = await fetch(url, { signal, cache: 'no-cache' });
  if (!response.ok) throw new Error('Media unavailable');
  const data: unknown = await response.json();
  if (!isHomeMedia(data)) throw new Error('Invalid media manifest');
  return data;
}
