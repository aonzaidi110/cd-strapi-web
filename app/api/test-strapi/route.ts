/**
 * API Route to test Strapi connection and authentication
 */

import { NextResponse } from 'next/server';
import { strapiApi } from '@/lib/strapi';

export async function GET() {
  try {
    // Test basic connection to Strapi
    const healthCheck = await strapiApi('/api/products?pagination[pageSize]=1');
    
    return NextResponse.json({
      success: true,
      message: 'Successfully connected to Strapi',
      data: {
        productsCount: healthCheck.meta?.pagination?.total || 0,
        strapiUrl: process.env.NEXT_PUBLIC_STRAPI_URL,
        hasApiToken: !!process.env.STRAPI_API_TOKEN,
      },
    });
  } catch (error) {
    console.error('Strapi connection test failed:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to connect to Strapi',
        error: error instanceof Error ? error.message : 'Unknown error',
        data: {
          strapiUrl: process.env.NEXT_PUBLIC_STRAPI_URL,
          hasApiToken: !!process.env.STRAPI_API_TOKEN,
        },
      },
      { status: 500 }
    );
  }
}
