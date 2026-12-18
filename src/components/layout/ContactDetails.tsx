import type { SiteContent } from '@/lib/content/types';

export function ContactIcon({ name }: { name: 'location' | 'phone' | 'email' | 'directions' }) {
  return <svg className="contact-icon" aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
    {name === 'location' && <><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/></>}
    {name === 'phone' && <path d="M22 16.9v3a2 2 0 0 1-2.2 2 18 18 0 0 1-7.9-2.8 18 18 0 0 1-5.5-5.5 18 18 0 0 1-2.8-7.9A2 2 0 0 1 5.6 3h3a2 2 0 0 1 2 1.7l.6 3a2 2 0 0 1-.6 2l-1.3 1.3a14 14 0 0 0 5.7 5.7l1.3-1.3a2 2 0 0 1 2-.6l2.9.6a2 2 0 0 1 .8 1.5Z"/>}
    {name === 'email' && <><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/></>}
    {name === 'directions' && <path d="m3 11 18-8-8 18-2-8-8-2Z"/>}
  </svg>;
}

// Contact information is shared across layouts; storage and lookup remain in the content provider.
export default function ContactDetails({ site, compact = false, showDirections = false }: {
  site: SiteContent; compact?: boolean; showDirections?: boolean;
}) {
  return <address className={'contact-details' + (compact ? ' header-contact' : '')}>
    <a className="contact-row" href={site.directionsUrl}><ContactIcon name="location"/><span>{compact ? site.location : site.address}</span></a>
    {site.phone && <a className="contact-row contact-phone" href={'tel:' + site.phone.replace(/[^+\d]/g, '')}><ContactIcon name="phone"/><span>{site.phone}</span></a>}
    {site.email && <a className="contact-row" href={'mailto:' + site.email}><ContactIcon name="email"/><span>{site.email}</span></a>}
    {!site.phone && !site.email && site.preview.enabled && <small>{site.preview.contactPending}</small>}
    {showDirections && <a className="contact-row" href={site.directionsUrl}><ContactIcon name="directions"/><span>{site.footer.directionsLabel}</span></a>}
  </address>;
}
