/**
 * Landing Hero Types for Strapi Integration
 */

import { StrapiMedia } from './product';

// Strapi v5 landing hero structure
export interface StrapiLandingHero {
  id: number;
  documentId: string;
  title: string;
  subtitle: string;
  coverImage: StrapiMedia;
  heroImages?: StrapiMedia[];
  primaryButtonText?: string;
  secondaryButtonText?: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Strapi API response structure for single type
export interface StrapiLandingHeroResponse {
  data: StrapiLandingHero;
  meta: {};
}

// Simplified landing hero type for frontend use
export interface LandingHero {
  id: number;
  title: string;
  subtitle: string;
  coverImage: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  heroImages?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  primaryButtonText: string;
  secondaryButtonText: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Transform Strapi landing hero to simplified landing hero
export function transformStrapiLandingHero(strapiHero: StrapiLandingHero): LandingHero {
  try {
    const coverImageData = strapiHero.coverImage;
    const heroImagesData = strapiHero.heroImages;
    
    return {
      id: strapiHero.id,
      title: strapiHero.title || '',
      subtitle: strapiHero.subtitle || '',
      coverImage: {
        url: coverImageData?.url || '',
        alt: coverImageData?.alternativeText || strapiHero.title || '',
        width: coverImageData?.width || 0,
        height: coverImageData?.height || 0,
      },
      heroImages: heroImagesData?.map(image => ({
        url: image.url || '',
        alt: image.alternativeText || strapiHero.title || '',
        width: image.width || 0,
        height: image.height || 0,
      })) || undefined,
      primaryButtonText: strapiHero.primaryButtonText || 'Request a Quote',
      secondaryButtonText: strapiHero.secondaryButtonText || 'Explore Services',
      createdAt: strapiHero.createdAt || '',
      updatedAt: strapiHero.updatedAt || '',
      publishedAt: strapiHero.publishedAt || '',
    };
  } catch (error) {
    console.error('Error transforming Strapi landing hero:', error, strapiHero);
    // Return a safe fallback
    return {
      id: strapiHero?.id || 0,
      title: 'Precision. Durability. Identity.',
      subtitle: 'From stainless steel tags to fleet wraps and retail signage — we print it all.',
      coverImage: {
        url: '/images/hero-phenolic-tags.png',
        alt: 'Default hero image',
        width: 800,
        height: 600,
      },
      heroImages: undefined,
      primaryButtonText: 'Request a Quote',
      secondaryButtonText: 'Explore Services',
      createdAt: '',
      updatedAt: '',
      publishedAt: '',
    };
  }
}
