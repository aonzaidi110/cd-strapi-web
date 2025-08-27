/**
 * Gallery API Functions for Strapi Integration
 * Provides all necessary CRUD operations and specialized queries
 */

import { strapiApi, strapiApiClient, STRAPI_URL } from '@/lib/strapi';
import type {
  Gallery,
  GalleryCategory,
  StrapiCollectionResponse,
  StrapiSingleResponse,
} from '@/lib/types/gallery';

// Helper function to get media URL
export function getStrapiMediaURL(url: string): string {
  if (!url) return '';
  
  // Return full URL if it's already absolute
  if (url.startsWith('http')) {
    return url;
  }
  
  // Return API URL with the relative path
  return `${STRAPI_URL}${url}`;
}

// Fallback data in case Strapi is not available
const fallbackGalleryData: Gallery[] = [
  {
    id: 1,
    attributes: {
      title: "Industrial Phenolic Tags",
      slug: "industrial-phenolic-tags",
      description: "Durable and heat-resistant phenolic tags for industrial equipment identification.",
      imageQuery: "Close-up of various industrial phenolic tags, different colors and sizes, clear engraving",
      date: "2024-05-15",
      featured: false,
      createdAt: "2024-05-15T10:00:00.000Z",
      updatedAt: "2024-05-15T10:00:00.000Z",
      publishedAt: "2024-05-15T10:00:00.000Z",
      image: {
        data: {
          id: 1,
          attributes: {
            name: "phenolic-tags.jpg",
            alternativeText: "Industrial Phenolic Tags",
            caption: null,
            width: 800,
            height: 600,
            formats: {},
            hash: "phenolic_tags",
            ext: ".jpg",
            mime: "image/jpeg",
            size: 150,
            url: "/placeholder.svg?width=800&height=600&query=industrial+phenolic+tags",
            createdAt: "2024-05-15T10:00:00.000Z",
            updatedAt: "2024-05-15T10:00:00.000Z",
          }
        }
      },
      category: {
        data: {
          id: 1,
          attributes: {
            name: "Engraving",
            slug: "engraving",
            createdAt: "2024-05-15T10:00:00.000Z",
            updatedAt: "2024-05-15T10:00:00.000Z",
            publishedAt: "2024-05-15T10:00:00.000Z",
          }
        }
      }
    }
  },
  {
    id: 2,
    attributes: {
      title: "Full Vehicle Wrap - Logistics Co.",
      slug: "full-vehicle-wrap-logistics",
      description: "Complete fleet branding solution for a leading logistics provider.",
      imageQuery: "Delivery van with a vibrant full vehicle wrap for a logistics company, side view",
      date: "2024-04-20",
      featured: true,
      createdAt: "2024-04-20T10:00:00.000Z",
      updatedAt: "2024-04-20T10:00:00.000Z",
      publishedAt: "2024-04-20T10:00:00.000Z",
      image: {
        data: {
          id: 2,
          attributes: {
            name: "vehicle-wrap.jpg",
            alternativeText: "Vehicle Wrap Logistics",
            caption: null,
            width: 800,
            height: 600,
            formats: {},
            hash: "vehicle_wrap",
            ext: ".jpg",
            mime: "image/jpeg",
            size: 200,
            url: "/placeholder.svg?width=800&height=600&query=delivery+van+vehicle+wrap+logistics",
            createdAt: "2024-04-20T10:00:00.000Z",
            updatedAt: "2024-04-20T10:00:00.000Z",
          }
        }
      },
      category: {
        data: {
          id: 4,
          attributes: {
            name: "Vehicle Branding",
            slug: "vehicle-branding",
            createdAt: "2024-04-20T10:00:00.000Z",
            updatedAt: "2024-04-20T10:00:00.000Z",
            publishedAt: "2024-04-20T10:00:00.000Z",
          }
        }
      }
    }
  },
  {
    id: 3,
    attributes: {
      title: "Acrylic Office Signage",
      slug: "acrylic-office-signage",
      description: "Custom 3D acrylic signage for corporate office reception.",
      imageQuery: "Modern office reception area with 3D acrylic logo and lettering, backlit",
      date: "2024-03-10",
      featured: false,
      createdAt: "2024-03-10T10:00:00.000Z",
      updatedAt: "2024-03-10T10:00:00.000Z",
      publishedAt: "2024-03-10T10:00:00.000Z",
      image: {
        data: {
          id: 3,
          attributes: {
            name: "acrylic-signage.jpg",
            alternativeText: "Acrylic Office Signage",
            caption: null,
            width: 800,
            height: 600,
            formats: {},
            hash: "acrylic_signage",
            ext: ".jpg",
            mime: "image/jpeg",
            size: 175,
            url: "/placeholder.svg?width=800&height=600&query=modern+office+acrylic+logo+signage",
            createdAt: "2024-03-10T10:00:00.000Z",
            updatedAt: "2024-03-10T10:00:00.000Z",
          }
        }
      },
      category: {
        data: {
          id: 3,
          attributes: {
            name: "Signage",
            slug: "signage",
            createdAt: "2024-03-10T10:00:00.000Z",
            updatedAt: "2024-03-10T10:00:00.000Z",
            publishedAt: "2024-03-10T10:00:00.000Z",
          }
        }
      }
    }
  }
];

