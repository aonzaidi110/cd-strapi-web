/**
 * API Route for Client Testimonials - Server-side proxy to Strapi with authentication
 */

import { NextRequest, NextResponse } from 'next/server';
import { getClientTestimonials } from '@/lib/api/client-testimonials';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse query parameters
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!) : undefined;
    const pageSize = searchParams.get('pageSize') ? parseInt(searchParams.get('pageSize')!) : undefined;
    const sort = searchParams.get('sort') || undefined;
    const featured = searchParams.get('featured') ? searchParams.get('featured') === 'true' : undefined;
    
    const result = await getClientTestimonials({
      page,
      pageSize,
      sort,
      featured,
    });
    
    return NextResponse.json({
      success: true,
      data: result.testimonials,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error('Client Testimonials API error:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch client testimonials',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
