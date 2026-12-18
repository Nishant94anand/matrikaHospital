import { notFound } from 'next/navigation';
import type { ReactNode } from 'react';
import { getSiteContent, getDoctorsContent, getServicesContent, getGalleryContent } from '@/lib/content/provider';
import SectionLayout from '@/components/layout/SectionLayout';
export const dynamicParams = false;
export default async function Layout({ children, params }: { children: ReactNode; params: Promise<{ section: string }> }) {
  const { section } = await params;
  const site = getSiteContent();
  const href = '/' + section;
  const group = site.navigation.find(item => item.href === href);
  if (!group && !site.policies.some(item => item.href === href)) notFound();
  return <SectionLayout group={group} overviewLabel={section === 'doctors' ? getDoctorsContent().overviewLabel : section === 'services' ? getServicesContent().overviewLabel : section === 'gallery' ? getGalleryContent().overviewLabel : undefined}>{children}</SectionLayout>;
}
