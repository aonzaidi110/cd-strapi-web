/**
 * Landing Hero API Functions for Strapi Integration
 */

import { strapiApi, strapiApiClient } from '../strapi';
import { 
  StrapiLandingHeroResponse, 
  LandingHero, 
  transformStrapiLandingHero 
} from '../types/landing-hero';

/**
 * Fetch landing hero (server-side with authentication)
 */
export async function getLandingHero(): Promise<LandingHero | null> {
  try {
    const endpoint = '/api/landing-hero?populate=*';
    const response: StrapiLandingHeroResponse = await strapiApi(endpoint);
    
    if (!response || !response.data) {
      return null;
    }
    
    return transformStrapiLandingHero(response.data);
  } catch (error) {
    console.error('Error fetching landing hero:', error);
    return null;
  }
}

/**
 * Fetch landing hero for client-side (public endpoint, no authentication)
 */
export async function getLandingHeroClient(): Promise<LandingHero | null> {
  try {
    const endpoint = '/api/landing-hero?populate=*';
    const response: StrapiLandingHeroResponse = await strapiApiClient(endpoint);
    
    if (!response || !response.data) {
      return null;
    }
    
    return transformStrapiLandingHero(response.data);
  } catch (error) {
    console.error('Error fetching landing hero (client):', error);
    return null;
  }
}
