import { strapiApi } from '../strapi';
import { ContactBusinessHours, StrapiContactBusinessHours, transformStrapiContactBusinessHours } from '../types/contact-business-hours';

export async function getContactBusinessHours(): Promise<ContactBusinessHours | null> {
  try {
    const res = await strapiApi<{ data: StrapiContactBusinessHours }>(`/api/contact-business-hours`);
    if (!res?.data) return null;
    return transformStrapiContactBusinessHours(res.data);
  } catch (err) {
    console.error('Failed to fetch contact business hours:', err);
    return null;
  }
}
