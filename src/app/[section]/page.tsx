import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getSiteContent } from '@/lib/content/provider';
import PreviewPage from '@/components/layout/PreviewPage';
type Props = { params: Promise<{ section: string }> };
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section } = await params;
  const site = getSiteContent();
  const item = [...site.navigation, ...site.policies].find(link => link.href === '/' + section);
  return { title: item?.label ?? site.preview.pageHeading };
}
export default async function Page({ params }: Props) {
  const { section } = await params;
  const site = getSiteContent();
  const group = site.navigation.find(item => item.href === '/' + section);
  const item = group ?? site.policies.find(item => item.href === '/' + section);
  if (!item) notFound();
  return <PreviewPage label={item.label} site={site} links={group?.children}/>;
}
