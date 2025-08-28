import { StrapiMedia } from './product';

export interface StrapiProductsHero {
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

export interface ProductsHero {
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

export function transformStrapiProductsHero(data: StrapiProductsHero): ProductsHero {
  return {
    title: data.title || 'Our Product Catalog',
    subtitle: data.subtitle || 'Explore our comprehensive range of custom products and services designed to elevate your brand and meet your business needs.',
    bannerImage: {
      url: data.bannerImage?.url || '',
      alt: data.bannerImage?.alternativeText || data.title || 'Products banner',
      width: data.bannerImage?.width || 0,
      height: data.bannerImage?.height || 0,
    },
    primaryButtonText: data.primaryButtonText || 'Browse Products',
  };
}
