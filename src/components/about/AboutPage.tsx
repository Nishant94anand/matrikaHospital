import type { AboutContent, AboutSection } from '@/lib/content/types';
import MediaImage from '@/components/media/MediaImage';
import { ContactIcon } from '@/components/layout/ContactDetails';

export default function AboutPage({ content, section }: { content: AboutContent; section: AboutSection }) {
  const email = section.emailAction;
  return <article className="about-page">
    <header className="about-heading">
      <p className="eyebrow">{content.eyebrow}</p>
      <h1>{section.title}</h1>
      <p className="about-lead">{section.lead}</p>
      {section.draft && <span className="about-draft-label">{content.draftLabel}</span>}
    </header>
    <div className={section.image ? 'about-story about-story-with-media' : 'about-story'}>
      <div className="about-prose">
        {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
      {section.image && <figure className="about-figure">
        <MediaImage key={section.image.id + section.image.src} item={section.image} className="about-image" eager/>
        <figcaption>{section.image.caption}</figcaption>
      </figure>}
    </div>
    {!!section.cards?.length && <section className="about-card-section" aria-label={section.cardsHeading ?? section.title}>
      {section.cardsHeading && <h2>{section.cardsHeading}</h2>}
      <div className="about-cards">
        {section.cards.map((card, index) => <div className="about-card" key={index}>
          <h3>{card.title}</h3>
          {card.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        </div>)}
      </div>
    </section>}
    {email && <section className="about-email">
      <h2>{email.heading}</h2><p>{email.description}</p>
      {email.recipient
        ? <a className="primary-button" href={'mailto:' + email.recipient + '?subject=' + encodeURIComponent(email.subject)}><ContactIcon name="email"/>{email.label}</a>
        : <><button type="button" disabled className="outline-button"><ContactIcon name="email"/>{email.label}</button><p className="muted">{email.pending}</p></>}
    </section>}
    {section.reviewNote && <aside className={'about-review-note' + (section.draft ? ' about-review-draft' : '')}>{section.reviewNote}</aside>}
  </article>;
}
