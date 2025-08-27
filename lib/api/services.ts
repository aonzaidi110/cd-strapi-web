/**
 * Services API Functions for Strapi Integration
 */

import { strapiApi, strapiApiClient } from '../strapi';
import { 
  StrapiServiceCategoriesResponse, 
  StrapiServicesResponse,
  StrapiServiceCategoryResponse,
  StrapiServiceResponse,
  ServiceCategory, 
  Service,
  transformStrapiServiceCategory,
  transformStrapiService
} from '../types/service';

/**
 * Fetch all service categories with their services (server-side with authentication)
 */
export async function getServiceCategories(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
}): Promise<{ categories: ServiceCategory[]; pagination: any }> {
  try {
    const searchParams = new URLSearchParams();

    // Add pagination
    if (params?.page) searchParams.append('pagination[page]', params.page.toString());
    if (params?.pageSize) searchParams.append('pagination[pageSize]', params.pageSize.toString());

    // Add sorting - default to displayOrder ascending, then createdAt descending
    const sortParam = params?.sort || 'displayOrder:asc,createdAt:desc';
    searchParams.append('sort', sortParam);

    // Use wildcard populate for all relations
    searchParams.append('populate', '*');

    const endpoint = `/api/service-categories?${searchParams.toString()}`;
    console.log('🔄 Fetching from endpoint:', endpoint);

    // Fetch categories first
    const response: StrapiServiceCategoriesResponse = await strapiApi(endpoint);

    // Now fetch services for each category separately
    if (response.data && response.data.length > 0) {
      const categoriesWithServices = await Promise.all(
        response.data.map(async (category) => {
          try {
            console.log(`🔄 Fetching services for category: ${category.name} (ID: ${category.id})`);
            const servicesResult = await getServices({ categoryId: category.id, pageSize: 50 });
            console.log(`✅ Found ${servicesResult.services.length} services for category: ${category.name}`);

            return {
              ...category,
              services: servicesResult.services.map(service => ({
                id: service.id,
                title: service.title,
                description: service.description,
                image: service.image,
                detailsLink: service.detailsLink,
                displayOrder: service.displayOrder,
                service_category: { id: category.id },
                createdAt: service.createdAt,
                updatedAt: service.updatedAt,
                publishedAt: service.publishedAt,
              }))
            };
          } catch (serviceError) {
            console.warn(`Failed to fetch services for category ${category.id}:`, serviceError);
            return { ...category, services: [] };
          }
        })
      );

      response.data = categoriesWithServices;
    }

    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }

    return {
      categories: response.data.map(transformStrapiServiceCategory),
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching service categories:', error);
    return {
      categories: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch all services (server-side with authentication)
 */
export async function getServices(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
  categoryId?: number;
}): Promise<{ services: Service[]; pagination: any }> {
  try {
    const searchParams = new URLSearchParams();
    
    // Add pagination
    if (params?.page) searchParams.append('pagination[page]', params.page.toString());
    if (params?.pageSize) searchParams.append('pagination[pageSize]', params.pageSize.toString());
    
    // Add sorting - default to displayOrder ascending, then createdAt descending
    const sortParam = params?.sort || 'displayOrder:asc,createdAt:desc';
    searchParams.append('sort', sortParam);
    
    // Add category filter if specified
    if (params?.categoryId) {
      searchParams.append('filters[service_category][id][$eq]', params.categoryId.toString());
    }
    
    // Use wildcard populate for all relations
    searchParams.append('populate', '*');
    
    const endpoint = `/api/services?${searchParams.toString()}`;
    const response: StrapiServicesResponse = await strapiApi(endpoint);
    
    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }
    
    return {
      services: response.data.map(transformStrapiService),
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching services:', error);
    return {
      services: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch service categories for client-side (public endpoint, no authentication)
 */
export async function getServiceCategoriesClient(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
}): Promise<{ categories: ServiceCategory[]; pagination: any }> {
  try {
    const searchParams = new URLSearchParams();
    
    // Add pagination
    if (params?.page) searchParams.append('pagination[page]', params.page.toString());
    if (params?.pageSize) searchParams.append('pagination[pageSize]', params.pageSize.toString());
    
    // Add sorting - default to displayOrder ascending, then createdAt descending
    const sortParam = params?.sort || 'displayOrder:asc,createdAt:desc';
    searchParams.append('sort', sortParam);
    
    // Use wildcard populate for all relations
    searchParams.append('populate', '*');
    
    const endpoint = `/api/service-categories?${searchParams.toString()}`;
    const response: StrapiServiceCategoriesResponse = await strapiApiClient(endpoint);

    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }

    // Fetch services for each category separately (client-side)
    const categoriesWithServices = await Promise.all(
      response.data.map(async (category) => {
        try {
          // Use the API route for client-side requests
          const servicesResponse = await fetch(`/api/services?categoryId=${category.id}&pageSize=50`);
          const servicesData = await servicesResponse.json();

          return {
            ...category,
            services: servicesData.success ? servicesData.data.map((service: any) => ({
              ...service,
              service_category: { id: category.id }
            })) : []
          };
        } catch (serviceError) {
          console.warn(`Failed to fetch services for category ${category.id}:`, serviceError);
          return { ...category, services: [] };
        }
      })
    );

    return {
      categories: categoriesWithServices.map(transformStrapiServiceCategory),
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching service categories (client):', error);
    return {
      categories: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch a single service category by ID or slug (server-side with authentication)
 */
export async function getServiceCategory(identifier: string | number): Promise<ServiceCategory | null> {
  try {
    const isId = typeof identifier === 'number' || !isNaN(Number(identifier));
    const endpoint = isId
      ? `/api/service-categories/${identifier}?populate=*`
      : `/api/service-categories?filters[slug][$eq]=${identifier}&populate=*`;
    
    if (isId) {
      const response: StrapiServiceCategoryResponse = await strapiApi(endpoint);
      if (!response || !response.data) return null;
      return transformStrapiServiceCategory(response.data);
    } else {
      const response: StrapiServiceCategoriesResponse = await strapiApi(endpoint);
      if (!response || !response.data || response.data.length === 0) return null;
      return transformStrapiServiceCategory(response.data[0]);
    }
  } catch (error) {
    console.error('Error fetching service category:', error);
    return null;
  }
}

/**
 * Fetch a single service by ID (server-side with authentication)
 */
export async function getService(id: number): Promise<Service | null> {
  try {
    const endpoint = `/api/services/${id}?populate=*`;
    const response: StrapiServiceResponse = await strapiApi(endpoint);
    
    if (!response || !response.data) {
      return null;
    }
    
    return transformStrapiService(response.data);
  } catch (error) {
    console.error('Error fetching service:', error);
    return null;
  }
}
