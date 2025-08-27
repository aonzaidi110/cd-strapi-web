/**
 * Product Highlights API Functions for Strapi Integration
 */

import { strapiApi, strapiApiClient } from '../strapi';
import { 
  StrapiProductHighlightsResponse, 
  StrapiProductHighlightResponse, 
  ProductHighlight, 
  transformStrapiProductHighlight 
} from '../types/product-highlight';

/**
 * Fetch all product highlights (server-side with authentication)
 */
export async function getProductHighlights(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
}): Promise<{ highlights: ProductHighlight[]; pagination: any }> {
  try {
    const searchParams = new URLSearchParams();
    
    // Add pagination
    if (params?.page) searchParams.append('pagination[page]', params.page.toString());
    if (params?.pageSize) searchParams.append('pagination[pageSize]', params.pageSize.toString());
    
    // Add sorting - default to createdAt descending (safe fallback)
    const sortParam = params?.sort || 'createdAt:desc';
    searchParams.append('sort', sortParam);
    
    // Populate image relation
    searchParams.append('populate', '*');
    
    const endpoint = `/api/product-highlights?${searchParams.toString()}`;
    const response: StrapiProductHighlightsResponse = await strapiApi(endpoint);
    
    // Add safety checks for response structure
    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }
    
    return {
      highlights: response.data.map(transformStrapiProductHighlight),
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching product highlights:', error);
    return {
      highlights: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch product highlights for client-side (public endpoint, no authentication)
 */
export async function getProductHighlightsClient(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
}): Promise<{ highlights: ProductHighlight[]; pagination: any }> {
  try {
    const searchParams = new URLSearchParams();
    
    // Add pagination
    if (params?.page) searchParams.append('pagination[page]', params.page.toString());
    if (params?.pageSize) searchParams.append('pagination[pageSize]', params.pageSize.toString());
    
    // Add sorting - default to createdAt descending (safe fallback)
    const sortParam = params?.sort || 'createdAt:desc';
    searchParams.append('sort', sortParam);
    
    // Populate image relation
    searchParams.append('populate', '*');
    
    const endpoint = `/api/product-highlights?${searchParams.toString()}`;
    const response: StrapiProductHighlightsResponse = await strapiApiClient(endpoint);
    
    // Add safety checks for response structure
    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }
    
    return {
      highlights: response.data.map(transformStrapiProductHighlight),
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching product highlights (client):', error);
    return {
      highlights: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch a single product highlight by ID (server-side with authentication)
 */
export async function getProductHighlight(id: number): Promise<ProductHighlight | null> {
  try {
    const endpoint = `/api/product-highlights/${id}?populate=*`;
    const response: StrapiProductHighlightResponse = await strapiApi(endpoint);
    
    if (!response || !response.data) {
      return null;
    }
    
    return transformStrapiProductHighlight(response.data);
  } catch (error) {
    console.error('Error fetching product highlight:', error);
    return null;
  }
}
