import type { Metadata } from 'next';
import HomeMedia from '@/components/home/HomeMedia';
import { getHomeContent, getInitialHomeMedia, getMediaConfig, getSiteContent } from '@/lib/content/provider';
const copy = getHomeContent();
export const metadata: Metadata = { title: copy.title, description: copy.description };
export default function HomePage() {
  const config = getMediaConfig();
  return <><h1 className="sr-only">{copy.title}</h1><HomeMedia initialMedia={getInitialHomeMedia()} source={config.homepageMediaUrl} refreshIntervalMs={config.refreshIntervalMs} site={getSiteContent()} copy={copy}/></>;
}
