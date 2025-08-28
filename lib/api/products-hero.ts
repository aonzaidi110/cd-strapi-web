import { strapiApi } from '../strapi';
import { ProductsHero, StrapiProductsHero, transformStrapiProductsHero } from '../types/products-hero';

export async function getProductsHero(): Promise<ProductsHero | null> {
  try {
    const res = await strapiApi<{ data: StrapiProductsHero }>(`/api/products-hero?populate=*`);
    if (!res?.data) return null;
    return transformStrapiProductsHero(res.data);
  } catch (err) {
    console.error('Failed to fetch products hero:', err);
    return null;
  }
}
