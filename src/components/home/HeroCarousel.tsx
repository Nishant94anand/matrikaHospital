'use client';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { HomeContent, MediaItem } from '@/lib/content/types';
import ImageViewer from '@/components/media/ImageViewer';
import MediaImage from '@/components/media/MediaImage';

export default function HeroCarousel({ items, copy }: { items: MediaItem[]; copy: HomeContent['hero'] }) {
  const [selection, setSelection] = useState<{ id?: string; previous?: MediaItem }>({ id: items[0]?.id });
  const request = useRef(0);
  const [paused, setPaused] = useState(false);
  const [viewer, setViewer] = useState<number | null>(null);
  const [hover, setHover] = useState(false);
  const index = Math.max(0, items.findIndex(item => item.id === selection.id));
  const current = items[index];
  const count = items.length;
  // Size the narrow-screen frame once per collection, not per slide, so the
  // full photo remains visible without layout jumps during crossfades.
  const firstRatio = items[0] ? items[0].width / items[0].height : 2.4;
  const narrowRatio = Math.min(2.4, Math.max(4 / 3, firstRatio));
  const previous = selection.previous && selection.previous.id !== current?.id ? selection.previous : undefined;

  // Keep the outgoing image visible until the incoming image is decoded.
  // Only the current and outgoing slides are rendered; prefetch just the next one.
  const select = useCallback(async (next: number) => {
    if (count < 2) return;
    const target = items[(next + count) % count];
    const ticket = ++request.current;
    if (!target || target.id === current?.id) return;
    const image = new Image();
    image.src = target.src;
    try { await image.decode(); } catch { /* MediaImage handles unavailable assets. */ }
    if (ticket !== request.current) return;
    setSelection({ id: target.id, previous: current });
  }, [count, items, current]);

  useEffect(() => () => { request.current += 1; }, [items]);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    // Respect reduced motion by default; an explicit Play action can still opt in.
    const update = () => { if (query.matches) setPaused(true); };
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (count < 2 || paused || hover || viewer !== null) return;
    const timer = window.setTimeout(() => { void select(index + 1); }, copy.intervalMs);
    return () => window.clearTimeout(timer);
  }, [index, count, paused, hover, viewer, copy.intervalMs, select]);
  useEffect(() => {
    if (count < 2) return;
    const next = new Image(); next.src = items[(index + 1) % count].src;
    void next.decode().catch(() => {});
  }, [items, index, count]);
  function togglePlayback() {
    if (paused) {
      // Explicit Play wins over a previous hover pause, even while the button retains focus.
      setHover(false);
      setPaused(false);
    } else {
      request.current += 1;
      setPaused(true);
    }
  }
  function openViewer() { request.current += 1; setViewer(index); }
  if (!current) return <section className="hero-section" aria-label={copy.heading}><div className="empty-media">{copy.empty}</div></section>;
  return <section className="hero-section" aria-label={copy.heading} onFocusCapture={event => {
    // Pause when keyboard focus enters, not continuously while focus is retained.
    if (!event.currentTarget.contains(event.relatedTarget) && event.target.matches(':focus-visible')) { request.current += 1; setPaused(true); }
  }}>
    <div className="hero-frame" style={{ '--hero-narrow-ratio': narrowRatio } as CSSProperties} onPointerEnter={event => { if (event.pointerType === 'mouse') { request.current += 1; setHover(true); } }} onPointerLeave={() => setHover(false)}>
      <button type="button" className="hero-image-button" aria-label={'Expand ' + current.caption} onClick={openViewer}>
        {[...(previous ? [previous] : []), current].map(item => {
          const active = item.id === current.id;
          return <span key={item.id + item.src} className={'hero-layer' + (active ? ' hero-layer-active' : '')} aria-hidden={!active}>
            <MediaImage item={item} eager className="hero-image"/>
          </span>;
        })}
      </button>
      {count > 1 && <><button type="button" className="hero-arrow previous" aria-label="Previous photograph" onClick={() => select(index - 1)}>‹</button><button type="button" className="hero-arrow next" aria-label="Next photograph" onClick={() => select(index + 1)}>›</button></>}
      <button type="button" className="expand-button" aria-label="Expand photograph" onClick={openViewer}>⤢</button>
    </div>
    <div className="container hero-controls">
      <span className="hero-caption">{current.caption}</span>
      {count > 1 && <><div className="slide-dots" aria-label="Choose photograph">{items.map((item, i) => <button key={item.id} type="button" aria-label={'Photograph ' + (i + 1)} aria-current={i === index ? 'true' : undefined} onClick={() => select(i)}><span/></button>)}</div><button type="button" className="text-button" onClick={togglePlayback} aria-label={paused ? 'Resume slideshow' : 'Pause slideshow'}>{paused ? 'Play' : 'Pause'}</button></>}
    </div>
    {viewer !== null && items[viewer] && <ImageViewer items={items} index={viewer} onChange={next => {setViewer(next); setSelection({ id: items[next].id, previous: current });}} onClose={() => setViewer(null)}/>}
  </section>;
}
