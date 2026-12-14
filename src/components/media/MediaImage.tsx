'use client';
import { useState } from 'react';
import type { MediaItem } from '@/lib/content/types';
export default function MediaImage({ item, eager = false, className }: { item: MediaItem; eager?: boolean; className?: string }) {
  const [failed, setFailed] = useState(false);
  return failed ? <div className={'image-fallback ' + (className ?? '')} role="img" aria-label={item.alt}>Image unavailable</div> : <img src={item.src} alt={item.alt} width={item.width} height={item.height} loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : 'auto'} decoding="async" className={className} onError={() => setFailed(true)}/>;
}
