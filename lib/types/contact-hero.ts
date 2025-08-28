import { StrapiMedia } from './product';

export interface StrapiContactHero {
  id: number;
  documentId: string;
  title: string;
  subtitle: string;
  bannerImage: StrapiMedia;
  primaryButtonText?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface ContactHero {
  title: string;
  subtitle: string;
  bannerImage: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  primaryButtonText: string;
}

export function transformStrapiContactHero(data: StrapiContactHero): ContactHero {
  return {
    title: data.title || 'Get in Touch',
    subtitle: data.subtitle || '',
    bannerImage: {
      url: data.bannerImage?.url || '',
      alt: data.bannerImage?.alternativeText || data.title || 'Contact banner',
      width: data.bannerImage?.width || 0,
      height: data.bannerImage?.height || 0,
    },
    primaryButtonText: data.primaryButtonText || 'Send Message',
  };
}
