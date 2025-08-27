/**
 * Debug API Route to test Featured Work API calls
 */

import { NextResponse } from 'next/server';
import { strapiApi } from '@/lib/strapi';

export async function GET() {
  const results: any = {};

  try {
    // Test 1: Basic featured-works endpoint
    try {
      results.basicCall = await strapiApi('/api/featured-works');
    } catch (error) {
      results.basicCall = { error: error instanceof Error ? error.message : 'Unknown error' };
    }

    // Test 2: With populate
    try {
      results.withPopulate = await strapiApi('/api/featured-works?populate=*');
    } catch (error) {
      results.withPopulate = { error: error instanceof Error ? error.message : 'Unknown error' };
    }

    // Test 3: With sorting
    try {
      results.withSorting = await strapiApi('/api/featured-works?populate=*&sort=displayOrder:asc,createdAt:desc');
    } catch (error) {
      results.withSorting = { error: error instanceof Error ? error.message : 'Unknown error' };
    }

    // Test 4: Check if content type exists
    try {
      results.contentTypes = await strapiApi('/api/content-type-builder/content-types');
    } catch (error) {
      results.contentTypes = { error: error instanceof Error ? error.message : 'Unknown error' };
    }

    return NextResponse.json({
      success: true,
      message: 'Featured Work API tests completed',
      results,
      strapiUrl: process.env.NEXT_PUBLIC_STRAPI_URL,
      hasApiToken: !!process.env.STRAPI_API_TOKEN,
    });
  } catch (error) {
    console.error('Featured Work API test failed:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to test Featured Work API',
        error: error instanceof Error ? error.message : 'Unknown error',
        results,
        strapiUrl: process.env.NEXT_PUBLIC_STRAPI_URL,
        hasApiToken: !!process.env.STRAPI_API_TOKEN,
      },
      { status: 500 }
    );
  }
}
