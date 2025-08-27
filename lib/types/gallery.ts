/**
 * Gallery TypeScript Interfaces
 */

export interface StrapiMedia {
  id: number;
  documentId?: string;
  name: string;
  alternativeText: string | null;
  caption: string | null;
  width: number;
  height: number;
  formats: {
    thumbnail?: MediaFormat;
    small?: MediaFormat;
    medium?: MediaFormat;
    large?: MediaFormat;
  };
  hash: string;
  ext: string;
  mime: string;
  size: number;
  url: string;
  createdAt: string;
  updatedAt: string;
}

export interface MediaFormat {
  name: string;
  hash: string;
  ext: string;
  mime: string;
  width: number;
  height: number;
  size: number;
  url: string;
}

export interface GalleryCategory {
  id: number;
  documentId?: string;
  name: string;
  slug: string;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  galleries?: Gallery[];
}

export interface Gallery {
  id: number;
  documentId?: string;
  title: string;
  slug: string;
  description?: string;
  imageQuery?: string; // For compatibility with your current placeholder system
  date?: string;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
  publishedAt: string;
  image?: StrapiMedia | StrapiMedia[];
  gallery_category?: GalleryCategory;
}

export interface StrapiResponse<T> {
  data: T;
  meta?: {
    pagination?: {
      page: number;
      pageSize: number;
      pageCount: number;
      total: number;
    };
  };
}

export interface StrapiCollectionResponse<T> extends StrapiResponse<T[]> {}
export interface StrapiSingleResponse<T> extends StrapiResponse<T> {}
