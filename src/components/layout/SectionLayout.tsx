'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import type { ReactNode } from 'react';
import type { NavGroup } from '@/lib/content/types';
export default function SectionLayout({ group, children }: { group?: NavGroup; children: ReactNode }) {
  const pathname = usePathname().replace(/\/$/, '');
  if (!group?.children.length) return <div className="container section-inner">{children}</div>;
  return <div className="container section-shell"><aside className="section-sidebar"><nav aria-label={group.label}><h2>{group.label}</h2><ul>{group.children.map(item => <li key={item.href}><Link className={pathname === item.href ? 'section-active' : ''} aria-current={pathname === item.href ? 'page' : undefined} href={item.href}>{item.label}</Link></li>)}</ul></nav></aside><div className="section-detail">{children}</div></div>;
}
