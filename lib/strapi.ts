/**
 * Strapi API Configuration and Helper Functions
 */

// Base configuration
export const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';
export const STRAPI_API_TOKEN = process.env.STRAPI_API_TOKEN;

// API endpoints
export const API_ENDPOINTS = {
  products: '/api/products',
  // Add more endpoints as needed
} as const;

/**
 * Generic fetch function for Strapi API calls
 */
export async function strapiApi<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${STRAPI_URL}${endpoint}`;
  
  const defaultHeaders: HeadersInit = {
    'Content-Type': 'application/json',
  };

  // Add authorization header if token is available
  if (STRAPI_API_TOKEN) {
    defaultHeaders.Authorization = `Bearer ${STRAPI_API_TOKEN}`;
  }

  const config: RequestInit = {
    headers: {
      ...defaultHeaders,
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        `Strapi API Error: ${response.status} ${response.statusText}. ${
          errorData.error?.message || 'Unknown error'
        }`
      );
    }

    return await response.json();
  } catch (error) {
    console.error('Strapi API call failed:', error);
    throw error;
  }
}

/**
 * Client-side fetch function (without API token for security)
 */
export async function strapiApiClient<T = any>(
  endpoint: string,
  options: RequestInit = {}
): Promise<T> {
  const url = `${STRAPI_URL}${endpoint}`;
  
  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...options.headers,
    },
    ...options,
  };

  try {
    const response = await fetch(url, config);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw new Error(
        `Strapi API Error: ${response.status} ${response.statusText}. ${
          errorData.error?.message || 'Unknown error'
        }`
      );
    }

    return await response.json();
  } catch (error) {
    console.error('Strapi API call failed:', error);
    throw error;
  }
}
