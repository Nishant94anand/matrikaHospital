'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { NavGroup } from '@/lib/content/types';
import { aboutAnchorHref } from '@/lib/content/navigation';

export default function DesktopNavigation({ navigation, pathname }: { navigation: NavGroup[]; pathname: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const active = (href: string) => href === '/' ? pathname === '/' : pathname === href || pathname.startsWith(href + '/');
  const close = (href: string) => setExpanded(current => current === href ? null : current);

  useEffect(() => { setExpanded(null); }, [pathname]);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 64rem)');
    const reset = () => setExpanded(null);
    query.addEventListener('change', reset);
    return () => query.removeEventListener('change', reset);
  }, []);
  useEffect(() => {
    if (!expanded) return;
    const outside = (event: PointerEvent) => {
      if (event.target instanceof Node && !navRef.current?.contains(event.target)) setExpanded(null);
    };
    const escape = (event: KeyboardEvent) => {
      if (event.key !== 'Escape') return;
      const trigger = navRef.current?.querySelector<HTMLButtonElement>('.desktop-nav-toggle[aria-expanded="true"]');
      const group = trigger?.closest('.desktop-nav-group');
      if (group?.contains(document.activeElement)) trigger?.focus();
      setExpanded(null);
    };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', escape);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', escape);
    };
  }, [expanded]);

  return <div ref={navRef} className="container desktop-nav">
    {navigation.map((item, index) => {
      const hasChildren = item.children.length > 0;
      const isOpen = hasChildren && expanded === item.href;
      const panelId = 'desktop-subnav-' + index;
      return <div key={item.href} className={'desktop-nav-group' + (active(item.href) ? ' nav-active' : '') + (isOpen ? ' desktop-nav-open' : '')}
        onPointerEnter={event => {
          if (event.pointerType === 'mouse') setExpanded(hasChildren ? item.href : null);
        }}
        onPointerLeave={event => {
          // Keep a keyboard-focused submenu available until focus leaves or Escape is pressed.
          if (event.pointerType === 'mouse' && !event.currentTarget.querySelector(':focus-visible')) close(item.href);
        }}
        onBlur={event => {
          if (!event.currentTarget.contains(event.relatedTarget)) close(item.href);
        }}>
        <div className="desktop-nav-row">
          <Link className="desktop-nav-parent" href={item.href} aria-current={active(item.href) ? (pathname === item.href ? 'page' : 'location') : undefined} onClick={() => setExpanded(null)}>{item.label}</Link>
          {hasChildren && <button type="button" className="desktop-nav-toggle" aria-label={'Subpages of ' + item.label} aria-expanded={isOpen} aria-controls={panelId}
            onClick={() => setExpanded(current => current === item.href ? null : item.href)}>
            <svg aria-hidden="true" viewBox="0 0 16 16" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="m4 6 4 4 4-4"/></svg>
          </button>}
        </div>
        {hasChildren && <ul id={panelId} className="desktop-dropdown" hidden={!isOpen}>
          {item.children.map(child => <li key={child.href}>
            {item.href === '/about' ? <a href={aboutAnchorHref(child.href)} onClick={() => setExpanded(null)}>{child.label}<span aria-hidden="true">›</span></a> : <Link href={child.href} prefetch={false} aria-current={pathname === child.href ? 'page' : undefined} onClick={() => setExpanded(null)}>{child.label}<span aria-hidden="true">›</span></Link>}
          </li>)}
        </ul>}
      </div>;
    })}
  </div>;
}
