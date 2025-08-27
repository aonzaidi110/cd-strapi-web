/**
 * API Route for Featured Work - Server-side proxy to Strapi with authentication
 */

import { NextRequest, NextResponse } from 'next/server';
import { getFeaturedWorks } from '@/lib/api/featured-work';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse query parameters
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!) : undefined;
    const pageSize = searchParams.get('pageSize') ? parseInt(searchParams.get('pageSize')!) : undefined;
    const sort = searchParams.get('sort') || undefined;
    
    const result = await getFeaturedWorks({
      page,
      pageSize,
      sort,
    });
    
    return NextResponse.json({
      success: true,
      data: result.works,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error('Featured Work API error:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch featured work',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
