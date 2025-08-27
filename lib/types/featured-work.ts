/**
 * Featured Work Types for Strapi Integration
 */

import { StrapiMedia } from './product';

// Strapi v5 featured work structure
export interface StrapiFeaturedWork {
  id: number;
  documentId: string;
  title: string;
  description: string;
  tag: string;
  image: StrapiMedia;
  projectLink: string;
  displayOrder?: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Strapi API response structure for collection
export interface StrapiFeaturedWorksResponse {
  data: StrapiFeaturedWork[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiFeaturedWorkResponse {
  data: StrapiFeaturedWork;
  meta: {};
}

// Simplified featured work type for frontend use
export interface FeaturedWork {
  id: number;
  title: string;
  description: string;
  tag: string;
  image: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  projectLink: string;
  displayOrder: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Transform Strapi featured work to simplified featured work
export function transformStrapiFeaturedWork(strapiWork: StrapiFeaturedWork): FeaturedWork {
  try {
    const imageData = strapiWork.image;

    return {
      id: strapiWork.id,
      title: strapiWork.title || '',
      description: strapiWork.description || '',
      tag: strapiWork.tag || '',
      image: {
        url: imageData?.url || '',
        alt: imageData?.alternativeText || strapiWork.title || '',
        width: imageData?.width || 0,
        height: imageData?.height || 0,
      },
      projectLink: strapiWork.projectLink || '#',
      displayOrder: strapiWork.displayOrder ?? 0, // Use nullish coalescing
      createdAt: strapiWork.createdAt || '',
      updatedAt: strapiWork.updatedAt || '',
      publishedAt: strapiWork.publishedAt || '',
    };
  } catch (error) {
    console.error('Error transforming Strapi featured work:', error, strapiWork);
    // Return a safe fallback
    return {
      id: strapiWork?.id || 0,
      title: 'Featured Project',
      description: 'Project description unavailable',
      tag: 'Project',
      image: {
        url: '/placeholder.svg',
        alt: 'Project image',
        width: 400,
        height: 300,
      },
      projectLink: '#',
      displayOrder: 0,
      createdAt: '',
      updatedAt: '',
      publishedAt: '',
    };
  }
}
