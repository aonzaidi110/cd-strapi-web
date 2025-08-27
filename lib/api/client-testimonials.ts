/**
 * Client Testimonials API Functions for Strapi Integration
 */

import { strapiApi, strapiApiClient } from '../strapi';
import { 
  StrapiClientTestimonialsResponse, 
  StrapiClientTestimonialResponse, 
  ClientTestimonial, 
  transformStrapiClientTestimonial 
} from '../types/client-testimonial';

/**
 * Fetch all client testimonials (server-side with authentication)
 */
export async function getClientTestimonials(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
  featured?: boolean;
}): Promise<{ testimonials: ClientTestimonial[]; pagination: any }> {
  try {
    const searchParams = new URLSearchParams();
    
    // Add pagination
    if (params?.page) searchParams.append('pagination[page]', params.page.toString());
    if (params?.pageSize) searchParams.append('pagination[pageSize]', params.pageSize.toString());
    
    // Add sorting - default to createdAt descending (safe fallback)
    const sortParam = params?.sort || 'createdAt:desc';
    searchParams.append('sort', sortParam);
    
    // Add featured filter if specified
    if (params?.featured !== undefined) {
      searchParams.append('filters[featured][$eq]', params.featured.toString());
    }
    
    // Populate clientLogo relation
    searchParams.append('populate', '*');
    
    const endpoint = `/api/client-testimonials?${searchParams.toString()}`;
    const response: StrapiClientTestimonialsResponse = await strapiApi(endpoint);
    
    // Add safety checks for response structure
    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }
    
    return {
      testimonials: response.data.map(transformStrapiClientTestimonial),
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching client testimonials:', error);
    return {
      testimonials: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch client testimonials for client-side (public endpoint, no authentication)
 */
export async function getClientTestimonialsClient(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
  featured?: boolean;
}): Promise<{ testimonials: ClientTestimonial[]; pagination: any }> {
  try {
    const searchParams = new URLSearchParams();
    
    // Add pagination
    if (params?.page) searchParams.append('pagination[page]', params.page.toString());
    if (params?.pageSize) searchParams.append('pagination[pageSize]', params.pageSize.toString());
    
    // Add sorting - default to createdAt descending (safe fallback)
    const sortParam = params?.sort || 'createdAt:desc';
    searchParams.append('sort', sortParam);
    
    // Add featured filter if specified
    if (params?.featured !== undefined) {
      searchParams.append('filters[featured][$eq]', params.featured.toString());
    }
    
    // Populate clientLogo relation
    searchParams.append('populate', '*');
    
    const endpoint = `/api/client-testimonials?${searchParams.toString()}`;
    const response: StrapiClientTestimonialsResponse = await strapiApiClient(endpoint);
    
    // Add safety checks for response structure
    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }
    
    return {
      testimonials: response.data.map(transformStrapiClientTestimonial),
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching client testimonials (client):', error);
    return {
      testimonials: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch a single client testimonial by ID (server-side with authentication)
 */
export async function getClientTestimonial(id: number): Promise<ClientTestimonial | null> {
  try {
    const endpoint = `/api/client-testimonials/${id}?populate=*`;
    const response: StrapiClientTestimonialResponse = await strapiApi(endpoint);
    
    if (!response || !response.data) {
      return null;
    }
    
    return transformStrapiClientTestimonial(response.data);
  } catch (error) {
    console.error('Error fetching client testimonial:', error);
    return null;
  }
}
