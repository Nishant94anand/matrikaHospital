import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getSiteContent, getAboutSection, getDoctorsContent, getDoctor, getServicesContent, getService, getGalleryContent, getGalleryAlbum } from '@/lib/content/provider';
import AboutLegacyRedirect from '@/components/about/AboutLegacyRedirect';
import { aboutAnchorHref } from '@/lib/content/navigation';
import DoctorProfile from '@/components/doctors/DoctorProfile';
import ServiceDetail from '@/components/services/ServiceDetail';
import GalleryAlbumPage from '@/components/gallery/GalleryAlbumPage';
import { readAlbumImages } from '@/lib/content/gallery-files.mjs';
import PreviewPage from '@/components/layout/PreviewPage';
type Props = { params: Promise<{ section: string; item: string }> };
export const dynamicParams = false;
// Generate complete route pairs bottom-up. Childless sections must not
// participate in nested route generation when output is a static export.
export function generateStaticParams() {
  return getSiteContent().navigation.flatMap(group =>
    group.children.map(link => {
      const [, section, item] = link.href.split('/');
      return { section, item };
    })
  );
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, item } = await params;
  if (section === 'about') {
    const page = getAboutSection(item);
    return { title: page?.title, description: page?.description, robots: { index: false, follow: false } };
  }
  if (section === 'doctors') {
    const doctor = getDoctor(item);
    if (!doctor) notFound();
    return { title: doctor.name, description: doctor.description };
  }
  if (section === 'services') {
    const service = getService(item);
    if (!service) notFound();
    return { title: service.name, description: service.description };
  }
  if (section === 'gallery') {
    const album = getGalleryAlbum(item);
    if (!album) notFound();
    return { title: album.name, description: album.description };
  }
  const link = getSiteContent().navigation.flatMap(group => group.children).find(link => link.href === '/' + section + '/' + item);
  return { title: link?.label ?? 'Page not found' };
}
export default async function Page({ params }: Props) {
  const { section, item } = await params;
  const site = getSiteContent();
  const link = site.navigation.flatMap(group => group.children).find(link => link.href === '/' + section + '/' + item);
  if (!link) notFound();
  if (section === 'about') {
    const page = getAboutSection(item);
    if (!page) notFound();
    return <AboutLegacyRedirect href={aboutAnchorHref(link.href)} title={page.title}/>;
  }
  if (section === 'doctors') {
    const doctor = getDoctor(item);
    if (!doctor) notFound();
    return <DoctorProfile doctor={doctor} copy={getDoctorsContent()}/>;
  }
  if (section === 'services') {
    const service = getService(item);
    if (!service) notFound();
    return <ServiceDetail service={service} copy={getServicesContent()}/>;
  }
  if (section === 'gallery') {
    const album = getGalleryAlbum(item);
    if (!album) notFound();
    return <GalleryAlbumPage album={{ ...album, images: readAlbumImages(album) }} copy={getGalleryContent()}/>;
  }
  return <PreviewPage label={link.label} site={site}/>;
}
