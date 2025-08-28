import { StrapiMedia } from './product';

export interface StrapiServicesHero {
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

export interface ServicesHero {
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

export function transformStrapiServicesHero(data: StrapiServicesHero): ServicesHero {
  return {
    title: data.title || 'Our Comprehensive Services',
    subtitle: data.subtitle || '',
    bannerImage: {
      url: data.bannerImage?.url || '',
      alt: data.bannerImage?.alternativeText || data.title || 'Services banner',
      width: data.bannerImage?.width || 0,
      height: data.bannerImage?.height || 0,
    },
    primaryButtonText: data.primaryButtonText || 'Get a Free Quote',
  };
}
