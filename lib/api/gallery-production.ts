/**
 * Production Gallery API for Strapi v5 (Flat Format)
 * Updated to work with your actual Strapi data structure
 */

import { strapiApiClient, STRAPI_URL } from '@/lib/strapi';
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

/**
 * Enhanced API client that handles errors gracefully
 */
async function safeStrapiCall<T>(endpoint: string): Promise<T | null> {
  try {
    const response = await fetch(`${STRAPI_URL}${endpoint}`, {
      cache: 'no-store', // Fresh data
      next: { revalidate: 60 }, // Revalidate every minute
    });
    
    if (!response.ok) {
      console.warn(`Strapi API ${response.status} for ${endpoint}`);
      return null;
    }
    
    return await response.json();
  } catch (error) {
    console.warn(`Strapi connection failed for ${endpoint}:`, error instanceof Error ? error.message : 'Unknown error');
    return null;
  }
}

// Fallback data matching the new flat format
const fallbackGalleryData: Gallery[] = [
  {
    id: 1,
    documentId: "fallback-1",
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
      id: 1,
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
      url: "/placeholder.svg?width=400&height=300&query=Close-up%20of%20various%20industrial%20phenolic%20tags%2C%20different%20colors%20and%20sizes%2C%20clear%20engraving",
      createdAt: "2024-05-15T10:00:00.000Z",
      updatedAt: "2024-05-15T10:00:00.000Z",
    },
    gallery_category: {
      id: 1,
      name: "Engraving",
      slug: "engraving",
      createdAt: "2024-05-15T10:00:00.000Z",
      updatedAt: "2024-05-15T10:00:00.000Z",
      publishedAt: "2024-05-15T10:00:00.000Z",
    }
  },
  {
    id: 2,
    documentId: "fallback-2",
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
      id: 2,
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
      url: "/placeholder.svg?width=400&height=300&query=Delivery%20van%20with%20a%20vibrant%20full%20vehicle%20wrap%20for%20a%20logistics%20company%2C%20side%20view",
      createdAt: "2024-04-20T10:00:00.000Z",
      updatedAt: "2024-04-20T10:00:00.000Z",
    },
    gallery_category: {
      id: 2,
      name: "Vehicle Branding",
      slug: "vehicle-branding",
      createdAt: "2024-04-20T10:00:00.000Z",
      updatedAt: "2024-04-20T10:00:00.000Z",
      publishedAt: "2024-04-20T10:00:00.000Z",
    }
  },
  {
    id: 3,
    documentId: "fallback-3",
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
      id: 3,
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
      url: "/placeholder.svg?width=400&height=300&query=Modern%20office%20reception%20area%20with%203D%20acrylic%20logo%20and%20lettering%2C%20backlit",
      createdAt: "2024-03-10T10:00:00.000Z",
      updatedAt: "2024-03-10T10:00:00.000Z",
    },
    gallery_category: {
      id: 3,
      name: "Signage",
      slug: "signage",
      createdAt: "2024-03-10T10:00:00.000Z",
      updatedAt: "2024-03-10T10:00:00.000Z",
      publishedAt: "2024-03-10T10:00:00.000Z",
    }
  }
];

const fallbackCategoryData: GalleryCategory[] = [
  {
    id: 1,
    name: "Engraving",
    slug: "engraving",
    createdAt: "2024-05-15T10:00:00.000Z",
    updatedAt: "2024-05-15T10:00:00.000Z",
    publishedAt: "2024-05-15T10:00:00.000Z",
  },
  {
    id: 2,
    name: "Vehicle Branding",
    slug: "vehicle-branding",
    createdAt: "2024-05-15T10:00:00.000Z",
    updatedAt: "2024-05-15T10:00:00.000Z",
    publishedAt: "2024-05-15T10:00:00.000Z",
  },
  {
    id: 3,
    name: "Signage",
    slug: "signage",
    createdAt: "2024-05-15T10:00:00.000Z",
    updatedAt: "2024-05-15T10:00:00.000Z",
    publishedAt: "2024-05-15T10:00:00.000Z",
  },
];

/**
 * Gallery API Functions for Strapi v5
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
    
    const strapiResponse = await safeStrapiCall<StrapiCollectionResponse<Gallery>>(endpoint);
    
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
   * Fetch a single gallery item by slug
   */
  async getBySlug(slug: string): Promise<StrapiSingleResponse<Gallery>> {
    const searchParams = new URLSearchParams({
      'populate': '*',
      'filters[slug][$eq]': slug,
    });
    
    const endpoint = `/api/galleries?${searchParams.toString()}`;
    
    const strapiResponse = await safeStrapiCall<StrapiCollectionResponse<Gallery>>(endpoint);
    
    if (!strapiResponse || !strapiResponse.data || strapiResponse.data.length === 0) {
      console.info(`Using fallback data for gallery slug: ${slug}`);
      const fallbackItem = fallbackGalleryData.find(item => item.slug === slug);
      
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
   * Get all slugs for static generation
   */
  async getAllSlugs(): Promise<string[]> {
    const searchParams = new URLSearchParams({
      'fields[0]': 'slug',
      'pagination[pageSize]': '100',
    });

    const endpoint = `/api/galleries?${searchParams.toString()}`;
    
    const strapiResponse = await safeStrapiCall<StrapiCollectionResponse<Gallery>>(endpoint);
    
    if (!strapiResponse || !strapiResponse.data) {
      console.info('Using fallback slugs (Strapi unavailable)');
      return fallbackGalleryData.map(item => item.slug);
    }
    
    return strapiResponse.data.map(item => item.slug);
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
    
    const strapiResponse = await safeStrapiCall<StrapiCollectionResponse<GalleryCategory>>(endpoint);
    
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
};