const fallbackCategoryData: GalleryCategory[] = [
  {
    id: 2,
    attributes: {
      name: "Engraving",
      slug: "engraving", 
      createdAt: "2024-05-15T10:00:00.000Z",
      updatedAt: "2024-05-15T10:00:00.000Z",
      publishedAt: "2024-05-15T10:00:00.000Z",
    }
  },
  {
    id: 3,
    attributes: {
      name: "Signage",
      slug: "signage",
      createdAt: "2024-05-15T10:00:00.000Z",
      updatedAt: "2024-05-15T10:00:00.000Z",
      publishedAt: "2024-05-15T10:00:00.000Z",
    }
  },
  {
    id: 4,
    attributes: {
      name: "Vehicle Branding",
      slug: "vehicle-branding",
      createdAt: "2024-05-15T10:00:00.000Z",
      updatedAt: "2024-05-15T10:00:00.000Z",
      publishedAt: "2024-05-15T10:00:00.000Z",
    }
  },
];

/**
 * Enhanced API client that handles both authenticated and public requests
 * Returns null on error instead of throwing, allowing graceful fallback
 */
async function robustStrapiCall<T>(endpoint: string, useAuth: boolean = false): Promise<T | null> {
  const url = `${STRAPI_URL}${endpoint}`;
  
  const headers: HeadersInit = {
    'Content-Type': 'application/json',
  };

  // Only add auth token if explicitly requested and token exists
  if (useAuth && process.env.STRAPI_API_TOKEN) {
    headers.Authorization = `Bearer ${process.env.STRAPI_API_TOKEN}`;
  }

  try {
    const response = await fetch(url, {
      headers,
      cache: 'no-store', // Don't cache errors
      next: { revalidate: 0 }, // Allow retries
    });
    
    if (!response.ok) {
      console.warn(`Strapi API ${response.status} ${response.statusText} for ${endpoint}`);
      return null;
    }
    
    return await response.json();
  } catch (error) {
    console.warn(`Strapi connection failed for ${endpoint}:`, error instanceof Error ? error.message : 'Unknown error');
    return null;
  }
}

/**
 * Gallery API Functions
 */
