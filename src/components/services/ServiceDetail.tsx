import Link from 'next/link';
import type { Service, ServicesContent } from '@/lib/content/types';
import ServiceImages from './ServiceImages';

export default function ServiceDetail({ service, copy }: { service: Service; copy: ServicesContent }) {
  return <article className="about-page service-detail">
    <header className="about-heading">
      <Link className="doctor-back" href="/services">‹ {copy.backLabel}</Link>
      <h1>{service.name}</h1>
      <p className="about-lead">{service.lead}</p>
      <span className="about-draft-label">{copy.draftLabel}</span>
    </header>
    <div className="about-prose">{service.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div>
    {!!service.images.length && <ServiceImages key={service.slug} items={service.images} heading={copy.mediaHeading} expandLabel={copy.expandLabel}/>}
    <section className="about-card-section" aria-labelledby="service-care-title">
      <h2 id="service-care-title">{copy.detailsHeading}</h2>
      <div className="about-cards service-care-grid">
        {service.areas.map(area => <div className="about-card" key={area.title}><h3>{area.title}</h3><p>{area.text}</p></div>)}
      </div>
    </section>
    <aside className="about-review-note about-review-draft">{service.reviewNote}</aside>
    <section className="service-contact">
      <div><h2>{copy.contactHeading}</h2><p>{copy.contactText}</p></div>
      <Link className="primary-button" href="/contact">{copy.contactLabel} <span aria-hidden="true">›</span></Link>
    </section>
  </article>;
}
