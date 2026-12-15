'use client';
import { useRef, useState } from 'react';
import type { HomeContent, MediaItem } from '@/lib/content/types';
import ImageViewer from '@/components/media/ImageViewer';
import MediaImage from '@/components/media/MediaImage';

export default function Testimonials({ items, copy, reviewsUrl }: { items: MediaItem[]; copy: HomeContent['testimonials']; reviewsUrl: string | null }) {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const index = Math.max(0, Math.min(position, items.length - 1));

  // Each card occupies exactly one viewport of the native scroll-snap track.
  // The same position calculation works for touch, trackpad and arrow buttons.
  function currentIndex(el: HTMLDivElement) {
    return Math.max(0, Math.min(items.length - 1, Math.round(el.scrollLeft / Math.max(1, el.clientWidth))));
  }
  function step(direction: number) {
    const el = track.current;
    if (!el) return;
    const target = Math.max(0, Math.min(items.length - 1, currentIndex(el) + direction));
    el.scrollTo({ left: target * el.clientWidth, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return <section className="testimonials section-band" aria-labelledby="testimonials-title">
    <div className="container section-inner"><div className="section-heading"><h2 id="testimonials-title">{copy.heading}</h2><p>{copy.intro}</p></div>
      {!items.length ? <div className="empty-media">{copy.empty}</div> : <>
        <div className="review-track" ref={track} role="group" aria-label={copy.heading}
          onScroll={event => setPosition(currentIndex(event.currentTarget))}
          onKeyDown={event => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              step(event.key === 'ArrowLeft' ? -1 : 1);
            }
          }}>
          {items.map((item, i) => <button type="button" className="review-card" key={item.id} onClick={() => setViewer(i)} aria-label={'Expand ' + item.caption}><MediaImage key={item.src} item={item} className="review-image"/><span>{item.caption} <span aria-hidden="true">⤢</span></span></button>)}
        </div>
        {items.length > 1 && <div className="review-controls">
          <button className="outline-button" type="button" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous review">‹</button>
          <span className="review-position" aria-live="polite" aria-atomic="true">{index + 1} / {items.length}</span>
          <button className="outline-button" type="button" onClick={() => step(1)} disabled={index === items.length - 1} aria-label="Next review">›</button>
        </div>}
      </>}
      {reviewsUrl && <a className="outline-button" href={reviewsUrl}>{copy.moreLabel} ↗</a>}
    </div>
    {viewer !== null && items[viewer] && <ImageViewer items={items} index={viewer} onChange={setViewer} onClose={() => setViewer(null)}/>}
  </section>;
}
