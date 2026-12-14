'use client';
import { useEffect, useRef } from 'react';
import type { MediaItem } from '@/lib/content/types';

type Props = { items: MediaItem[]; index: number; onChange: (index: number) => void; onClose: () => void };
export default function ImageViewer({ items, index, onChange, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const item = items[index];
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
      <img key={item.id} src={item.src} alt={item.alt} width={item.width} height={item.height}/>
      <button type="button" aria-label="Next image" disabled={items.length < 2} onClick={() => step(1)}>›</button>
    </div>
    <p className="viewer-caption">{item.caption}</p>
  </dialog>;
}
