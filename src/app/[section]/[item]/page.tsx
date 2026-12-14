import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { getSiteContent } from '@/lib/content/provider';
import PreviewPage from '@/components/layout/PreviewPage';
type Props = { params: Promise<{ section: string; item: string }> };
export const dynamicParams = false;
export function generateStaticParams({ params }: { params: { section: string } }) {
  const group = getSiteContent().navigation.find(item => item.href === '/' + params.section);
  return (group?.children ?? []).map(link => ({ item: link.href.split('/').pop()! }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { section, item } = await params;
  const link = getSiteContent().navigation.flatMap(group => group.children).find(link => link.href === '/' + section + '/' + item);
  return { title: link?.label ?? 'Page not found' };
}
export default async function Page({ params }: Props) {
  const { section, item } = await params;
  const site = getSiteContent();
  const link = site.navigation.flatMap(group => group.children).find(link => link.href === '/' + section + '/' + item);
  if (!link) notFound();
  return <PreviewPage label={link.label} site={site}/>;
}
