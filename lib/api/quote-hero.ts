import { strapiApi } from '../strapi';
import { QuoteHero, StrapiQuoteHero, transformStrapiQuoteHero } from '../types/quote-hero';

export async function getQuoteHero(): Promise<QuoteHero | null> {
  try {
    const res = await strapiApi<{ data: StrapiQuoteHero }>(`/api/quote-hero?populate=*`);
    if (!res?.data) return null;
    return transformStrapiQuoteHero(res.data);
  } catch (err) {
    console.error('Failed to fetch quote hero:', err);
    return null;
  }
}
