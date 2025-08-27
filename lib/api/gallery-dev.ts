/**
 * Development Gallery API - Always Uses Fallback Data
 * Use this temporarily while setting up Strapi to avoid 403 errors
 */

import type {
  Gallery,
  GalleryCategory,
  StrapiCollectionResponse,
  StrapiSingleResponse,
} from '@/lib/types/gallery';

// Helper function to get media URL (same as production)
export function getStrapiMediaURL(url: string): string {
  if (!url) return '';
  
  // For development, just return the URL as-is (placeholders)
  if (url.startsWith('/placeholder.svg')) {
    return url;
  }
  
  // Return full URL if it's already absolute
  if (url.startsWith('http')) {
    return url;
  }
  
  // Return placeholder for development
  return url;
}

// Extended fallback data with all your original gallery items
const devGalleryData: Gallery[] = [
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
            url: "/placeholder.svg?width=400&height=300&query=Close-up%20of%20various%20industrial%20phenolic%20tags%2C%20different%20colors%20and%20sizes%2C%20clear%20engraving",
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
            url: "/placeholder.svg?width=400&height=300&query=Delivery%20van%20with%20a%20vibrant%20full%20vehicle%20wrap%20for%20a%20logistics%20company%2C%20side%20view",
            createdAt: "2024-04-20T10:00:00.000Z",
            updatedAt: "2024-04-20T10:00:00.000Z",
          }
        }
      },
      category: {
        data: {
          id: 2,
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
            url: "/placeholder.svg?width=400&height=300&query=Modern%20office%20reception%20area%20with%203D%20acrylic%20logo%20and%20lettering%2C%20backlit",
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
  },
  {
    id: 4,
    attributes: {
      title: "Stainless Steel Nameplates",
      slug: "stainless-steel-nameplates",
      description: "High-quality stainless steel nameplates for machinery and corporate gifts.",
      imageQuery: "Set of brushed stainless steel nameplates with precise laser engraving",
      date: "2024-06-01",
      featured: false,
      createdAt: "2024-06-01T10:00:00.000Z",
      updatedAt: "2024-06-01T10:00:00.000Z",
      publishedAt: "2024-06-01T10:00:00.000Z",
      image: {
        data: {
          id: 4,
          attributes: {
            name: "steel-nameplates.jpg",
            alternativeText: "Stainless Steel Nameplates",
            caption: null,
            width: 800,
            height: 600,
            formats: {},
            hash: "steel_nameplates",
            ext: ".jpg",
            mime: "image/jpeg",
            size: 160,
            url: "/placeholder.svg?width=400&height=300&query=Set%20of%20brushed%20stainless%20steel%20nameplates%20with%20precise%20laser%20engraving",
            createdAt: "2024-06-01T10:00:00.000Z",
            updatedAt: "2024-06-01T10:00:00.000Z",
          }
        }
      },
      category: {
        data: {
          id: 1,
          attributes: {
            name: "Engraving",
            slug: "engraving",
            createdAt: "2024-06-01T10:00:00.000Z",
            updatedAt: "2024-06-01T10:00:00.000Z",
            publishedAt: "2024-06-01T10:00:00.000Z",
          }
        }
      }
    }
  }
];

const devCategoryData: GalleryCategory[] = [
  {
    id: 1,
    attributes: {
      name: "Engraving",
      slug: "engraving",
      createdAt: "2024-05-15T10:00:00.000Z",
      updatedAt: "2024-05-15T10:00:00.000Z",
      publishedAt: "2024-05-15T10:00:00.000Z",
    }
  },
  {
    id: 2,
    attributes: {
      name: "Vehicle Branding",
      slug: "vehicle-branding",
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
];

/**
 * Development Gallery API - Always returns fallback data
 */
export const galleryAPI = {
  async getAll(options?: {
    populate?: string;
    filters?: Record<string, any>;
    sort?: string[];
    pagination?: {
      page?: number;
      pageSize?: number;
    };
  }): Promise<StrapiCollectionResponse<Gallery>> {
    console.log('📱 Development Mode: Using hardcoded gallery data');
    return {
      data: devGalleryData,
      meta: {
        pagination: {
          page: 1,
          pageSize: devGalleryData.length,
          pageCount: 1,
          total: devGalleryData.length,
        }
      }
    };
  },

  async getBySlug(slug: string): Promise<StrapiSingleResponse<Gallery>> {
    console.log(`📱 Development Mode: Looking for gallery with slug: ${slug}`);
    const item = devGalleryData.find(gallery => gallery.attributes.slug === slug);
    
    if (!item) {
      throw new Error(`Gallery item with slug "${slug}" not found`);
    }

    return {
      data: item,
      meta: {}
    };
  },

  async getAllSlugs(): Promise<string[]> {
    console.log('📱 Development Mode: Using hardcoded slugs');
    return devGalleryData.map(item => item.attributes.slug);
  }
};

export const galleryCategoryAPI = {
  async getAll(): Promise<StrapiCollectionResponse<GalleryCategory>> {
    console.log('📱 Development Mode: Using hardcoded category data');
    return {
      data: devCategoryData,
      meta: {
        pagination: {
          page: 1,
          pageSize: devCategoryData.length,
          pageCount: 1,
          total: devCategoryData.length,
        }
      }
    };
  }
};
