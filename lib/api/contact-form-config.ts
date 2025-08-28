import { strapiApi } from '../strapi';
import { ContactFormConfig, StrapiContactFormConfig, transformStrapiContactFormConfig } from '../types/contact-form-config';

export async function getContactFormConfig(): Promise<ContactFormConfig | null> {
  try {
    const res = await strapiApi<{ data: StrapiContactFormConfig }>(`/api/contact-form-config`);
    if (!res?.data) return null;
    return transformStrapiContactFormConfig(res.data);
  } catch (err) {
    console.error('Failed to fetch contact form config:', err);
    return null;
  }
}
