'use client';
import { useCallback, useEffect, useRef, useState, type CSSProperties } from 'react';
import type { HomeContent, MediaItem } from '@/lib/content/types';
import ImageViewer from '@/components/media/ImageViewer';
import MediaImage from '@/components/media/MediaImage';

export default function HeroCarousel({ items, copy }: { items: MediaItem[]; copy: HomeContent['hero'] }) {
  const [selection, setSelection] = useState<{ id?: string; previous?: MediaItem }>({ id: items[0]?.id });
  const request = useRef(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [keyboardFocus, setKeyboardFocus] = useState(false);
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
    // Respect the system motion preference, including changes during the session.
    const update = () => {
      if (query.matches) request.current += 1;
      setReducedMotion(query.matches);
    };
    update(); query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);
  useEffect(() => {
    if (count < 2 || reducedMotion || keyboardFocus || hover || viewer !== null) return;
    const timer = window.setTimeout(() => { void select(index + 1); }, copy.intervalMs);
    return () => window.clearTimeout(timer);
  }, [index, count, reducedMotion, keyboardFocus, hover, viewer, copy.intervalMs, select]);
  useEffect(() => {
    if (count < 2) return;
    const next = new Image(); next.src = items[(index + 1) % count].src;
    void next.decode().catch(() => {});
  }, [items, index, count]);
  function openViewer() { request.current += 1; setViewer(index); }
  if (!current) return <section className="hero-section" aria-label={copy.heading}><div className="empty-media">{copy.empty}</div></section>;
  return <section className="hero-section" aria-label={copy.heading}
    onPointerEnter={event => {
      if (event.pointerType === 'mouse') { request.current += 1; setHover(true); }
    }}
    onPointerLeave={event => { if (event.pointerType === 'mouse') setHover(false); }}
    onFocusCapture={event => {
      // Pause for keyboard navigation, but do not treat touch or mouse clicks as keyboard focus.
      const visible = event.target.matches(':focus-visible');
      if (visible) request.current += 1;
      setKeyboardFocus(visible);
    }}
    onBlurCapture={event => {
      if (!event.currentTarget.contains(event.relatedTarget)) setKeyboardFocus(false);
    }}>
    <div className="hero-frame" style={{ '--hero-narrow-ratio': narrowRatio } as CSSProperties}>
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
    {count > 1 && <div className="container hero-controls"><div className="slide-dots" aria-label="Choose photograph">{items.map((item, i) => <button key={item.id} type="button" aria-label={'Photograph ' + (i + 1)} aria-current={i === index ? 'true' : undefined} onClick={() => select(i)}><span/></button>)}</div></div>}
    {viewer !== null && items[viewer] && <ImageViewer items={items} index={viewer} onChange={next => {setViewer(next); setSelection({ id: items[next].id, previous: current });}} onClose={() => setViewer(null)}/>}
  </section>;
}
