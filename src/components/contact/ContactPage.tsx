import type { ContactContent, SiteContent } from '@/lib/content/types';
import { ContactIcon } from '@/components/layout/ContactDetails';

export default function ContactPage({ site, content }: { site: SiteContent; content: ContactContent }) {
  // Temporary contacts are deliberately confined to this preview page.
  const email = site.preview.enabled ? content.development.email ?? site.email : site.email;
  const whatsapp = site.preview.enabled ? content.development.whatsapp ?? content.production.whatsapp : content.production.whatsapp;
  const chatUrl = whatsapp ? 'https://wa.me/' + whatsapp.replace(/\D/g, '') + '?text=' + encodeURIComponent(content.chatMessage) : null;

  return <article className="contact-page">
    <header className="contact-page-heading">
      <h1>{content.title}</h1>
      <p>{content.intro}</p>
    </header>
    {site.preview.enabled && <p className="contact-dev-note">{content.devNotice}</p>}

    <div className="contact-page-grid">
      <section className="contact-visit" aria-labelledby="contact-address">
        <div className="contact-map-preview">
          {site.mapEmbedUrl && <iframe src={site.mapEmbedUrl} title={content.mapTitle} width={960} height={400} loading="eager" tabIndex={-1} aria-hidden="true" referrerPolicy="strict-origin-when-cross-origin"/>}
          <a className="contact-map-link" href={site.directionsUrl} target="_blank" rel="noopener noreferrer" aria-label={content.mapAction + ' — ' + site.name}>
            <span className="contact-map-action"><ContactIcon name="location"/>{content.mapAction}<span aria-hidden="true">↗</span></span>
          </a>
        </div>
        <div className="contact-visit-address">
          <span className="contact-method-icon"><ContactIcon name="location"/></span>
          <div><h2 id="contact-address">{content.addressLabel}</h2><p className="contact-institution">{site.name} – {site.institution}</p><address>{site.address}</address></div>
        </div>
      </section>

      <section className="contact-methods" aria-label={content.methodsHeading}>
        <h2 className="contact-methods-heading">{content.methodsHeading}</h2>
        {email ? <a className="contact-method" href={'mailto:' + email}>
          <span className="contact-method-icon"><ContactIcon name="email"/></span><span className="contact-method-copy"><span className="contact-method-label">{content.emailLabel}</span><span className="contact-method-value">{email}</span></span><span className="contact-method-arrow" aria-hidden="true">↗</span>
        </a> : <div className="contact-method"><span className="contact-method-icon"><ContactIcon name="email"/></span><span className="contact-method-copy"><span className="contact-method-label">{content.emailLabel}</span><span>{content.emailPending}</span></span></div>}
        {site.phone ? <a className="contact-method" href={'tel:' + site.phone.replace(/[^+\d]/g, '')}>
          <span className="contact-method-icon"><ContactIcon name="phone"/></span><span className="contact-method-copy"><span className="contact-method-label">{content.phoneLabel}</span><span className="contact-method-value">{site.phone}</span></span><span className="contact-method-arrow" aria-hidden="true">↗</span>
        </a> : <div className="contact-method"><span className="contact-method-icon"><ContactIcon name="phone"/></span><span className="contact-method-copy"><span className="contact-method-label">{content.phoneLabel}</span><span>{content.phonePending}</span></span></div>}
      </section>

      <section className="contact-chat" aria-labelledby="contact-chat-heading">
        <div><h2 id="contact-chat-heading">{content.chatHeading}</h2><p>{content.chatIntro}</p></div>
        {chatUrl ? <a className="contact-chat-button" href={chatUrl} target="_blank" rel="noopener noreferrer">
          <svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"><path d="M20.5 11.5a8.5 8.5 0 0 1-12.2 7.65L4 20.5l1.35-4.3A8.5 8.5 0 1 1 20.5 11.5Z"/><path d="m9 8 1.4 2.1-1 1c.7 1.4 1.7 2.4 3.2 3.1l1-1 2.2 1.4c-.1 1.2-.9 1.8-2 1.5-3.5-.8-5.6-3-6.3-6.3-.2-1 .5-1.8 1.5-1.8Z"/></svg>
          {content.chatLabel}<span aria-hidden="true">↗</span>
        </a> : <p>{content.chatPending}</p>}
      </section>
    </div>
    <p className="contact-privacy">{content.privacyNote}</p>
  </article>;
}
