import site from '@/content/site.json';
import home from '@/content/homepage.json';
import about from '@/content/about.json';
import initialMedia from '../../../public/content/homepage-media.json';
import config from '@/content/config.json';
import type { SiteContent, HomeContent, HomeMedia, AboutContent } from './types';

// Local build-time adapter. Keep UI independent from the storage location.
export const getSiteContent = (): SiteContent => site;
export const getHomeContent = (): HomeContent => home;
export const getInitialHomeMedia = (): HomeMedia => initialMedia;
export const getMediaConfig = () => config;
export const getAllLinks = () => [...site.navigation.flatMap(group => [group, ...group.children]), ...site.policies];

// Keep local JSON behind the same content-provider boundary as the homepage.
export const getAboutContent = (): AboutContent => about;
export const getAboutSection = (slug?: string) => {
  const content = getAboutContent();
  const key = slug ?? content.defaultSection;
  return Object.hasOwn(content.sections, key) ? content.sections[key] : undefined;
};
