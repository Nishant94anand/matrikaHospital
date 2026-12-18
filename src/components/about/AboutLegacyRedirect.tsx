'use client';
import { useEffect } from 'react';

export default function AboutLegacyRedirect({ href, title }: { href: string; title: string }) {
  // Static export has no server redirect runtime. Replace history so Back does
  // not revisit the compatibility URL; the link also works without JavaScript.
  useEffect(() => { window.location.replace(href); }, [href]);
  return <article className="about-page about-legacy">
    <header className="about-heading"><h1>{title}</h1></header>
    <p><a className="primary-button" href={href}>Continue to {title}</a></p>
  </article>;
}
