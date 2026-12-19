'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState, type ReactNode } from 'react';
import type { NavGroup } from '@/lib/content/types';
import { aboutAnchorHref } from '@/lib/content/navigation';

export default function SectionLayout({ group, children, overviewLabel }: { group?: NavGroup; children: ReactNode; overviewLabel?: string }) {
  const pathname = usePathname().replace(/\/$/, '');
  const about = group?.href === '/about';
  const scrollMode = about && pathname === '/about';
  const [visibleSlug, setVisibleSlug] = useState<string | null>(null);

  useEffect(() => {
    if (!scrollMode) return;
    const sections = Array.from(document.querySelectorAll<HTMLElement>('.about-overview [data-about-section]'));
    if (!sections.length) return;
    const header = document.querySelector<HTMLElement>('.site-header');
    const overview = document.querySelector<HTMLElement>('.about-overview');
    let frame = 0;
    let initialFrame = 0;
    const update = () => {
      frame = 0;
      const line = (header?.getBoundingClientRect().bottom ?? 0) + 32;
      let current = sections[0];
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= line) current = section;
        else break;
      }
      // Short final section may be unable to reach the activation line.
      const last = sections[sections.length - 1];
      if (overview && overview.getBoundingClientRect().bottom <= window.innerHeight + 4 && last.getBoundingClientRect().top < window.innerHeight) current = last;
      setVisibleSlug(current.id);
    };
    const schedule = () => { if (!frame) frame = window.requestAnimationFrame(update); };
    const alignInitialHash = () => {
      const target = sections.find(section => '#' + section.id === window.location.hash);
      // On direct loads the sticky-header height becomes available after hydration.
      if (target) target.scrollIntoView({ block: 'start', behavior: 'instant' });
      schedule();
    };
    initialFrame = window.requestAnimationFrame(() => { initialFrame = window.requestAnimationFrame(alignInitialHash); });
    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('hashchange', schedule);
    const observer = new ResizeObserver(schedule);
    if (header) observer.observe(header);
    if (overview) observer.observe(overview);
    schedule();
    return () => {
      window.cancelAnimationFrame(frame);
      window.cancelAnimationFrame(initialFrame);
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      window.removeEventListener('hashchange', schedule);
      observer.disconnect();
    };
  }, [scrollMode]);

  if (!group?.children.length) return <div className="container section-inner">{children}</div>;
  const activePath = scrollMode ? '/about/' + (visibleSlug ?? group.children[0]?.href.split('/').pop()) : pathname;
  const links = overviewLabel ? [{ label: overviewLabel, href: group.href }, ...group.children] : group.children;
  return <div className={'container section-shell' + (about || overviewLabel ? ' about-shell' : '')}><aside className="section-sidebar"><nav aria-label={group.label}><h2>{group.label}</h2><ul>{links.map(item => <li key={item.href}>{about
    ? <a className={activePath === item.href ? 'section-active' : ''} aria-current={activePath === item.href ? 'location' : undefined} href={aboutAnchorHref(item.href)}>{item.label}</a>
    : <Link className={activePath === item.href ? 'section-active' : ''} aria-current={activePath === item.href ? 'page' : undefined} href={item.href}>{item.label}</Link>}</li>)}</ul></nav></aside><div className="section-detail">{children}</div></div>;
}
