import { strapiApi } from '../strapi';
import { ContactMap, transformStrapiContactMap } from '../types/contact-map';

export async function getContactMap(): Promise<ContactMap | null> {
  try {
    const res = await strapiApi<{ data: any }>(`/api/contact-map?populate=mapImage`);
    if (!res?.data) return null;
    return transformStrapiContactMap(res.data);
  } catch (err) {
    console.error('Failed to fetch contact map:', err);
    return null;
  }
}


