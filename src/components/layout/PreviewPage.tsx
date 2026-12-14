import Link from 'next/link';
import type { SiteContent, NavLink } from '@/lib/content/types';
export default function PreviewPage({ label, site, links = [] }: { label: string; site: SiteContent; links?: NavLink[] }) {
  return <article className="preview-page"><h1>{label}</h1><p className="eyebrow">{site.preview.pageHeading}</p><p>{site.preview.pageMessage}</p>{!!links.length && <ul className="preview-links">{links.map(item => <li key={item.href}><Link href={item.href}>{item.label}</Link></li>)}</ul>}<Link className="primary-button" href="/">{site.preview.homeLink}</Link></article>;
}
