import site from '@/content/site.json';
import home from '@/content/homepage.json';
import about from '@/content/about.json';
import doctors from '@/content/doctors.json';
import contact from '@/content/contact.json';
import services from '@/content/services.json';
import gallery from '@/content/gallery.json';
import policies from '@/content/policies.json';
import deliveryCounter from '@/content/delivery-counter.json';
import initialMedia from '../../../public/content/homepage-media.json';
import config from '@/content/config.json';
import type { SiteContent, HomeContent, HomeMedia, AboutContent, DoctorsContent, ContactContent, ServicesContent, GalleryContent, PoliciesContent, DeliveryCounterConfig } from './types';

// Local build-time adapter. Keep UI independent from the storage location.
export const getDoctorsContent = (): DoctorsContent => doctors;
export const getDoctor = (slug: string) => getDoctorsContent().groups.flatMap(group => group.doctors).find(doctor => doctor.slug === slug);

export const getServicesContent = (): ServicesContent => services;
export const getService = (slug: string) => getServicesContent().services.find(service => service.slug === slug);

export const getGalleryContent = (): GalleryContent => gallery;
export const getGalleryAlbum = (slug: string) => getGalleryContent().albums.find(album => album.slug === slug);

// One source for each directory, global menu, sidebar and route inventory.
export const getSiteContent = (): SiteContent => ({
  ...site,
  navigation: site.navigation.map(group => group.href === '/doctors' ? {
    ...group,
    children: getDoctorsContent().groups.flatMap(department => department.doctors.map(doctor => ({ label: doctor.name, href: '/doctors/' + doctor.slug })))
  } : group.href === '/services' ? {
    ...group,
    children: getServicesContent().services.map(service => ({ label: service.name, href: '/services/' + service.slug }))
  } : group.href === '/gallery' ? {
    ...group,
    children: getGalleryContent().albums.map(album => ({ label: album.name, href: '/gallery/' + album.slug }))
  } : group)
});
export const getHomeContent = (): HomeContent => home;
export const getInitialHomeMedia = (): HomeMedia => initialMedia;
export const getMediaConfig = () => config;
export const getAllLinks = () => { const content = getSiteContent(); return [...content.navigation.flatMap(group => [group, ...group.children]), ...content.policies]; };

// Keep local JSON behind the same content-provider boundary as the homepage.
export const getAboutContent = (): AboutContent => about;
export const getAboutSection = (slug?: string) => {
  const content = getAboutContent();
  const key = slug ?? content.defaultSection;
  return Object.hasOwn(content.sections, key) ? content.sections[key] : undefined;
};

export const getContactContent = (): ContactContent => contact;

export const getPoliciesContent = (): PoliciesContent => policies;
export const getPolicyPage = (slug: string) => getPoliciesContent().pages.find(item => item.slug === slug);

export const getDeliveryCounterConfig = (): DeliveryCounterConfig => deliveryCounter;
