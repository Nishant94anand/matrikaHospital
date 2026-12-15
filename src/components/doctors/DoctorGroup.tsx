'use client';
import Link from 'next/link';
import { useEffect, useRef, useState } from 'react';
import type { DoctorGroup as Group, DoctorsContent } from '@/lib/content/types';
import MediaImage from '@/components/media/MediaImage';
import ImageViewer from '@/components/media/ImageViewer';

type Copy = Pick<DoctorsContent, 'profileLabel' | 'expandLabel' | 'previousLabel' | 'nextLabel' | 'placeholderLabel'>;

export default function DoctorGroup({ group, copy }: { group: Group; copy: Copy }) {
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [viewer, setViewer] = useState<number | null>(null);
  const doctors = group.doctors;
  function syncPosition() {
    const element = track.current;
    if (!element) return;
    const first = element.children[0] as HTMLElement | undefined;
    const second = element.children[1] as HTMLElement | undefined;
    const pitch = second && first ? second.offsetLeft - first.offsetLeft : element.clientWidth;
    setIndex(Math.max(0, Math.min(doctors.length - 1, Math.round(element.scrollLeft / Math.max(1, pitch)))));
  }
  useEffect(() => {
    const element = track.current;
    if (!element) return;
    if (typeof ResizeObserver === 'undefined') return;
    const observer = new ResizeObserver(syncPosition);
    observer.observe(element);
    return () => observer.disconnect();
  }, [doctors.length]);
  function step(delta: number) {
    const element = track.current;
    if (!element) return;
    const target = Math.max(0, Math.min(doctors.length - 1, index + delta));
    const card = element.children[target] as HTMLElement | undefined;
    if (card) element.scrollTo({ left: card.offsetLeft, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
  }
  return <section className="doctor-group" aria-labelledby={'doctor-group-' + group.id}>
    <div className="doctor-group-heading">
      <h2 id={'doctor-group-' + group.id}>{group.title}</h2>
      <p>{group.description}</p>
    </div>
    <div className="doctor-track" ref={track} onScroll={syncPosition} role="group" aria-label={group.title}>
      {doctors.map((doctor, i) => <article className="doctor-card" key={doctor.slug}>
        <Link href={'/doctors/' + doctor.slug} className="doctor-card-link">
          <div className="doctor-card-media">
            <MediaImage item={doctor.image} className="doctor-card-image"/>
            <span className="doctor-image-label">{copy.placeholderLabel}</span>
          </div>
          <div className="doctor-card-copy">
            <h3>{doctor.name}</h3>
            <p className="doctor-role">{doctor.role}</p>
            <p className="doctor-qualifications">{doctor.qualifications.join(' | ')}</p>
            <p>{doctor.summary}</p>
            <span className="doctor-profile-cta">{copy.profileLabel} <span aria-hidden="true">›</span></span>
          </div>
        </Link>
        <button type="button" className="expand-button doctor-expand" onClick={() => setViewer(i)} aria-label={copy.expandLabel + ' — ' + doctor.name}>⤢</button>
      </article>)}
    </div>
    {doctors.length > 1 && <div className="doctor-scroll-controls review-controls">
      <button type="button" className="outline-button" onClick={() => step(-1)} disabled={index === 0} aria-label={copy.previousLabel}>‹</button>
      <span className="review-position" aria-live="polite">{index + 1} / {doctors.length}</span>
      <button type="button" className="outline-button" onClick={() => step(1)} disabled={index === doctors.length - 1} aria-label={copy.nextLabel}>›</button>
    </div>}
    {viewer !== null && doctors[viewer] && <ImageViewer items={doctors.map(doctor => doctor.image)} index={viewer} onChange={setViewer} onClose={() => setViewer(null)}/>}
  </section>;
}
