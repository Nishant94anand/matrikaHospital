'use client';
import { useState } from 'react';
import type { MediaItem } from '@/lib/content/types';
import MediaImage from '@/components/media/MediaImage';
import ImageViewer from '@/components/media/ImageViewer';

export default function GalleryPhotos({ items, preview = false, expandLabel, emptyLabel }: { items: MediaItem[]; preview?: boolean; expandLabel: string; emptyLabel: string }) {
  const [viewer, setViewer] = useState<number | null>(null);
  const visible = preview ? items.slice(0, 3) : items;
  if (!items.length) return <p className="empty-media">{emptyLabel}</p>;

  return <>
    <div className={'gallery-photo-grid' + (preview ? ' gallery-preview-grid' : ' gallery-album-grid')}>
      {visible.map((item, index) => <figure className="gallery-photo" key={item.id}>
        <button type="button" className="gallery-photo-button" aria-label={expandLabel + ' — ' + item.alt} onClick={() => setViewer(index)}>
          <MediaImage item={item} className="gallery-image"/>
          <span className="expand-button" aria-hidden="true">⤢</span>
        </button>
        {item.caption && <figcaption>{item.caption}</figcaption>}
      </figure>)}
    </div>
    {viewer !== null && items[viewer] && <ImageViewer items={items} index={viewer} onChange={setViewer} onClose={() => setViewer(null)} swipe/>}
  </>;
}
