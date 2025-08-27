/**
 * Debug API Route to inspect raw Strapi response
 */

import { NextResponse } from 'next/server';
import { strapiApi } from '@/lib/strapi';

export async function GET() {
  try {
    // Get raw response from Strapi (populate all relations)
    const rawResponse = await strapiApi('/api/products?populate=*');
    
    return NextResponse.json({
      success: true,
      message: 'Raw Strapi response',
      data: rawResponse,
    });
  } catch (error) {
    console.error('Debug Strapi error:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch raw Strapi data',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
