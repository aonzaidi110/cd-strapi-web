/**
 * Service Types for Strapi Integration
 */

import { StrapiMedia } from './product';

// Strapi v5 service structure
export interface StrapiService {
  id: number;
  documentId: string;
  title: string;
  description: string;
  image: StrapiMedia;
  detailsLink?: string;
  displayOrder?: number;
  service_category?: StrapiServiceCategory;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Strapi v5 service category structure
export interface StrapiServiceCategory {
  id: number;
  documentId: string;
  name: string;
  description: string;
  slug: string;
  icon: string;
  bannerImage?: StrapiMedia;
  displayOrder?: number;
  services?: StrapiService[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Strapi API response structures
export interface StrapiServicesResponse {
  data: StrapiService[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiServiceCategoriesResponse {
  data: StrapiServiceCategory[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiServiceResponse {
  data: StrapiService;
  meta: {};
}

export interface StrapiServiceCategoryResponse {
  data: StrapiServiceCategory;
  meta: {};
}

// Simplified types for frontend use
export interface Service {
  id: number;
  title: string;
  description: string;
  image: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  detailsLink?: string;
  displayOrder: number;
  categoryId?: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface ServiceCategory {
  id: number;
  name: string;
  description: string;
  slug: string;
  icon: string;
  bannerImage?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  displayOrder: number;
  services: Service[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Transform functions
export function transformStrapiService(strapiService: StrapiService): Service {
  try {
    const imageData = strapiService.image;

    // Debug logging for image data
    if (!imageData || !imageData.url) {
      console.warn('Service image data missing or incomplete:', {
        serviceId: strapiService.id,
        serviceTitle: strapiService.title,
        imageData: imageData
      });
    }

    return {
      id: strapiService.id,
      title: strapiService.title || '',
      description: strapiService.description || '',
      image: {
        url: imageData?.url || '/placeholder.svg',
        alt: imageData?.alternativeText || strapiService.title || '',
        width: imageData?.width || 400,
        height: imageData?.height || 300,
      },
      detailsLink: strapiService.detailsLink || undefined,
      displayOrder: strapiService.displayOrder ?? 0,
      categoryId: strapiService.service_category?.id,
      createdAt: strapiService.createdAt || '',
      updatedAt: strapiService.updatedAt || '',
      publishedAt: strapiService.publishedAt || '',
    };
  } catch (error) {
    console.error('Error transforming Strapi service:', error, strapiService);
    return {
      id: strapiService?.id || 0,
      title: 'Service',
      description: 'Service description unavailable',
      image: {
        url: '/placeholder.svg',
        alt: 'Service image',
        width: 400,
        height: 300,
      },
      detailsLink: undefined,
      displayOrder: 0,
      categoryId: undefined,
      createdAt: '',
      updatedAt: '',
      publishedAt: '',
    };
  }
}

export function transformStrapiServiceCategory(strapiCategory: StrapiServiceCategory): ServiceCategory {
  try {
    const bannerImageData = strapiCategory.bannerImage;

    // Debug logging for services and their images
    if (strapiCategory.services && strapiCategory.services.length > 0) {
      console.log(`Category "${strapiCategory.name}" has ${strapiCategory.services.length} services`);
      strapiCategory.services.forEach((service, index) => {
        if (!service.image || !service.image.url) {
          console.warn(`Service ${index + 1} "${service.title}" is missing image data:`, service.image);
        }
      });
    }

    return {
      id: strapiCategory.id,
      name: strapiCategory.name || '',
      description: strapiCategory.description || '',
      slug: strapiCategory.slug || '',
      icon: strapiCategory.icon || 'Package',
      bannerImage: bannerImageData ? {
        url: bannerImageData.url || '',
        alt: bannerImageData.alternativeText || strapiCategory.name || '',
        width: bannerImageData.width || 0,
        height: bannerImageData.height || 0,
      } : undefined,
      displayOrder: strapiCategory.displayOrder ?? 0,
      services: strapiCategory.services?.map(transformStrapiService) || [],
      createdAt: strapiCategory.createdAt || '',
      updatedAt: strapiCategory.updatedAt || '',
      publishedAt: strapiCategory.publishedAt || '',
    };
  } catch (error) {
    console.error('Error transforming Strapi service category:', error, strapiCategory);
    return {
      id: strapiCategory?.id || 0,
      name: 'Service Category',
      description: 'Category description unavailable',
      slug: 'service-category',
      icon: 'Package',
      bannerImage: undefined,
      displayOrder: 0,
      services: [],
      createdAt: '',
      updatedAt: '',
      publishedAt: '',
    };
  }
}
