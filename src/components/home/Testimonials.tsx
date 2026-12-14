'use client';
import { useRef, useState } from 'react';
import type { HomeContent, MediaItem } from '@/lib/content/types';
import ImageViewer from '@/components/media/ImageViewer';
import MediaImage from '@/components/media/MediaImage';
export default function Testimonials({ items, copy, reviewsUrl }: { items: MediaItem[]; copy: HomeContent['testimonials']; reviewsUrl: string | null }) {
  const track = useRef<HTMLDivElement>(null);
  const [viewer, setViewer] = useState<number | null>(null);
  function step(direction: number) {
    const el = track.current; if (!el) return;
    const card = el.querySelector<HTMLElement>('.review-card');
    el.scrollBy({ left: direction * ((card?.offsetWidth ?? el.clientWidth) + 16), behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return <section className="testimonials section-band" aria-labelledby="testimonials-title">
    <div className="container section-inner"><div className="section-heading"><h2 id="testimonials-title">{copy.heading}</h2><p>{copy.intro}</p></div>
      {!items.length ? <div className="empty-media">{copy.empty}</div> : <>
        <div className="review-track" ref={track}>{items.map((item, i) => <button type="button" className="review-card" key={item.id} onClick={() => setViewer(i)} aria-label={'Expand ' + item.caption}><MediaImage key={item.src} item={item} className="review-image"/><span>{item.caption} <span aria-hidden="true">⤢</span></span></button>)}</div>
        {items.length > 1 && <div className="review-controls"><button className="outline-button" type="button" onClick={() => step(-1)} aria-label="Previous reviews">‹</button><button className="outline-button" type="button" onClick={() => step(1)} aria-label="Next reviews">›</button></div>}
      </>}
      {reviewsUrl && <a className="outline-button" href={reviewsUrl}>{copy.moreLabel} ↗</a>}
    </div>
    {viewer !== null && items[viewer] && <ImageViewer items={items} index={viewer} onChange={setViewer} onClose={() => setViewer(null)}/>}
  </section>;
}
