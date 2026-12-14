'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import type { SiteContent } from '@/lib/content/types';

export default function Header({ site }: { site: SiteContent }) {
  const pathname = usePathname();
  const normalized = pathname.replace(/\/$/, '') || '/';
  const active = (href: string) => href === '/' ? normalized === '/' : normalized === href || normalized.startsWith(href + '/');
  const [open, setOpen] = useState(false);
  const [group, setGroup] = useState<string | null>(null);
  const toggle = useRef<HTMLButtonElement>(null);
  useEffect(() => { setOpen(false); setGroup(null); }, [pathname]);
  useEffect(() => {
    const query = window.matchMedia('(min-width: 64rem)');
    const reset = () => { setOpen(false); setGroup(null); };
    query.addEventListener('change', reset);
    return () => query.removeEventListener('change', reset);
  }, []);
  function close(returnFocus = false) { setOpen(false); setGroup(null); if (returnFocus) toggle.current?.focus(); }
  return <header className="site-header">
    <div className="container branding">
      <Link href="/" className="brand-link" aria-label={site.logo.alt + ' — home'}><img src={site.logo.src} alt={site.logo.alt} width={160} height={114} /></Link>
      <div className="tagline">{site.tagline.map(line => <span key={line}>{line}</span>)}</div>
      <address className="header-contact">
        <span>{site.location}</span>
        {site.phone && <a href={'tel:' + site.phone.replace(/[^+\d]/g, '')}>{site.phone}</a>}
        {site.email && <a href={'mailto:' + site.email}>{site.email}</a>}
        {!site.phone && !site.email && site.preview.enabled && <small>{site.preview.contactPending}</small>}
      </address>
    </div>
    <nav aria-label="Primary navigation" className="primary-nav" onKeyDown={e => { if (e.key === 'Escape' && open) close(true); }}>
      <div className="container desktop-nav">
        {site.navigation.map(item => <Link key={item.href} href={item.href} className={active(item.href) ? 'nav-active' : ''} aria-current={active(item.href) ? (normalized === item.href ? 'page' : 'location') : undefined}>{item.label}</Link>)}
      </div>
      <div className="container mobile-nav">
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="mobile-menu" onClick={() => open ? close() : setOpen(true)}><span aria-hidden="true">{open ? '×' : '☰'}</span> {open ? 'Close menu' : 'Menu'}</button>
        <span className="mobile-current">{site.navigation.find(item => active(item.href))?.label}</span>
        {open && <div id="mobile-menu" className="mobile-menu">
          {site.navigation.map(item => <div key={item.href} className="mobile-group">
            <div className="mobile-group-row">
              <Link href={item.href} aria-current={normalized === item.href ? 'page' : undefined} onClick={() => close()}>{item.label}</Link>
              {!!item.children.length && <button type="button" aria-label={'Expand ' + item.label} aria-expanded={group === item.href} onClick={() => setGroup(group === item.href ? null : item.href)}>{group === item.href ? '−' : '+'}</button>}
            </div>
            {group === item.href && <div className="mobile-children">{item.children.map(child => <Link key={child.href} href={child.href} aria-current={normalized === child.href ? 'page' : undefined} onClick={() => close()}>{child.label}</Link>)}</div>}
          </div>)}
        </div>}
      </div>
    </nav>
  </header>;
}
