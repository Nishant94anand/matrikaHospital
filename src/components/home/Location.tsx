'use client';
import { useEffect, useRef, useState } from 'react';
import ContactDetails, { ContactIcon } from '@/components/layout/ContactDetails';
import type { HomeContent, SiteContent } from '@/lib/content/types';

export default function Location({ site, copy }: { site: SiteContent; copy: HomeContent['location'] }) {
  const frame = useRef<HTMLDivElement>(null);
  const [requested, setRequested] = useState(false);
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const element = frame.current;
    if (!element || !site.mapEmbedUrl) return;
    if (typeof IntersectionObserver === 'undefined') {
      setRequested(true);
      return;
    }
    // Load the eager iframe as the visitor approaches the map. Do not rely
    // on browser-specific native iframe lazy-loading heuristics.
    const observer = new IntersectionObserver(entries => {
      if (entries.some(entry => entry.isIntersecting)) {
        setRequested(true);
        observer.disconnect();
      }
    }, { rootMargin: '300px 0px' });
    observer.observe(element);
    return () => observer.disconnect();
  }, [site.mapEmbedUrl]);

  function reloadMap() {
    setRequested(true);
    setAttempt(value => value + 1);
  }

  return <section className="container section-inner" aria-labelledby="location-title">
    <div className="section-heading"><h2 id="location-title">{copy.heading}</h2><p>{copy.intro}</p></div>
    <div className="location-grid">
      <div className="location-map">
        <div className="map-frame" ref={frame}>
          {site.mapEmbedUrl && requested
            ? <iframe key={attempt} src={site.mapEmbedUrl} title={copy.embedTitle} width={640} height={480} loading="eager" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/>
            : <div className="map-placeholder">
                <p>{site.address}</p>
                {site.mapEmbedUrl && <button type="button" className="outline-button" onClick={reloadMap}>{copy.loadMapLabel}</button>}
              </div>}
        </div>
        {site.mapEmbedUrl && requested && <div className="map-help">
          <p>{copy.mapHelp}</p>
          <button type="button" className="text-button" onClick={reloadMap}>{copy.reloadMapLabel}</button>
        </div>}
      </div>
      <div className="location-details"><h3>{site.name} – {site.institution}</h3><ContactDetails site={site}/>{site.preview.enabled && <p className="muted">{copy.previewNote}</p>}<a className="primary-button" href={site.directionsUrl}><ContactIcon name="directions"/>{copy.directionsLabel}</a></div>
    </div>
  </section>;
}
