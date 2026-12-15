'use client';
import { useEffect, useRef, useState } from 'react';
import type { HomeContent, MediaItem } from '@/lib/content/types';
import ImageViewer from '@/components/media/ImageViewer';
import MediaImage from '@/components/media/MediaImage';

// Measure the actual card pitch (width plus gap), rather than assuming
// that one card always fills the entire track.
function getTrackPosition(el: HTMLDivElement) {
  const first = el.children[0] as HTMLElement | undefined;
  const second = el.children[1] as HTMLElement | undefined;
  const gap = Number.parseFloat(getComputedStyle(el).columnGap) || 0;
  const pitch = Math.max(1, first ? (second ? second.offsetLeft - first.offsetLeft : first.getBoundingClientRect().width + gap) : el.clientWidth);
  const visible = Math.max(1, Math.round((el.clientWidth + gap) / pitch));
  const last = Math.max(0, el.children.length - visible);
  const start = Math.max(0, Math.min(last, Math.round(el.scrollLeft / pitch)));
  return { pitch, visible, last, start };
}

export default function Testimonials({ items, copy, reviewsUrl }: { items: MediaItem[]; copy: HomeContent['testimonials']; reviewsUrl: string | null }) {
  const track = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ start: 0, visible: 1 });
  const [viewer, setViewer] = useState<number | null>(null);
  const index = Math.max(0, Math.min(position.start, items.length - position.visible));
  const last = Math.max(0, items.length - position.visible);

  function syncPosition(el: HTMLDivElement) {
    const { start, visible } = getTrackPosition(el);
    setPosition(previous => previous.start === start && previous.visible === visible ? previous : { start, visible });
  }

  useEffect(() => {
    const el = track.current;
    if (!el) return;
    const update = () => syncPosition(el);
    update();
    const observer = new ResizeObserver(update);
    observer.observe(el);
    return () => observer.disconnect();
  }, [items.length]);

  function step(direction: number) {
    const el = track.current;
    if (!el) return;
    const { start, last, pitch } = getTrackPosition(el);
    const target = Math.max(0, Math.min(last, start + direction));
    el.scrollTo({ left: target * pitch, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }

  return <section className="testimonials section-band" aria-labelledby="testimonials-title">
    <div className="container section-inner"><div className="section-heading"><h2 id="testimonials-title">{copy.heading}</h2><p>{copy.intro}</p></div>
      {!items.length ? <div className="empty-media">{copy.empty}</div> : <>
        <div className="review-track" ref={track} role="group" aria-label={copy.heading}
          onScroll={event => syncPosition(event.currentTarget)}
          onKeyDown={event => {
            if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
              event.preventDefault();
              step(event.key === 'ArrowLeft' ? -1 : 1);
            }
          }}>
          {items.map((item, i) => <button type="button" className="review-card" key={item.id} onClick={() => setViewer(i)} aria-label={'Expand ' + item.caption}><MediaImage key={item.src} item={item} className="review-image"/><span>{item.caption} <span aria-hidden="true">⤢</span></span></button>)}
        </div>
        {items.length > position.visible && <div className="review-controls">
          <button className="outline-button" type="button" onClick={() => step(-1)} disabled={index === 0} aria-label="Previous review">‹</button>
          <span className="review-position" aria-live="polite" aria-atomic="true">{index + 1}{position.visible > 1 ? '–' + Math.min(items.length, index + position.visible) : ''} / {items.length}</span>
          <button className="outline-button" type="button" onClick={() => step(1)} disabled={index === last} aria-label="Next review">›</button>
        </div>}
      </>}
      {reviewsUrl && <a className="outline-button" href={reviewsUrl}>{copy.moreLabel} ↗</a>}
    </div>
    {viewer !== null && items[viewer] && <ImageViewer items={items} index={viewer} onChange={setViewer} onClose={() => setViewer(null)}/>}
  </section>;
}
