import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getSiteContent, getAboutContent, getAboutSection, getDoctorsContent, getContactContent, getServicesContent, getGalleryContent, getPoliciesContent, getPolicyPage } from '@/lib/content/provider';
import AboutPage from '@/components/about/AboutPage';
import DoctorsDirectory from '@/components/doctors/DoctorsDirectory';
import ContactPage from '@/components/contact/ContactPage';
import ServicesOverview from '@/components/services/ServicesOverview';
import GalleryOverview from '@/components/gallery/GalleryOverview';
import { readAlbumImages } from '@/lib/content/gallery-files.mjs';
import PreviewPage from '@/components/layout/PreviewPage';
import PolicyPage from '@/components/layout/PolicyPage';
type Props = { params: Promise<{ section: string }> };
// Generate only single-segment pages here, not in the shared layout.
export function generateStaticParams() {
  const site = getSiteContent();
  return [...site.navigation.filter(group => group.href !== '/'), ...site.policies].map(item => ({ section: item.href.slice(1) }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  const site = getSiteContent();
  if (section === 'about') {
    const group = site.navigation.find(item => item.href === '/about');
    return { title: group?.label, description: getAboutSection()?.description };
  }
  if (section === 'doctors') {
    const content = getDoctorsContent();
    return { title: content.title, description: content.description };
  }
  if (section === 'services') {
    const content = getServicesContent();
    return { title: content.title, description: content.description };
  }
  if (section === 'gallery') {
    const content = getGalleryContent();
    return { title: content.title, description: content.description };
  }
  if (section === 'contact') {
    const content = getContactContent();
    return { title: content.title, description: content.description };
  }
  const policy = getPolicyPage(section);
  if (policy && site.policies.some(link => link.href === '/' + section)) return { title: policy.title, description: policy.description, robots: { index: false, follow: false } };
  const item = [...site.navigation, ...site.policies].find(link => link.href === '/' + section);
  return { title: item?.label ?? site.preview.pageHeading };
}
export default async function Page({ params }: Props) {
  const { section } = await params;
  const site = getSiteContent();
  if (section === 'about') {
    const group = site.navigation.find(item => item.href === '/about');
    if (!group) notFound();
    const content = getAboutContent();
    return <div className="about-overview">
      <header className="about-heading"><h1>{group.label}</h1></header>
      {group.children.map((link, index) => {
        const slug = link.href.split('/').pop()!;
        const section = getAboutSection(slug);
        if (!section) notFound();
        return <AboutPage key={slug} content={content} section={section} slug={slug} eager={index === 0}/>;
      })}
    </div>;
  }
  if (section === 'doctors') return <DoctorsDirectory content={getDoctorsContent()}/>;
  if (section === 'services') return <ServicesOverview content={getServicesContent()}/>;
  if (section === 'gallery') {
    const content = getGalleryContent();
    const albums = content.albums.map(album => ({ ...album, images: readAlbumImages(album) }));
    return <GalleryOverview content={content} albums={albums}/>;
  }
  if (section === 'contact') return <ContactPage site={site} content={getContactContent()}/>;
  const policy = getPolicyPage(section);
  if (policy && site.policies.some(link => link.href === '/' + section)) return <PolicyPage content={getPoliciesContent()} policy={policy}/>;
  const group = site.navigation.find(item => item.href === '/' + section);
  const item = group ?? site.policies.find(item => item.href === '/' + section);
  if (!item) notFound();
  return <PreviewPage label={item.label} site={site} links={group?.children}/>;
}
