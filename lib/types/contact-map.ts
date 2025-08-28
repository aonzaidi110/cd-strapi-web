export interface StrapiContactMap {
  id: number;
  documentId: string;
  title: string;
  subtitle?: string | null;
  mapLinkText?: string | null;
  mapLinkUrl?: string | null;
  mapImage?: {
    id: number;
    url: string;
    alternativeText?: string | null;
  } | null;
}

export interface ContactMap {
  title: string;
  subtitle?: string;
  mapLinkText: string;
  mapLinkUrl?: string;
  mapImage?: { url: string; alt?: string };
}

export function transformStrapiContactMap(data: any): ContactMap {
  const attrs = data?.attributes ?? data;
  const image = attrs?.mapImage?.data?.attributes || attrs?.mapImage || null;
  return {
    title: attrs?.title ?? 'Find Our Location',
    subtitle: attrs?.subtitle ?? undefined,
    mapLinkText: attrs?.mapLinkText ?? 'Open in Google Maps',
    mapLinkUrl: attrs?.mapLinkUrl ?? undefined,
    mapImage: image ? { url: image.url, alt: image.alternativeText || undefined } : undefined,
  };
}


