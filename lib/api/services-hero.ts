import { strapiApi } from '../strapi';
import { ServicesHero, StrapiServicesHero, transformStrapiServicesHero } from '../types/services-hero';

export async function getServicesHero(): Promise<ServicesHero | null> {
  try {
    const res = await strapiApi<{ data: StrapiServicesHero }>(`/api/services-hero?populate=*`);
    if (!res?.data) return null;
    return transformStrapiServicesHero(res.data);
  } catch (err) {
    console.error('Failed to fetch services hero:', err);
    return null;
  }
}
