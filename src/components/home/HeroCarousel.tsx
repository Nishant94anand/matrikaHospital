'use client';
import { useEffect, useState } from 'react';
import type { HomeContent, MediaItem } from '@/lib/content/types';
import ImageViewer from '@/components/media/ImageViewer';
import MediaImage from '@/components/media/MediaImage';

export default function HeroCarousel({ items, copy }: { items: MediaItem[]; copy: HomeContent['hero'] }) {
  const [selectedId, setSelectedId] = useState(items[0]?.id);
  const [paused, setPaused] = useState(false);
  const [viewer, setViewer] = useState<number | null>(null);
  const [hover, setHover] = useState(false);
  const index = Math.max(0, items.findIndex(item => item.id === selectedId));
  const current = items[index];
  const count = items.length;
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Respect reduced motion by default; an explicit Play action can still opt in.
    const update = () => { if (query.matches) setPaused(true); };
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (count < 2 || paused || hover || viewer !== null) return;
    const timer = window.setTimeout(() => setSelectedId(items[(index + 1) % count]?.id), copy.intervalMs);
    return () => window.clearTimeout(timer);
  }, [items, index, count, paused, hover, viewer, copy.intervalMs]);
  useEffect(() => {
    if (count < 2) return;
    const next = new Image(); next.src = items[(index + 1) % count].src;
  }, [items, index, count]);
  function select(next: number) { setSelectedId(items[(next + count) % count]?.id); }
  function togglePlayback() {
    if (paused) {
      // Explicit Play wins over a previous hover pause, even while the button retains focus.
      setHover(false);
      setPaused(false);
    } else {
      setPaused(true);
    }
  }
  if (!current) return <section className="container hero-section" aria-label={copy.heading}><div className="empty-media">{copy.empty}</div></section>;
  return <section className="container hero-section" aria-label={copy.heading} onFocusCapture={event => {
    // Pause when keyboard focus enters, not continuously while focus is retained.
    if (!event.currentTarget.contains(event.relatedTarget) && event.target.matches(':focus-visible')) setPaused(true);
  }}>
    <div className="hero-frame" onPointerEnter={event => { if (event.pointerType === 'mouse') setHover(true); }} onPointerLeave={() => setHover(false)}>
      <button type="button" className="hero-image-button" aria-label={'Expand ' + current.caption} onClick={() => setViewer(index)}>
        <MediaImage key={current.id + current.src} item={current} eager={index === 0} className="hero-image"/>
      </button>
      {count > 1 && <><button type="button" className="hero-arrow previous" aria-label="Previous photograph" onClick={() => select(index - 1)}>‹</button><button type="button" className="hero-arrow next" aria-label="Next photograph" onClick={() => select(index + 1)}>›</button></>}
      <button type="button" className="expand-button" aria-label="Expand photograph" onClick={() => setViewer(index)}>⤢</button>
    </div>
    <div className="hero-controls">
      <span className="hero-caption">{current.caption}</span>
      {count > 1 && <><div className="slide-dots" aria-label="Choose photograph">{items.map((item, i) => <button key={item.id} type="button" aria-label={'Photograph ' + (i + 1)} aria-current={i === index ? 'true' : undefined} onClick={() => select(i)}><span/></button>)}</div><button type="button" className="text-button" onClick={togglePlayback} aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}>{paused ? 'Play' : 'Pause'}</button></>}
    </div>
    {viewer !== null && items[viewer] && <ImageViewer items={items} index={viewer} onChange={next => {setViewer(next); setSelectedId(items[next].id);}} onClose={() => setViewer(null)}/>}
  </section>;
}
