/**
 * Client Testimonial Types for Strapi Integration
 */

import { StrapiMedia } from './product';

// Strapi v5 client testimonial structure
export interface StrapiClientTestimonial {
  id: number;
  documentId: string;
  clientName: string;
  quote: string;
  industry: string;
  avatarFallback: string;
  clientLogo?: StrapiMedia;
  displayOrder?: number;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Strapi API response structure for collection
export interface StrapiClientTestimonialsResponse {
  data: StrapiClientTestimonial[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiClientTestimonialResponse {
  data: StrapiClientTestimonial;
  meta: {};
}

// Simplified client testimonial type for frontend use
export interface ClientTestimonial {
  id: number;
  clientName: string;
  quote: string;
  industry: string;
  avatarFallback: string;
  clientLogo?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  displayOrder: number;
  featured: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Transform Strapi client testimonial to simplified client testimonial
export function transformStrapiClientTestimonial(strapiTestimonial: StrapiClientTestimonial): ClientTestimonial {
  try {
    const logoData = strapiTestimonial.clientLogo;
    
    return {
      id: strapiTestimonial.id,
      clientName: strapiTestimonial.clientName || '',
      quote: strapiTestimonial.quote || '',
      industry: strapiTestimonial.industry || '',
      avatarFallback: strapiTestimonial.avatarFallback || 'CL',
      clientLogo: logoData ? {
        url: logoData.url || '',
        alt: logoData.alternativeText || strapiTestimonial.clientName || '',
        width: logoData.width || 0,
        height: logoData.height || 0,
      } : undefined,
      displayOrder: strapiTestimonial.displayOrder ?? 0,
      featured: strapiTestimonial.featured ?? false,
      createdAt: strapiTestimonial.createdAt || '',
      updatedAt: strapiTestimonial.updatedAt || '',
      publishedAt: strapiTestimonial.publishedAt || '',
    };
  } catch (error) {
    console.error('Error transforming Strapi client testimonial:', error, strapiTestimonial);
    // Return a safe fallback
    return {
      id: strapiTestimonial?.id || 0,
      clientName: 'Client Name',
      quote: 'Great service and quality work.',
      industry: 'Business',
      avatarFallback: 'CL',
      clientLogo: undefined,
      displayOrder: 0,
      featured: false,
      createdAt: '',
      updatedAt: '',
      publishedAt: '',
    };
  }
}