export const galleryAPI = {
  /**
   * Fetch all gallery items with optional filters and pagination
   */
  async getAll(options?: {
    populate?: string;
    filters?: Record<string, any>;
    sort?: string[];
    pagination?: {
      page?: number;
      pageSize?: number;
    };
  }): Promise<StrapiCollectionResponse<Gallery>> {
    const searchParams = new URLSearchParams();

    // Default populate
    searchParams.append('populate', options?.populate || '*');

    // Add filters
    if (options?.filters) {
      Object.entries(options.filters).forEach(([key, value]) => {
        searchParams.append(`filters[${key}]`, value);
      });
    }

    // Add sorting
    if (options?.sort) {
      options.sort.forEach(sortField => {
        searchParams.append('sort', sortField);
      });
    } else {
      // Default sort by date desc
      searchParams.append('sort', 'date:desc');
      searchParams.append('sort', 'createdAt:desc');
    }

    // Add pagination
    if (options?.pagination) {
      if (options.pagination.page) {
        searchParams.append('pagination[page]', options.pagination.page.toString());
      }
      if (options.pagination.pageSize) {
        searchParams.append('pagination[pageSize]', options.pagination.pageSize.toString());
      }
    }

    const endpoint = `/api/galleries?${searchParams.toString()}`;
    
    const strapiResponse = await robustStrapiCall<StrapiCollectionResponse<Gallery>>(endpoint, false);
    
    if (!strapiResponse) {
      console.info('Using fallback gallery data (Strapi unavailable)');
      return {
        data: fallbackGalleryData,
        meta: {
          pagination: {
            page: 1,
            pageSize: fallbackGalleryData.length,
            pageCount: 1,
            total: fallbackGalleryData.length,
          }
        }
      };
    }
    
    return strapiResponse;
  },

  /**
   * Fetch a single gallery item by ID
   */
  async getById(id: string | number): Promise<StrapiSingleResponse<Gallery>> {
    const endpoint = `/api/galleries/${id}?populate=*`;
    return strapiApiClient<StrapiSingleResponse<Gallery>>(endpoint);
  },

  /**
   * Fetch a single gallery item by slug
   */
  async getBySlug(slug: string): Promise<StrapiSingleResponse<Gallery>> {
    const searchParams = new URLSearchParams({
      'populate': '*',
      'filters[slug][$eq]': slug,
    });
    
    const endpoint = `/api/galleries?${searchParams.toString()}`;
    
    const strapiResponse = await robustStrapiCall<StrapiCollectionResponse<Gallery>>(endpoint, false);
    
    if (!strapiResponse || !strapiResponse.data || strapiResponse.data.length === 0) {
      console.info(`Using fallback data for gallery slug: ${slug}`);
      // Try to find the item in fallback data
      const fallbackItem = fallbackGalleryData.find(item => item.attributes.slug === slug);
      
      if (!fallbackItem) {
        throw new Error(`Gallery item with slug "${slug}" not found`);
      }
      
      return {
        data: fallbackItem,
        meta: {}
      };
    }

    return {
      data: strapiResponse.data[0],
      meta: strapiResponse.meta,
    };
  },

  /**
   * Fetch gallery items by category
   */
  async getByCategory(categorySlug: string, options?: {
    pagination?: {
      page?: number;
      pageSize?: number;
    };
  }): Promise<StrapiCollectionResponse<Gallery>> {
    const searchParams = new URLSearchParams({
      'populate': '*',
      'filters[category][slug][$eq]': categorySlug,
      'sort[0]': 'date:desc',
      'sort[1]': 'createdAt:desc',
    });

    // Add pagination
    if (options?.pagination) {
      if (options.pagination.page) {
        searchParams.append('pagination[page]', options.pagination.page.toString());
      }
      if (options.pagination.pageSize) {
        searchParams.append('pagination[pageSize]', options.pagination.pageSize.toString());
      }
    }

    const endpoint = `/api/galleries?${searchParams.toString()}`;
    return strapiApiClient<StrapiCollectionResponse<Gallery>>(endpoint);
  },

  /**
   * Get all slugs for static generation
   */
  async getAllSlugs(): Promise<string[]> {
    const searchParams = new URLSearchParams({
      'fields[0]': 'slug',
      'pagination[pageSize]': '100', // Adjust based on your needs
    });

    const endpoint = `/api/galleries?${searchParams.toString()}`;
    
    const strapiResponse = await robustStrapiCall<StrapiCollectionResponse<Gallery>>(endpoint, false);
    
    if (!strapiResponse || !strapiResponse.data) {
      console.info('Using fallback slugs (Strapi unavailable)');
      return fallbackGalleryData.map(item => item.attributes.slug);
    }
    
    return strapiResponse.data.map(item => item.attributes.slug);
  },

  /**
   * Search gallery items
   */
  async search(query: string): Promise<StrapiCollectionResponse<Gallery>> {
    const searchParams = new URLSearchParams({
      'populate': '*',
      'filters[$or][0][title][$containsi]': query,
      'filters[$or][1][description][$containsi]': query,
      'sort[0]': 'date:desc',
    });

    const endpoint = `/api/galleries?${searchParams.toString()}`;
    return strapiApiClient<StrapiCollectionResponse<Gallery>>(endpoint);
  },
};

/**
 * Gallery Category API Functions
 */
export const galleryCategoryAPI = {
  /**
   * Fetch all gallery categories
   */
  async getAll(): Promise<StrapiCollectionResponse<GalleryCategory>> {
    const searchParams = new URLSearchParams({
      'populate': '*',
      'sort': 'name:asc',
    });

    const endpoint = `/api/gallery-categories?${searchParams.toString()}`;
    
    const strapiResponse = await robustStrapiCall<StrapiCollectionResponse<GalleryCategory>>(endpoint, false);
    
    if (!strapiResponse) {
      console.info('Using fallback category data (Strapi unavailable)');
      return {
        data: fallbackCategoryData,
        meta: {
          pagination: {
            page: 1,
            pageSize: fallbackCategoryData.length,
            pageCount: 1,
            total: fallbackCategoryData.length,
          }
        }
      };
    }
    
    return strapiResponse;
  },

  /**
   * Fetch a single category by slug
   */
  async getBySlug(slug: string): Promise<StrapiSingleResponse<GalleryCategory>> {
    const searchParams = new URLSearchParams({
      'populate': '*',
      'filters[slug][$eq]': slug,
    });
    
    const endpoint = `/api/gallery-categories?${searchParams.toString()}`;
    const response = await strapiApiClient<StrapiCollectionResponse<GalleryCategory>>(endpoint);
    
    if (!response.data || response.data.length === 0) {
      throw new Error(`Gallery category with slug "${slug}" not found`);
    }

    return {
      data: response.data[0],
      meta: response.meta,
    };
  },
};
