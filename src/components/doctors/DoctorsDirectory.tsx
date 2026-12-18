import type { DoctorsContent } from '@/lib/content/types';
import DoctorGroup from './DoctorGroup';

export default function DoctorsDirectory({ content }: { content: DoctorsContent }) {
  return <article className="about-page doctors-page">
    <header className="about-heading">
      <p className="eyebrow">{content.eyebrow}</p>
      <h1>{content.title}</h1>
      <p className="about-lead">{content.intro}</p>
      <span className="about-draft-label">{content.draftLabel}</span>
    </header>
    {content.groups.map(group => <DoctorGroup key={group.id} group={group} copy={{ profileLabel: content.profileLabel, expandLabel: content.expandLabel, previousLabel: content.previousLabel, nextLabel: content.nextLabel, placeholderLabel: content.placeholderLabel }}/>)}
    <aside className="about-review-note about-review-draft">{content.introNote}</aside>
  </article>;
}
