/**
 * Product Highlight Types for Strapi Integration
 */

import { StrapiMedia } from './product';

// Strapi v5 product highlight structure
export interface StrapiProductHighlight {
  id: number;
  documentId: string;
  name: string;
  image: StrapiMedia;
  materials: string[];
  crafts: string[];
  accessories: string[];
  productLink: string;
  displayOrder?: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Strapi API response structure for collection
export interface StrapiProductHighlightsResponse {
  data: StrapiProductHighlight[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiProductHighlightResponse {
  data: StrapiProductHighlight;
  meta: {};
}

// Simplified product highlight type for frontend use
export interface ProductHighlight {
  id: number;
  name: string;
  image: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  materials: string[];
  crafts: string[];
  accessories: string[];
  productLink: string;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Transform Strapi product highlight to simplified product highlight
export function transformStrapiProductHighlight(strapiHighlight: StrapiProductHighlight): ProductHighlight {
  try {
    const imageData = strapiHighlight.image;
    
    return {
      id: strapiHighlight.id,
      name: strapiHighlight.name || '',
      image: {
        url: imageData?.url || '',
        alt: imageData?.alternativeText || strapiHighlight.name || '',
        width: imageData?.width || 0,
        height: imageData?.height || 0,
      },
      materials: Array.isArray(strapiHighlight.materials) ? strapiHighlight.materials : [],
      crafts: Array.isArray(strapiHighlight.crafts) ? strapiHighlight.crafts : [],
      accessories: Array.isArray(strapiHighlight.accessories) ? strapiHighlight.accessories : [],
      productLink: strapiHighlight.productLink || '#',
      displayOrder: strapiHighlight.displayOrder ?? 0,
      createdAt: strapiHighlight.createdAt || '',
      updatedAt: strapiHighlight.updatedAt || '',
      publishedAt: strapiHighlight.publishedAt || '',
    };
  } catch (error) {
    console.error('Error transforming Strapi product highlight:', error, strapiHighlight);
    // Return a safe fallback
    return {
      id: strapiHighlight?.id || 0,
      name: 'Product Highlight',
      image: {
        url: '/placeholder.svg',
        alt: 'Product image',
        width: 400,
        height: 300,
      },
      materials: ['Premium Material'],
      crafts: ['Expert Craftsmanship'],
      accessories: ['Standard Accessories'],
      productLink: '#',
      displayOrder: 0,
      createdAt: '',
      updatedAt: '',
      publishedAt: '',
    };
  }
}
