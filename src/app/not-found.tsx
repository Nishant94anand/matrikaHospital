import { getSiteContent } from '@/lib/content/provider';
import Link from 'next/link';
export default function NotFound() {
  const site = getSiteContent();
  return <section className="container section-inner"><h1>Page not found</h1><Link className="primary-button" href="/">{site.preview.homeLink}</Link></section>;
}
