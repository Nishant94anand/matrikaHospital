'use client';
import { useEffect, useRef } from 'react';
import type { MediaItem } from '@/lib/content/types';

type Props = { items: MediaItem[]; index: number; onChange: (index: number) => void; onClose: () => void; swipe?: boolean };
export default function ImageViewer({ items, index, onChange, onClose, swipe = false }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const item = items[index];
  const touchStart = useRef<{ x: number; y: number } | null>(null);
  useEffect(() => {
    const element = dialog.current;
    const previous = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    if (element && !element.open) element.showModal();
    closeButton.current?.focus();
    document.body.style.overflow = 'hidden';
    return () => {
      if (element?.open) element.close();
      document.body.style.overflow = previousOverflow;
      previous?.focus();
    };
  }, []);
  if (!item) return null;
  const step = (delta: number) => onChange((index + delta + items.length) % items.length);
  return <dialog ref={dialog} className="image-viewer" aria-label="Expanded image viewer" onCancel={event => { event.preventDefault(); onClose(); }} onKeyDown={event => {
    if (event.key === 'ArrowLeft' && items.length > 1) { event.preventDefault(); step(-1); }
    if (event.key === 'ArrowRight' && items.length > 1) { event.preventDefault(); step(1); }
  }}>
    <div className="viewer-top"><span aria-live="polite">{index + 1} / {items.length}</span><button ref={closeButton} type="button" onClick={onClose} aria-label="Close image viewer">×</button></div>
    <div className="viewer-stage">
      <button type="button" aria-label="Previous image" disabled={items.length < 2} onClick={() => step(-1)}>‹</button>
      <img key={item.id} src={item.src} alt={item.alt} width={item.width} height={item.height}
        className={swipe ? 'viewer-swipe-image' : undefined}
        onTouchStart={swipe ? event => { const touch = event.touches[0]; touchStart.current = event.touches.length === 1 && touch ? { x: touch.clientX, y: touch.clientY } : null; } : undefined}
        onTouchMove={swipe ? event => { if (event.touches.length > 1) touchStart.current = null; } : undefined}
        onTouchCancel={swipe ? () => { touchStart.current = null; } : undefined}
        onTouchEnd={swipe ? event => {
          const start = touchStart.current; touchStart.current = null;
          const end = event.changedTouches[0];
          if (!start || !end || event.touches.length || items.length < 2) return;
          const dx = end.clientX - start.x, dy = end.clientY - start.y;
          if (Math.abs(dx) >= 50 && Math.abs(dx) > Math.abs(dy) * 1.5) step(dx < 0 ? 1 : -1);
        } : undefined}/>
      <button type="button" aria-label="Next image" disabled={items.length < 2} onClick={() => step(1)}>›</button>
    </div>
    {item.caption && <p className="viewer-caption">{item.caption}</p>}
  </dialog>;
}
