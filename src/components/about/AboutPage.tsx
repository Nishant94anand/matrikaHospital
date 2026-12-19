import type { AboutContent, AboutSection } from '@/lib/content/types';
import MediaImage from '@/components/media/MediaImage';
import { ContactIcon } from '@/components/layout/ContactDetails';

export default function AboutPage({ content, section, slug, eager = false }: { content: AboutContent; section: AboutSection; slug: string; eager?: boolean }) {
  const email = section.emailAction;
  return <article id={slug} data-about-section className="about-page about-scroll-section" aria-labelledby={slug + '-heading'} tabIndex={-1}>
    <header className="about-heading">
      <h2 id={slug + '-heading'}>{section.title}</h2>
      <p className="about-lead">{section.lead}</p>
      {section.draft && <span className="about-draft-label">{content.draftLabel}</span>}
    </header>
    <div className={section.image ? 'about-story about-story-with-media' : 'about-story'}>
      <div className="about-prose">
        {section.paragraphs.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
      </div>
      {section.image && <figure className="about-figure">
        <MediaImage key={section.image.id + section.image.src} item={section.image} className="about-image" eager={eager}/>
        <figcaption>{section.image.caption}</figcaption>
      </figure>}
    </div>
    {!!section.cards?.length && <section className="about-card-section" aria-label={section.cardsHeading ?? section.title}>
      {section.cardsHeading && <h3>{section.cardsHeading}</h3>}
      <div className="about-cards">
        {section.cards.map((card, index) => <div className="about-card" key={index}>
          {section.cardsHeading ? <h4>{card.title}</h4> : <h3>{card.title}</h3>}
          {card.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        </div>)}
      </div>
    </section>}
    {email && <section className="about-email">
      <h3>{email.heading}</h3><p>{email.description}</p>
      {email.recipient
        ? <a className="primary-button" href={'mailto:' + email.recipient + '?subject=' + encodeURIComponent(email.subject)}><ContactIcon name="email"/>{email.label}</a>
        : <><button type="button" disabled className="outline-button"><ContactIcon name="email"/>{email.label}</button><p className="muted">{email.pending}</p></>}
    </section>}
    {section.reviewNote && <aside className={'about-review-note' + (section.draft ? ' about-review-draft' : '')}>{section.reviewNote}</aside>}
  </article>;
}
