/**
 * Product API Functions for Strapi Integration
 */

import { strapiApi, strapiApiClient, API_ENDPOINTS } from '../strapi';
import { 
  StrapiProductsResponse, 
  StrapiProductResponse, 
  Product, 
  transformStrapiProduct 
} from '../types/product';

/**
 * Fetch all products (server-side with authentication)
 */
export async function getProducts(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
  filters?: Record<string, any>;
}): Promise<{ products: Product[]; pagination: any }> {
  const searchParams = new URLSearchParams();
  
  // Add pagination
  if (params?.page) searchParams.append('pagination[page]', params.page.toString());
  if (params?.pageSize) searchParams.append('pagination[pageSize]', params.pageSize.toString());
  
  // Add sorting
  if (params?.sort) searchParams.append('sort', params.sort);
  
  // Add filters
  if (params?.filters) {
    Object.entries(params.filters).forEach(([key, value]) => {
      searchParams.append(`filters[${key}][$eq]`, value.toString());
    });
  }
  
  // Populate all relations (simpler approach for Strapi v5)
  searchParams.append('populate', '*');
  
  const endpoint = `${API_ENDPOINTS.products}?${searchParams.toString()}`;
  const response: StrapiProductsResponse = await strapiApi(endpoint);

  // Add safety checks for response structure
  if (!response || !response.data) {
    throw new Error('Invalid response structure from Strapi');
  }

  return {
    products: response.data.map(transformStrapiProduct),
    pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
  };
}

/**
 * Fetch products for client-side (public endpoint, no authentication)
 */
export async function getProductsClient(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
  filters?: Record<string, any>;
}): Promise<{ products: Product[]; pagination: any }> {
  const searchParams = new URLSearchParams();
  
  // Add pagination
  if (params?.page) searchParams.append('pagination[page]', params.page.toString());
  if (params?.pageSize) searchParams.append('pagination[pageSize]', params.pageSize.toString());
  
  // Add sorting
  if (params?.sort) searchParams.append('sort', params.sort);
  
  // Add filters
  if (params?.filters) {
    Object.entries(params.filters).forEach(([key, value]) => {
      searchParams.append(`filters[${key}][$eq]`, value.toString());
    });
  }
  
  // Populate all relations (simpler approach for Strapi v5)
  searchParams.append('populate', '*');
  
  const endpoint = `${API_ENDPOINTS.products}?${searchParams.toString()}`;
  const response: StrapiProductsResponse = await strapiApiClient(endpoint);

  // Add safety checks for response structure
  if (!response || !response.data) {
    throw new Error('Invalid response structure from Strapi');
  }

  return {
    products: response.data.map(transformStrapiProduct),
    pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
  };
}

/**
 * Fetch a single product by ID (server-side with authentication)
 */
export async function getProduct(id: number): Promise<Product> {
  const endpoint = `${API_ENDPOINTS.products}/${id}?populate=*`;
  const response: StrapiProductResponse = await strapiApi(endpoint);

  return transformStrapiProduct(response.data);
}

/**
 * Fetch a single product by slug (server-side with authentication)
 */
export async function getProductBySlug(slug: string): Promise<Product | null> {
  const endpoint = `${API_ENDPOINTS.products}?filters[slug][$eq]=${slug}&populate=*`;
  const response: StrapiProductsResponse = await strapiApi(endpoint);

  if (response.data.length === 0) {
    return null;
  }

  return transformStrapiProduct(response.data[0]);
}

/**
 * Fetch a single product by slug for client-side (public endpoint)
 */
export async function getProductBySlugClient(slug: string): Promise<Product | null> {
  const endpoint = `${API_ENDPOINTS.products}?filters[slug][$eq]=${slug}&populate=*`;
  const response: StrapiProductsResponse = await strapiApiClient(endpoint);

  if (response.data.length === 0) {
    return null;
  }

  return transformStrapiProduct(response.data[0]);
}
