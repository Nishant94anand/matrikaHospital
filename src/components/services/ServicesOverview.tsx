import Link from 'next/link';
import type { ServicesContent } from '@/lib/content/types';

export default function ServicesOverview({ content }: { content: ServicesContent }) {
  return <article className="about-page services-page">
    <header className="about-heading">
      <p className="eyebrow">{content.eyebrow}</p>
      <h1>{content.title}</h1>
      <p className="about-lead">{content.intro}</p>
      <span className="about-draft-label">{content.draftLabel}</span>
    </header>
    <div className="about-prose"><p>{content.paragraph}</p></div>
    <section className="service-directory" aria-labelledby="service-directory-title">
      <h2 id="service-directory-title">{content.listHeading}</h2>
      <p className="muted">{content.listIntro}</p>
      <ul className="service-list">
        {content.services.map(service => <li key={service.slug}>
          <Link className="service-list-link" href={'/services/' + service.slug}>
            <span><strong>{service.name}</strong><span className="service-list-summary">{service.summary}</span></span>
            <span className="service-list-arrow" aria-hidden="true">›</span>
          </Link>
        </li>)}
      </ul>
    </section>
    <aside className="about-review-note about-review-draft">{content.overviewNote}</aside>
  </article>;
}
