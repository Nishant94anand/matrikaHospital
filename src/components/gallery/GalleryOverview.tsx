import Link from 'next/link';
import type { GalleryAlbumWithImages, GalleryContent } from '@/lib/content/types';
import GalleryPhotos from './GalleryPhotos';

export default function GalleryOverview({ content, albums }: { content: GalleryContent; albums: GalleryAlbumWithImages[] }) {
  return <article className="about-page gallery-page gallery-overview">
    <header className="about-heading">
      <p className="eyebrow">{content.eyebrow}</p>
      <h1>{content.title}</h1>
      <p className="about-lead">{content.intro}</p>
    </header>
    {albums.map(album => <section className="gallery-event" key={album.slug} aria-labelledby={'album-' + album.slug}>
      <div className="gallery-event-heading">
        <div><h2 id={'album-' + album.slug}>{album.name}</h2><p>{album.description}</p><p className="gallery-count">{album.images.length} {content.photoLabel}</p></div>
        <Link className="primary-button gallery-view-all" href={'/gallery/' + album.slug}>{content.viewAllLabel} <span aria-hidden="true">›</span></Link>
      </div>
      {album.draft && <span className="about-draft-label">{content.draftLabel}</span>}
      <GalleryPhotos items={album.images} preview expandLabel={content.expandLabel} emptyLabel={content.emptyLabel}/>
    </section>)}
    {albums.some(album => album.draft) && <aside className="about-review-note about-review-draft">{content.draftNote}</aside>}
  </article>;
}
