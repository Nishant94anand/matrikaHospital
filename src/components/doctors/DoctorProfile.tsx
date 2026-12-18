import Link from 'next/link';
import type { Doctor, DoctorsContent } from '@/lib/content/types';
import DoctorPortrait from './DoctorPortrait';

export default function DoctorProfile({ doctor, copy }: { doctor: Doctor; copy: DoctorsContent }) {
  return <article className="about-page doctor-profile">
    <header className="about-heading">
      <Link className="doctor-back" href="/doctors">‹ {copy.backLabel}</Link>
      <h1>{doctor.name}</h1>
      <p className="about-lead">{doctor.role}</p>
      <span className="about-draft-label">{copy.draftLabel}</span>
    </header>
    <div className="doctor-profile-intro">
      <DoctorPortrait image={doctor.image} expandLabel={copy.expandLabel + ' — ' + doctor.name} placeholderLabel={copy.placeholderLabel}/>
      <div className="doctor-facts">
        <section><h2>{copy.qualificationsHeading}</h2><ul>{doctor.qualifications.map(item => <li key={item}>{item}</li>)}</ul></section>
        <section><h2>{copy.experienceHeading}</h2><p>{doctor.experience}</p></section>
        <p>{doctor.summary}</p>
      </div>
    </div>
    <section className="doctor-biography"><h2>{copy.aboutHeading}</h2><div className="about-prose">{doctor.paragraphs.map((paragraph, i) => <p key={i}>{paragraph}</p>)}</div></section>
    {!!doctor.expertise.length && <section className="doctor-expertise"><h2>{copy.expertiseHeading}</h2><ul>{doctor.expertise.map(item => <li key={item}>{item}</li>)}</ul></section>}
    <aside className="about-review-note about-review-draft">{doctor.reviewNote}</aside>
  </article>;
}
