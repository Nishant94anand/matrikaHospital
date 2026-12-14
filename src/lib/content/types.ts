export type NavLink = { label: string; href: string };
export type NavGroup = NavLink & { children: NavLink[] };
export type MediaItem = { id: string; src: string; alt: string; caption: string; width: number; height: number };
export type HomeMedia = { hero: MediaItem[]; testimonials: MediaItem[] };
export type SiteContent = {
  name: string; institution: string; logo: { src: string; alt: string };
  tagline: string[]; location: string; address: string;
  phone: string | null; email: string | null; description: string;
  directionsUrl: string; mapEmbedUrl: string | null; reviewsUrl: string | null;
  navigation: NavGroup[]; social: { label: string; url: string | null }[]; policies: NavLink[];
  preview: { enabled: boolean; notice: string; contactPending: string; socialPending: string; pageHeading: string; pageMessage: string; homeLink: string };
  footer: { quickLinksTitle: string; servicesTitle: string; contactTitle: string; socialTitle: string; directionsLabel: string; copyright: string };
};
export type HomeContent = {
  title: string; description: string;
  hero: { heading: string; intervalMs: number; empty: string; loading: string };
  location: { heading: string; intro: string; directionsLabel: string; embedTitle: string; previewNote: string };
  testimonials: { heading: string; intro: string; empty: string; moreLabel: string; loading: string };
  mediaError: string; retryLabel: string;
};
