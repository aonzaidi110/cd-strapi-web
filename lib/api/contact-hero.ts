import { strapiApi } from '../strapi';
import { ContactHero, StrapiContactHero, transformStrapiContactHero } from '../types/contact-hero';

export async function getContactHero(): Promise<ContactHero | null> {
  try {
    const res = await strapiApi<{ data: StrapiContactHero }>(`/api/contact-hero?populate=*`);
    if (!res?.data) return null;
    return transformStrapiContactHero(res.data);
  } catch (err) {
    console.error('Failed to fetch contact hero:', err);
    return null;
  }
}
