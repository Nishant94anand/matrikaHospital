import Link from 'next/link';
import type { GalleryAlbumWithImages, GalleryContent } from '@/lib/content/types';
import GalleryPhotos from './GalleryPhotos';

export default function GalleryAlbumPage({ album, copy }: { album: GalleryAlbumWithImages; copy: GalleryContent }) {
  return <article className="about-page gallery-page">
    <header className="about-heading">
      <Link className="doctor-back" href="/gallery">‹ {copy.backLabel}</Link>
      <h1>{album.name}</h1>
      <p className="about-lead">{album.description}</p>
      <p className="gallery-count">{album.images.length} {copy.photoLabel}</p>
      {album.draft && <span className="about-draft-label">{copy.draftLabel}</span>}
    </header>
    <GalleryPhotos key={album.slug} items={album.images} expandLabel={copy.expandLabel} emptyLabel={copy.emptyLabel}/>
    {album.draft && <aside className="about-review-note about-review-draft">{copy.draftNote}</aside>}
  </article>;
}
