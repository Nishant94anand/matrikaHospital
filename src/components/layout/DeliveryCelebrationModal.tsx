'use client';
import { useEffect, useRef, useState } from 'react';
import { calculateDeliveryCount } from '@/lib/content/delivery-counter.mjs';
import type { DeliveryCounterConfig } from '@/lib/content/types';
import copy from '@/content/delivery-celebration-modal.json';
import './DeliveryCelebrationModal.css';

export default function DeliveryCelebrationModal({ config, label }: { config: DeliveryCounterConfig; label: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    setCount(calculateDeliveryCount(config));
    if (dialog.current && !dialog.current.open) dialog.current.showModal();
  }, [config]);

  return <dialog ref={dialog} className="delivery-celebration-modal" aria-labelledby="delivery-modal-heading">
    <button type="button" className="delivery-modal-close" aria-label={copy.closeLabel} onClick={() => dialog.current?.close()}>×</button>
    <p className="delivery-modal-preview">{copy.previewLabel}</p>
    <div className="delivery-modal-icon" aria-hidden="true">
      <svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 5c-4-4-6 2-2 4"/><path d="M5 13a11 11 0 0 1 22 0 3 3 0 1 1 0 6 11 11 0 0 1-22 0 3 3 0 1 1 0-6Z"/><path d="M12 16h.01M20 16h.01M12 21q4 4 8 0"/></svg>
    </div>
    <p className="delivery-modal-eyebrow">{copy.eyebrow}</p>
    <strong className="delivery-modal-number">{count === null ? '—' : count.toLocaleString('en-IN')}</strong>
    <h2 id="delivery-modal-heading">{label}</h2>
    <p>{copy.description}</p>
    <p className="delivery-modal-thanks">{copy.thanks}</p>
    <button type="button" className="outline-button" onClick={() => dialog.current?.close()}>{copy.continueLabel}</button>
  </dialog>;
}
