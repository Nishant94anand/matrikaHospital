'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import ContactDetails from '@/components/layout/ContactDetails';
import DesktopNavigation from '@/components/layout/DesktopNavigation';
import type { SiteContent } from '@/lib/content/types';
import { aboutAnchorHref } from '@/lib/content/navigation';

export default function Header({ site }: { site: SiteContent }) {
  const pathname = usePathname();
  const normalized = pathname.replace(/\/$/, '') || '/';
  const active = (href: string) => href === '/' ? normalized === '/' : normalized === href || normalized.startsWith(href + '/');
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  const headerRef = useRef<HTMLElement>(null);
  const [scrolled, setScrolled] = useState(false);
  useEffect(() => {
    // Separate enter/exit thresholds prevent the shrinking header from toggling itself.
    let compact = false;
    const onScroll = () => {
      const next = compact ? window.scrollY > 16 : window.scrollY > 120;
      if (next !== compact) { compact = next; setScrolled(next); }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);
  useEffect(() => {
    const header = headerRef.current;
    if (!header) return;
    // Keep anchor targets and the mobile menu clear of the actual sticky header height.
    const root = document.documentElement;
    const updateHeight = () => root.style.setProperty('--sticky-header-height', `${header.offsetHeight}px`);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(header);
    return () => { observer.disconnect(); root.style.removeProperty('--sticky-header-height'); };
  }, []);
  useEffect(() => { setOpen(false); setGroup(null); }, [pathname]);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 64rem)');
    const reset = () => { setOpen(false); setGroup(null); };
    query.addEventListener('change', reset);
    return () => query.removeEventListener('change', reset);
  }, []);
  function close(returnFocus = false) { setOpen(false); setGroup(null); if (returnFocus) toggle.current?.focus(); }
  return <header ref={headerRef} className={scrolled ? "site-header is-compact" : "site-header"}>
    <div className="container branding">
      <Link href="/" className="brand-link" aria-label={site.logo.alt + ' — home'}><img src={site.logo.src} alt={site.logo.alt} width={160} height={114} /></Link>
      <div className="tagline">{site.tagline.map(line => <span key={line}>{line}</span>)}</div>
      <ContactDetails site={site} compact/>
    </div>
    <nav aria-label="Primary navigation" className="primary-nav" onKeyDown={e => { if (e.key === 'Escape' && open) close(true); }}>
      <DesktopNavigation navigation={site.navigation} pathname={normalized}/>
      <div className="container mobile-nav">
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => open ? close() : setOpen(true)}><span aria-hidden="true">{open ? '×' : '☰'}</span> {open ? 'Close menu' : 'Menu'}</button>
        <span className="mobile-current">{site.navigation.find(item => active(item.href))?.label}</span>
        {open && <div id="mobile-menu" className="mobile-menu">
          {site.navigation.map(item => <div key={item.href} className="mobile-group">
            <div className="mobile-group-row">
              <Link href={item.href} aria-current={normalized === item.href ? 'page' : undefined} onClick={() => close()}>{item.label}</Link>
              {!!item.children.length && <button type="button" aria-label={'Expand ' + item.label} aria-expanded={group === item.href} onClick={() => setGroup(group === item.href ? null : item.href)}>{group === item.href ? '−' : '+'}</button>}
            </div>
            {group === item.href && <div className="mobile-children">{item.children.map(child => item.href === '/about' ? <a key={child.href} href={aboutAnchorHref(child.href)} onClick={() => close()}>{child.label}</a> : <Link key={child.href} href={child.href} aria-current={normalized === child.href ? 'page' : undefined} onClick={() => close()}>{child.label}</Link>)}</div>}
          </div>)}
        </div>}
      </div>
    </nav>
  </header>;
}
