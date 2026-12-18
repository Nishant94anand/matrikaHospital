'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import type { NavGroup } from '@/lib/content/types';
export default function SectionLayout({ group, children, overviewLabel }: { group?: NavGroup; children: ReactNode; overviewLabel?: string }) {
  const pathname = usePathname().replace(/\/$/, '');
  if (!group?.children.length) return <div className="container section-inner">{children}</div>;
  const about = group.href === '/about';
  const activePath = about && pathname === group.href ? group.children[0]?.href : pathname;
  const links = overviewLabel ? [{ label: overviewLabel, href: group.href }, ...group.children] : group.children;
  return <div className={'container section-shell' + (about || overviewLabel ? ' about-shell' : '')}><aside className="section-sidebar"><nav aria-label={group.label}><h2>{group.label}</h2><ul>{links.map(item => <li key={item.href}><Link className={activePath === item.href ? 'section-active' : ''} aria-current={activePath === item.href ? 'page' : undefined} href={item.href}>{item.label}</Link></li>)}</ul></nav></aside><div className="section-detail">{children}</div></div>;
}
