'use client';
import { useState } from 'react';
import type { MediaItem } from '@/lib/content/types';
import MediaImage from '@/components/media/MediaImage';
import ImageViewer from '@/components/media/ImageViewer';

export default function DoctorPortrait({ image, expandLabel, placeholderLabel }: { image: MediaItem; expandLabel: string; placeholderLabel: string }) {
  const [open, setOpen] = useState(false);
  return <figure className="doctor-portrait">
    <button className="doctor-portrait-button" type="button" onClick={() => setOpen(true)} aria-label={expandLabel}>
      <MediaImage item={image} className="doctor-portrait-image" eager/>
      <span className="expand-button" aria-hidden="true">⤢</span>
      <span className="doctor-image-label">{placeholderLabel}</span>
    </button>
    <figcaption>{image.caption}</figcaption>
    {open && <ImageViewer items={[image]} index={0} onChange={() => {}} onClose={() => setOpen(false)}/>}
  </figure>;
}
