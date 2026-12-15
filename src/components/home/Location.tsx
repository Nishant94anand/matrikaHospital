import ContactDetails, { ContactIcon } from '@/components/layout/ContactDetails';
import type { HomeContent, SiteContent } from '@/lib/content/types';
export default function Location({ site, copy }: { site: SiteContent; copy: HomeContent['location'] }) {
  return <section className="container section-inner" aria-labelledby="location-title">
    <div className="section-heading"><h2 id="location-title">{copy.heading}</h2><p>{copy.intro}</p></div>
    <div className="location-grid">
      <div className="map-frame">{site.mapEmbedUrl ? <iframe src={site.mapEmbedUrl} title={copy.embedTitle} loading="lazy" referrerPolicy="strict-origin-when-cross-origin" allowFullScreen/> : <div className="empty-media">{site.address}</div>}</div>
      <div className="location-details"><h3>{site.name} – {site.institution}</h3><ContactDetails site={site}/>{site.preview.enabled && <p className="muted">{copy.previewNote}</p>}<a className="primary-button" href={site.directionsUrl}><ContactIcon name="directions"/>{copy.directionsLabel}</a></div>
    </div>
  </section>;
}
