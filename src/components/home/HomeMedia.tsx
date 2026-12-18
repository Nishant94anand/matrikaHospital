'use client';
import { useEffect, useState } from 'react';
import type { HomeContent, HomeMedia as Media, SiteContent } from '@/lib/content/types';
import { loadHomeMedia } from '@/lib/content/media-client';
import HeroCarousel from './HeroCarousel';
import Testimonials from './Testimonials';
import Location from './Location';

export default function HomeMedia({ initialMedia, source, refreshIntervalMs, site, copy }: { initialMedia: Media; source: string; refreshIntervalMs: number; site: SiteContent; copy: HomeContent }) {
  const [media, setMedia] = useState(initialMedia);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  useEffect(() => {
    let active = true;
    let controller: AbortController | undefined;
    const refresh = async () => {
      controller?.abort(); const current = new AbortController(); controller = current;
      const timeout = window.setTimeout(() => current.abort(), 10000);
      try {
        const next = await loadHomeMedia(source, current.signal);
        if (active && !current.signal.aborted) { setMedia(next); setError(false); }
      } catch {
        if (active && controller === current) setError(true);
      } finally { window.clearTimeout(timeout); }
    };
    void refresh();
    const timer = refreshIntervalMs > 0 ? window.setInterval(refresh, refreshIntervalMs) : undefined;
    return () => { active = false; controller?.abort(); if (timer !== undefined) window.clearInterval(timer); };
  }, [source, refreshIntervalMs, retry]);
  return <>
    {error && <div className="container media-notice" role="status">{copy.mediaError} <button className="text-button" onClick={() => setRetry(value => value + 1)} type="button">{copy.retryLabel}</button></div>}
    <HeroCarousel items={media.hero} copy={copy.hero}/>
    <Location site={site} copy={copy.location}/>
    <Testimonials items={media.testimonials} copy={copy.testimonials} reviewsUrl={site.reviewsUrl}/>
  </>;
}
