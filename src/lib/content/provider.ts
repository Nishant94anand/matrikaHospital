import site from '@/content/site.json';
import home from '@/content/homepage.json';
import initialMedia from '../../../public/content/homepage-media.json';
import config from '@/content/config.json';
import type { SiteContent, HomeContent, HomeMedia } from './types';

// Local build-time adapter. Keep UI independent from the storage location.
export const getSiteContent = (): SiteContent => site;
export const getHomeContent = (): HomeContent => home;
export const getInitialHomeMedia = (): HomeMedia => initialMedia;
export const getMediaConfig = () => config;
export const getAllLinks = () => [...site.navigation.flatMap(group => [group, ...group.children]), ...site.policies];
