import { StrapiMedia } from './product';

export interface StrapiQuoteHero {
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

export interface QuoteHero {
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

export function transformStrapiQuoteHero(data: StrapiQuoteHero): QuoteHero {
  return {
    title: data.title || 'Request a Custom Quote',
    subtitle: data.subtitle || '',
    bannerImage: {
      url: data.bannerImage?.url || '',
      alt: data.bannerImage?.alternativeText || data.title || 'Quote banner',
      width: data.bannerImage?.width || 0,
      height: data.bannerImage?.height || 0,
    },
    primaryButtonText: data.primaryButtonText || 'Submit Quote Request',
  };
}
