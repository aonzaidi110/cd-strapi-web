import { strapiApi } from '../strapi';
import { QuoteContactInfo, StrapiQuoteContactInfo, transformStrapiQuoteContactInfo } from '../types/quote-contact-info';

export async function getQuoteContactInfo(): Promise<QuoteContactInfo | null> {
  try {
    const res = await strapiApi<{ data: StrapiQuoteContactInfo }>(`/api/quote-contact-info`);
    if (!res?.data) return null;
    return transformStrapiQuoteContactInfo(res.data);
  } catch (err) {
    console.error('Failed to fetch quote contact info:', err);
    return null;
  }
}
