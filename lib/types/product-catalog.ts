/**
 * Product Catalog Types for Strapi Integration
 */

import { StrapiMedia } from './product';

// Strapi v5 product structure
export interface StrapiProduct {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description: string;
  image?: StrapiMedia;  // Changed from icon to image to match Strapi schema
  displayOrder?: number;
  product_category?: StrapiProductCategory;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Strapi v5 product category structure
export interface StrapiProductCategory {
  id: number;
  documentId: string;
  name: string;
  description: string;
  slug: string;
  icon: string;
  bannerImage?: StrapiMedia;
  displayOrder?: number;
  products?: StrapiProduct[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Strapi API response structures
export interface StrapiProductsResponse {
  data: StrapiProduct[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiProductCategoriesResponse {
  data: StrapiProductCategory[];
  meta: {
    pagination: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiProductResponse {
  data: StrapiProduct;
  meta: {};
}

export interface StrapiProductCategoryResponse {
  data: StrapiProductCategory;
  meta: {};
}

// Simplified types for frontend use
export interface ProductItem {
  id: number;
  title: string;
  slug: string;
  description: string;
  icon?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  };
  displayOrder: number;
  categoryId?: number;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface ProductCategory {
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
  products: ProductItem[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Transform functions
export function transformStrapiProduct(strapiProduct: StrapiProduct): ProductItem {
  try {
    const imageData = strapiProduct.image;  // Changed from icon to image

    return {
      id: strapiProduct.id,
      title: strapiProduct.title || '',
      slug: strapiProduct.slug || '',
      description: strapiProduct.description || '',
      icon: imageData ? {  // Still using icon in the frontend interface for consistency
        url: imageData.url || '',
        alt: imageData.alternativeText || strapiProduct.title || '',
        width: imageData.width || 400,
        height: imageData.height || 300,
      } : undefined,
      displayOrder: strapiProduct.displayOrder ?? 0,
      categoryId: strapiProduct.product_category?.id,
      createdAt: strapiProduct.createdAt || '',
      updatedAt: strapiProduct.updatedAt || '',
      publishedAt: strapiProduct.publishedAt || '',
    };
  } catch (error) {
    console.error('Error transforming Strapi product:', error, strapiProduct);
    return {
      id: strapiProduct?.id || 0,
      title: 'Product',
      slug: 'product',
      description: 'Product description unavailable',
      icon: undefined,
      displayOrder: 0,
      categoryId: undefined,
      createdAt: '',
      updatedAt: '',
      publishedAt: '',
    };
  }
}

export function transformStrapiProductCategory(strapiCategory: StrapiProductCategory): ProductCategory {
  try {
    const bannerImageData = strapiCategory.bannerImage;
    
    return {
      id: strapiCategory.id,
      name: strapiCategory.name || '',
      description: strapiCategory.description || '',
      slug: strapiCategory.slug || '',
      icon: strapiCategory.icon || '📦',
      bannerImage: bannerImageData ? {
        url: bannerImageData.url || '',
        alt: bannerImageData.alternativeText || strapiCategory.name || '',
        width: bannerImageData.width || 0,
        height: bannerImageData.height || 0,
      } : undefined,
      displayOrder: strapiCategory.displayOrder ?? 0,
      products: strapiCategory.products?.map(transformStrapiProduct) || [],
      createdAt: strapiCategory.createdAt || '',
      updatedAt: strapiCategory.updatedAt || '',
      publishedAt: strapiCategory.publishedAt || '',
    };
  } catch (error) {
    console.error('Error transforming Strapi product category:', error, strapiCategory);
    return {
      id: strapiCategory?.id || 0,
      name: 'Product Category',
      description: 'Category description unavailable',
      slug: 'product-category',
      icon: '📦',
      bannerImage: undefined,
      displayOrder: 0,
      products: [],
      createdAt: '',
      updatedAt: '',
      publishedAt: '',
    };
  }
}
