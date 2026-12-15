'use client';
import { useState } from 'react';
import type { MediaItem } from '@/lib/content/types';
import ImageViewer from '@/components/media/ImageViewer';
import MediaImage from '@/components/media/MediaImage';

export default function ServiceImages({ items, heading, expandLabel }: { items: MediaItem[]; heading: string; expandLabel: string }) {
  const [viewer, setViewer] = useState<number | null>(null);
  return <section className="service-media" aria-labelledby="service-media-title">
    <h2 id="service-media-title">{heading}</h2>
    <div className="service-media-grid">
      {items.map((item, index) => <figure className="about-figure" key={item.id}>
        <button className="service-image-button" type="button" onClick={() => setViewer(index)} aria-label={expandLabel + ' — ' + item.caption}>
          <MediaImage item={item} className="service-image"/>
          <span className="expand-button" aria-hidden="true">⤢</span>
        </button>
        <figcaption>{item.caption}</figcaption>
      </figure>)}
    </div>
    {viewer !== null && items[viewer] && <ImageViewer items={items} index={viewer} onChange={setViewer} onClose={() => setViewer(null)}/>}
  </section>;
}
