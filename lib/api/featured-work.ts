/**
 * Featured Work API Functions for Strapi Integration
 */

import { strapiApi, strapiApiClient } from '../strapi';
import { 
  StrapiFeaturedWorksResponse, 
  StrapiFeaturedWorkResponse, 
  FeaturedWork, 
  transformStrapiFeaturedWork 
} from '../types/featured-work';

/**
 * Fetch all featured works (server-side with authentication)
 */
export async function getFeaturedWorks(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
}): Promise<{ works: FeaturedWork[]; pagination: any }> {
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
    
    const endpoint = `/api/featured-works?${searchParams.toString()}`;
    const response: StrapiFeaturedWorksResponse = await strapiApi(endpoint);
    
    // Add safety checks for response structure
    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }
    
    return {
      works: response.data.map(transformStrapiFeaturedWork),
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching featured works:', error);
    return {
      works: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch featured works for client-side (public endpoint, no authentication)
 */
export async function getFeaturedWorksClient(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
}): Promise<{ works: FeaturedWork[]; pagination: any }> {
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
    
    const endpoint = `/api/featured-works?${searchParams.toString()}`;
    const response: StrapiFeaturedWorksResponse = await strapiApiClient(endpoint);
    
    // Add safety checks for response structure
    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }
    
    return {
      works: response.data.map(transformStrapiFeaturedWork),
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching featured works (client):', error);
    return {
      works: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch a single featured work by ID (server-side with authentication)
 */
export async function getFeaturedWork(id: number): Promise<FeaturedWork | null> {
  try {
    const endpoint = `/api/featured-works/${id}?populate=*`;
    const response: StrapiFeaturedWorkResponse = await strapiApi(endpoint);
    
    if (!response || !response.data) {
      return null;
    }
    
    return transformStrapiFeaturedWork(response.data);
  } catch (error) {
    console.error('Error fetching featured work:', error);
    return null;
  }
}
