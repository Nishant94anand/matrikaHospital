'use client';
import { useEffect, useState } from 'react';
import { calculateDeliveryCount } from '@/lib/content/delivery-counter.mjs';
import type { DeliveryCounterConfig } from '@/lib/content/types';
import copy from '@/content/delivery-celebration-card.json';
import './DeliveryCelebrationCard.css';

export default function DeliveryCelebrationCard({ config, label }: { config: DeliveryCounterConfig; label: string }) {
  const [count, setCount] = useState<number | null>(null);
  const [dismissed, setDismissed] = useState(false);
  useEffect(() => {
    setCount(calculateDeliveryCount(config));
  }, [config]);

  if (dismissed || count === null) return null;
  return <aside className="delivery-celebration-card" aria-label={copy.eyebrow}>
    <button type="button" className="delivery-card-close" aria-label={copy.closeLabel} onClick={() => setDismissed(true)}>×</button>
    <p className="delivery-card-preview">{copy.previewLabel}</p>
    <p className="delivery-card-eyebrow">{copy.eyebrow}</p>
    <div className="delivery-card-main">
      <div className="delivery-card-icon" aria-hidden="true"><svg viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M17 5c-4-4-6 2-2 4"/><path d="M5 13a11 11 0 0 1 22 0 3 3 0 1 1 0 6 11 11 0 0 1-22 0 3 3 0 1 1 0-6Z"/><path d="M12 16h.01M20 16h.01M12 21q4 4 8 0"/></svg></div>
      <div><strong className="delivery-card-number">{count.toLocaleString('en-IN')}</strong><p className="delivery-card-label">{label}</p></div>
    </div>
    <p className="delivery-card-thanks">{copy.thanks}</p>
  </aside>;
}
