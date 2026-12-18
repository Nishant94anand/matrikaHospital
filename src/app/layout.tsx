import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import { getSiteContent, getDeliveryCounterConfig } from '@/lib/content/provider';
import DeliveryCelebrationModal from '@/components/layout/DeliveryCelebrationModal';
import './globals.css';
const site = getSiteContent();
export const metadata: Metadata = {
  title: { default: site.name + ' – ' + site.institution, template: '%s | ' + site.name },
  description: site.description,
  robots: site.preview.enabled ? { index: false, follow: false } : undefined,
};
export default function RootLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body id="top"><a className="skip-link" href="#main">Skip to content</a><Header site={site}/>{site.preview.enabled && <div className="preview-notice">{site.preview.notice}</div>}<main id="main" tabIndex={-1}>{children}</main><Footer site={site}/>{site.preview.enabled && <DeliveryCelebrationModal config={getDeliveryCounterConfig()} label={site.footer.deliveryCounterLabel}/>}</body></html>;
}
