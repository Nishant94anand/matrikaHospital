'use client';
import { useEffect, useState } from 'react';
import { calculateDeliveryCount } from '@/lib/content/delivery-counter.mjs';
import type { DeliveryCounterConfig } from '@/lib/content/types';

export default function DeliveryCounter({ config, label }: { config: DeliveryCounterConfig; label: string }) {
  const [count, setCount] = useState<number | null>(null);
  useEffect(() => {
    const update = () => setCount(calculateDeliveryCount(config));
    update();
    // Refresh at each minute boundary, including IST midnight. Recheck on
    // visibility/focus for suspended tabs and device clock changes.
    let timer: number;
    const tick = () => {
      update();
      timer = window.setTimeout(tick, 60000 - Date.now() % 60000 + 50);
    };
    timer = window.setTimeout(tick, 60000 - Date.now() % 60000 + 50);
    const resume = () => { window.clearTimeout(timer); tick(); };
    window.addEventListener('focus', resume);
    document.addEventListener('visibilitychange', resume);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('focus', resume);
      document.removeEventListener('visibilitychange', resume);
    };
  }, [config]);
  return <div className="delivery-counter">
    <svg className="delivery-counter-icon" aria-hidden="true" viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 5c-4-4-6 2-2 4"/><path d="M5 13a11 11 0 0 1 22 0 3 3 0 1 1 0 6 11 11 0 0 1-22 0 3 3 0 1 1 0-6Z"/><path d="M12 16h.01M20 16h.01M12 21q4 4 8 0"/>
    </svg>
    <div className="delivery-counter-copy"><strong className="delivery-counter-number">{count === null ? '—' : count.toLocaleString('en-IN')}</strong><span>{label}</span></div>
  </div>;
}
