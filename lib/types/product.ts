/**
 * Product Types for Strapi Integration
 */

// Strapi v5 media format (flattened structure)
export interface StrapiMedia {
  id: number;
  documentId: string;
  name: string;
  alternativeText?: string;
  caption?: string;
  width: number;
  height: number;
  formats?: {
    thumbnail?: StrapiImageFormat;
    small?: StrapiImageFormat;
    medium?: StrapiImageFormat;
    large?: StrapiImageFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  previewUrl?: string;
  provider: string;
  provider_metadata?: any;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

export interface StrapiImageFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  path?: string;
  width: number;
  height: number;
  size: number;
  url: string;
}

// Strapi v5 product structure (flattened)
export interface StrapiProduct {
  id: number;
  documentId: string;
  title: string;
  slug: string;
  description: string;
  image: StrapiMedia | null;  // Changed from icon to image to match Strapi schema
  heroTitle?: string;
  heroSubtitle?: string;
  heroImages?: StrapiMedia[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Strapi API response structure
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

export interface StrapiProductResponse {
  data: StrapiProduct;
  meta: {};
}

// Simplified product type for frontend use
export interface Product {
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
  heroTitle?: string;
  heroSubtitle?: string;
  heroImages?: {
    url: string;
    alt?: string;
    width?: number;
    height?: number;
  }[];
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
}

// Transform Strapi v5 product to simplified product
export function transformStrapiProduct(strapiProduct: StrapiProduct): Product {
  try {
    // Strapi v5 has flattened structure - no nested attributes
    const imageData = strapiProduct.image;  // Changed from icon to image
    const heroImagesData = strapiProduct.heroImages;

    return {
      id: strapiProduct.id,
      title: strapiProduct.title || '',
      slug: strapiProduct.slug || '',
      description: strapiProduct.description || '',
      icon: imageData ? {  // Still using icon in the frontend interface for consistency
        url: imageData.url || '',
        alt: imageData.alternativeText || strapiProduct.title || '',
        width: imageData.width || 0,
        height: imageData.height || 0,
      } : undefined,
      heroTitle: strapiProduct.heroTitle || undefined,
      heroSubtitle: strapiProduct.heroSubtitle || undefined,
      heroImages: heroImagesData?.map(image => ({
        url: image.url || '',
        alt: image.alternativeText || strapiProduct.title || '',
        width: image.width || 0,
        height: image.height || 0,
      })) || undefined,
      createdAt: strapiProduct.createdAt || '',
      updatedAt: strapiProduct.updatedAt || '',
      publishedAt: strapiProduct.publishedAt || '',
    };
  } catch (error) {
    console.error('Error transforming Strapi product:', error, strapiProduct);
    // Return a safe fallback product
    return {
      id: strapiProduct?.id || 0,
      title: 'Error loading product',
      slug: 'error',
      description: 'There was an error loading this product',
      icon: undefined,
      heroTitle: undefined,
      heroSubtitle: undefined,
      heroImages: undefined,
      createdAt: '',
      updatedAt: '',
      publishedAt: '',
    };
  }
}
