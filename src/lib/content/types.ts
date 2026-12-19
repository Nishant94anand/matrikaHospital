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
  footer: { quickLinksTitle: string; servicesTitle: string; contactTitle: string; socialTitle: string; directionsLabel: string; copyright: string; deliveryCounterLabel: string };
};
export type HomeContent = {
  title: string; description: string;
  hero: { heading: string; intervalMs: number; empty: string; loading: string };
  location: { heading: string; intro: string; directionsLabel: string; embedTitle: string; loadMapLabel: string; reloadMapLabel: string; mapHelp: string; previewNote: string };
  testimonials: { heading: string; intro: string; empty: string; moreLabel: string; loading: string };
  mediaError: string; retryLabel: string;
};

export type AboutCard = { title: string; paragraphs: string[] };
export type AboutSection = {
  title: string; description: string; lead: string; paragraphs: string[];
  image?: MediaItem; cardsHeading?: string; cards?: AboutCard[];
  draft?: boolean; reviewNote?: string;
  emailAction?: { heading: string; description: string; recipient: string | null; subject: string; label: string; pending: string };
};
export type AboutContent = {
  eyebrow: string; defaultSection: string; draftLabel: string; sections: Record<string, AboutSection>;
};

export type Doctor = {
  slug: string; name: string; role: string; qualifications: string[];
  experience: string; summary: string; description: string; image: MediaItem;
  paragraphs: string[]; expertise: string[]; reviewNote: string;
};
export type DoctorGroup = { id: string; title: string; description: string; doctors: Doctor[] };
export type DoctorsContent = {
  title: string; description: string; eyebrow: string; intro: string; overviewLabel: string;
  profileLabel: string; backLabel: string; expandLabel: string; previousLabel: string; nextLabel: string;
  expertiseHeading: string; experienceHeading: string; qualificationsHeading: string; aboutHeading: string;
  draftLabel: string; placeholderLabel: string; introNote: string; groups: DoctorGroup[];
};

export type ContactContent = {
  title: string; description: string; intro: string;
  mapTitle: string; mapAction: string; addressLabel: string;
  methodsHeading: string; emailLabel: string; phoneLabel: string; emailPending: string; phonePending: string;
  chatHeading: string; chatIntro: string; chatLabel: string; chatPending: string; chatMessage: string;
  privacyNote: string; devNotice: string;
  production: { whatsapp: string | null };
  development: { email: string | null; whatsapp: string | null };
};

export type Service = {
  slug: string; name: string; summary: string; description: string; lead: string;
  paragraphs: string[]; areas: { title: string; text: string }[]; images: MediaItem[]; reviewNote: string;
};
export type ServicesContent = {
  title: string; eyebrow: string; description: string; intro: string; paragraph: string;
  overviewLabel: string; listHeading: string; listIntro: string; backLabel: string;
  detailsHeading: string; mediaHeading: string; expandLabel: string;
  contactHeading: string; contactText: string; contactLabel: string;
  draftLabel: string; overviewNote: string; services: Service[];
};

export type GalleryAlbum = {
  slug: string; name: string; description: string; folder: string; draft: boolean;
  // Filename metadata is sparse; an image need not have a caption entry.
  captions?: Partial<Record<string, { alt?: string; caption?: string }>>;
};
export type GalleryContent = {
  title: string; eyebrow: string; description: string; intro: string;
  overviewLabel: string; backLabel: string; viewAllLabel: string; expandLabel: string;
  photoLabel: string; emptyLabel: string; draftLabel: string; draftNote: string;
  albums: GalleryAlbum[];
};
export type GalleryAlbumWithImages = GalleryAlbum & { images: MediaItem[] };

export type PolicyPageContent = { slug: string; title: string; description: string; intro: string; sections: { heading: string; paragraphs: string[] }[] };
export type PoliciesContent = { eyebrow: string; draftLabel: string; contactLabel: string; pages: PolicyPageContent[] };

export type DeliveryCounterConfig = { startDate: string; startValue: number; timeZone: string };
