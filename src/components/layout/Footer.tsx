import Link from 'next/link';
import ContactDetails from '@/components/layout/ContactDetails';
import type { SiteContent } from '@/lib/content/types';
import { aboutAnchorHref } from '@/lib/content/navigation';
import { getDeliveryCounterConfig } from '@/lib/content/provider';
import DeliveryCounter from '@/components/layout/DeliveryCounter';
import DeliveryCelebrationCard from '@/components/layout/DeliveryCelebrationCard';
function SocialIcon({ label }: { label: string }) {
  return <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8">
    {label === 'Instagram' ? <><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></> : label === 'Facebook' ? <path d="M14 21v-8h3l.5-3H14V7.5c0-1 .5-1.5 1.5-1.5H18V3h-3c-3 0-5 2-5 5v2H7v3h3v8" fill="currentColor" stroke="none"/> : <><path d="M4 4h4l12 16h-4L4 4Z"/><path d="M20 4 4 20"/></>}
  </svg>;
}
export default function Footer({ site }: { site: SiteContent }) {
  const careers = site.navigation.flatMap(item => item.children).find(item => item.href === '/about/careers');
  const services = site.navigation.find(item => item.href === '/services')?.children ?? [];
  return <footer className="site-footer">
    <div className="container footer-grid">
      <div><div className="footer-brand">{site.name}</div><p className="footer-institution">{site.institution}</p><p>{site.description}</p><h2>{site.footer.socialTitle}</h2><div className="social-row">{site.social.map(item => item.url ? <a key={item.label} href={item.url} aria-label={item.label} className="social-icon"><SocialIcon label={item.label}/></a> : <span key={item.label} className="social-icon social-pending" aria-label={item.label + ' — link pending'} role="img"><SocialIcon label={item.label}/></span>)}</div>{site.preview.enabled && site.social.some(item => !item.url) && <small>{site.preview.socialPending}</small>}</div>
      <div><h2>{site.footer.quickLinksTitle}</h2><ul>{[...site.navigation, ...(careers ? [careers] : [])].map(item => <li key={item.href}>{item.href.startsWith('/about/') ? <a href={aboutAnchorHref(item.href)}>{item.label}</a> : <Link href={item.href}>{item.label}</Link>}</li>)}</ul></div>
      <div><h2>{site.footer.servicesTitle}</h2><ul>{services.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul></div>
      <div className="footer-contact-column"><h2>{site.footer.contactTitle}</h2><ContactDetails site={site} showDirections/>{site.preview.enabled && <DeliveryCounter config={getDeliveryCounterConfig()} label={site.footer.deliveryCounterLabel}/>}</div>
    </div>
    <div className="footer-bottom"><div className="container footer-bottom-inner"><small>© {new Date().getFullYear()} {site.name} – {site.institution}. {site.footer.copyright}</small><div>{site.policies.map(item => <Link key={item.href} href={item.href}>{item.label}</Link>)}<a href="#top">Back to top ↑</a></div></div></div>
    {site.preview.enabled && <DeliveryCelebrationCard config={getDeliveryCounterConfig()} label={site.footer.deliveryCounterLabel}/>}
  </footer>;
}
