import Link from 'next/link';
import type { PoliciesContent, PolicyPageContent } from '@/lib/content/types';

export default function PolicyPage({ content, policy }: { content: PoliciesContent; policy: PolicyPageContent }) {
  return <article className="about-page policy-page">
    <header className="about-heading">
      <p className="eyebrow">{content.eyebrow}</p>
      <h1>{policy.title}</h1>
    </header>
    <aside className="about-review-note about-review-draft">{content.draftLabel}</aside>
    <div className="about-prose">
      <p>{policy.intro}</p>
      {policy.sections.map(section => <section className="policy-section" key={section.heading}>
        <h2>{section.heading}</h2>
        {section.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
      </section>)}
      <div><Link href="/contact" className="outline-button">{content.contactLabel} ›</Link></div>
    </div>
  </article>;
}
