/**
 * Product Catalog API Functions for Strapi Integration
 */

import { strapiApi, strapiApiClient } from '../strapi';
import { 
  StrapiProductCategoriesResponse, 
  StrapiProductsResponse,
  StrapiProductCategoryResponse,
  StrapiProductResponse,
  ProductCategory, 
  ProductItem,
  transformStrapiProductCategory,
  transformStrapiProduct
} from '../types/product-catalog';

/**
 * Fetch all product categories with their products (server-side with authentication)
 * Fallback: If categories API fails, fetch products directly and group them
 */
export async function getProductCategories(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
}): Promise<{ categories: ProductCategory[]; pagination: any }> {
  try {
    const searchParams = new URLSearchParams();
    
    // Add pagination
    if (params?.page) searchParams.append('pagination[page]', params.page.toString());
    if (params?.pageSize) searchParams.append('pagination[pageSize]', params.pageSize.toString());
    
    // Add sorting - default to displayOrder ascending, then createdAt descending
    const sortParam = params?.sort || 'displayOrder:asc,createdAt:desc';
    searchParams.append('sort', sortParam);
    
    // Use correct Strapi v5 populate syntax
    searchParams.append('populate', '*');
    
    const endpoint = `/api/product-categories?${searchParams.toString()}`;
    console.log('🔄 Fetching from endpoint:', endpoint);
    
    try {
      // Try to fetch categories first
      const response: StrapiProductCategoriesResponse = await strapiApi(endpoint);
      
      // Debug: Log the raw response to see what we're getting
      console.log('🔍 Raw categories response:', JSON.stringify(response.data, null, 2));
      
      // Additional debugging for products data
      if (response.data && response.data.length > 0) {
        response.data.forEach((category, index) => {
          console.log(`📁 Category ${index + 1}:`, {
            id: category.id,
            name: category.name,
            hasProducts: !!category.products,
            productCount: category.products?.length || 0,
            firstProduct: category.products?.[0] ? {
              id: category.products[0].id,
              title: category.products[0].title,
              hasImage: !!category.products[0].image,
              imageUrl: category.products[0].image?.url,
              imageAlt: category.products[0].image?.alternativeText
            } : 'No products'
          });
        });
      }

      // Check if categories already have products populated
      if (response.data && response.data.length > 0) {
        const categoriesWithProducts = await Promise.all(
          response.data.map(async (category) => {
            try {
              console.log(`🔄 Fetching products for category: ${category.name} (ID: ${category.id})`);

              // First check if products are already populated
              if (category.products && category.products.length > 0) {
                console.log(`✅ Category ${category.name} already has ${category.products.length} products populated`);
                return {
                  ...category,
                  products: category.products.map(transformStrapiProduct)
                };
              }

              // If not populated, fetch separately
              const productsResult = await getProducts({ categoryId: category.id, pageSize: 100 });
              console.log(`✅ Found ${productsResult.products.length} products for category: ${category.name}`);

              return {
                ...category,
                products: productsResult.products
              };
            } catch (productError) {
              console.warn(`Failed to fetch products for category ${category.id}:`, productError);
              return { ...category, products: [] };
            }
          })
        );

        response.data = categoriesWithProducts;
      }
      
      if (!response || !response.data) {
        throw new Error('Invalid response structure from Strapi');
      }
      
      return {
        categories: response.data.map(transformStrapiProductCategory),
        pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
      };
    } catch (categoriesError) {
      console.warn('⚠️ Categories API failed, falling back to products-only approach:', categoriesError);
      
      // Fallback: Fetch all products and create a default category
      const productsResult = await getProducts({ pageSize: 100 });
      
      if (productsResult.products.length > 0) {
        // Create a default category with all products
        const defaultCategory: ProductCategory = {
          id: 1,
          name: 'All Products',
          description: 'Browse our complete product catalog',
          slug: 'all-products',
          icon: '📦',
          displayOrder: 1,
          products: productsResult.products,
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString(),
          publishedAt: new Date().toISOString(),
        };
        
        console.log('✅ Created fallback category with', productsResult.products.length, 'products');
        
        return {
          categories: [defaultCategory],
          pagination: productsResult.pagination,
        };
      }
      
      throw new Error('No products found and categories API failed');
    }
  } catch (error) {
    console.error('Error fetching product categories:', error);
    return {
      categories: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch all products (server-side with authentication)
 */
export async function getProducts(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
  categoryId?: number;
}): Promise<{ products: ProductItem[]; pagination: any }> {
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
      searchParams.append('filters[product_category][id][$eq]', params.categoryId.toString());
    }
    
    // Use wildcard populate for all relations
    searchParams.append('populate', '*');
    
    const endpoint = `/api/products?${searchParams.toString()}`;
    console.log('🔄 Fetching products from endpoint:', endpoint);
    const response: StrapiProductsResponse = await strapiApi(endpoint);

    console.log('🔍 Raw products response:', JSON.stringify(response, null, 2));
    
    // Additional debugging for individual products
    if (response.data && response.data.length > 0) {
      response.data.forEach((product, index) => {
        console.log(`📦 Product ${index + 1}:`, {
          id: product.id,
          title: product.title,
          hasImage: !!product.image,
          imageUrl: product.image?.url,
          imageAlt: product.image?.alternativeText,
          imageWidth: product.image?.width,
          imageHeight: product.image?.height
        });
      });
    }

    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }

    const transformedProducts = response.data.map(transformStrapiProduct);
    console.log('✅ Transformed products:', transformedProducts);

    return {
      products: transformedProducts,
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching products:', error);
    return {
      products: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch product categories for client-side (public endpoint, no authentication)
 */
export async function getProductCategoriesClient(params?: {
  page?: number;
  pageSize?: number;
  sort?: string;
}): Promise<{ categories: ProductCategory[]; pagination: any }> {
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
    
    const endpoint = `/api/product-categories?${searchParams.toString()}`;
    const response: StrapiProductCategoriesResponse = await strapiApiClient(endpoint);
    
    if (!response || !response.data) {
      throw new Error('Invalid response structure from Strapi');
    }
    
    // Fetch products for each category separately (client-side)
    const categoriesWithProducts = await Promise.all(
      response.data.map(async (category) => {
        try {
          // Use the API route for client-side requests
          const productsResponse = await fetch(`/api/products?categoryId=${category.id}&pageSize=100`);
          const productsData = await productsResponse.json();
          
          return {
            ...category,
            products: productsData.success ? productsData.data.map((product: any) => ({
              ...product,
              product_category: { id: category.id }
            })) : []
          };
        } catch (productError) {
          console.warn(`Failed to fetch products for category ${category.id}:`, productError);
          return { ...category, products: [] };
        }
      })
    );
    
    return {
      categories: categoriesWithProducts.map(transformStrapiProductCategory),
      pagination: response.meta?.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  } catch (error) {
    console.error('Error fetching product categories (client):', error);
    return {
      categories: [],
      pagination: { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    };
  }
}

/**
 * Fetch a single product category by ID or slug (server-side with authentication)
 */
export async function getProductCategory(identifier: string | number): Promise<ProductCategory | null> {
  try {
    const isId = typeof identifier === 'number' || !isNaN(Number(identifier));
    const endpoint = isId
      ? `/api/product-categories/${identifier}?populate=*`
      : `/api/product-categories?filters[slug][$eq]=${identifier}&populate=*`;
    
    if (isId) {
      const response: StrapiProductCategoryResponse = await strapiApi(endpoint);
      if (!response || !response.data) return null;
      return transformStrapiProductCategory(response.data);
    } else {
      const response: StrapiProductCategoriesResponse = await strapiApi(endpoint);
      if (!response || !response.data || response.data.length === 0) return null;
      return transformStrapiProductCategory(response.data[0]);
    }
  } catch (error) {
    console.error('Error fetching product category:', error);
    return null;
  }
}

/**
 * Fetch a single product by ID or slug (server-side with authentication)
 */
export async function getProduct(identifier: string | number): Promise<ProductItem | null> {
  try {
    const isId = typeof identifier === 'number' || !isNaN(Number(identifier));
    const endpoint = isId
      ? `/api/products/${identifier}?populate=*`
      : `/api/products?filters[slug][$eq]=${identifier}&populate=*`;
    
    if (isId) {
      const response: StrapiProductResponse = await strapiApi(endpoint);
      if (!response || !response.data) return null;
      return transformStrapiProduct(response.data);
    } else {
      const response: StrapiProductsResponse = await strapiApi(endpoint);
      if (!response || !response.data || response.data.length === 0) return null;
      return transformStrapiProduct(response.data[0]);
    }
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}
