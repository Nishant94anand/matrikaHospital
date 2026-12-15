import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getSiteContent, getAboutContent, getAboutSection } from '@/lib/content/provider';
import AboutPage from '@/components/about/AboutPage';
import PreviewPage from '@/components/layout/PreviewPage';
type Props = { params: Promise<{ section: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  const site = getSiteContent();
  if (section === 'about') {
    const page = getAboutSection();
    return { title: page?.title, description: page?.description, robots: { index: false, follow: !site.preview.enabled } };
  }
  const item = [...site.navigation, ...site.policies].find(link => link.href === '/' + section);
  return { title: item?.label ?? site.preview.pageHeading };
}
export default async function Page({ params }: Props) {
  const { section } = await params;
  const site = getSiteContent();
  if (section === 'about') {
    const page = getAboutSection();
    if (!page) notFound();
    return <AboutPage content={getAboutContent()} section={page}/>;
  }
  const group = site.navigation.find(item => item.href === '/' + section);
  const item = group ?? site.policies.find(item => item.href === '/' + section);
  if (!item) notFound();
  return <PreviewPage label={item.label} site={site} links={group?.children}/>;
}
