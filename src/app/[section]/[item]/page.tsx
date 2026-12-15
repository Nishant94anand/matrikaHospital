import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getSiteContent, getAboutContent, getAboutSection, getDoctorsContent, getDoctor, getServicesContent, getService } from '@/lib/content/provider';
import AboutPage from '@/components/about/AboutPage';
import DoctorProfile from '@/components/doctors/DoctorProfile';
import ServiceDetail from '@/components/services/ServiceDetail';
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
    return { title: page?.title, description: page?.description };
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
    return <AboutPage content={getAboutContent()} section={page}/>;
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
  return <PreviewPage label={link.label} site={site}/>;
}
