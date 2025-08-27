/**
 * Test API Route for Basic Featured Work (without displayOrder)
 */

import { NextResponse } from 'next/server';
import { strapiApi } from '@/lib/strapi';

export async function GET() {
  try {
    // Test basic featured-works call without sorting
    const response = await strapiApi('/api/featured-works?populate=*');
    
    return NextResponse.json({
      success: true,
      message: 'Basic featured work test successful',
      data: response,
      count: response?.data?.length || 0,
    });
  } catch (error) {
    console.error('Basic featured work test failed:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Basic featured work test failed',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
