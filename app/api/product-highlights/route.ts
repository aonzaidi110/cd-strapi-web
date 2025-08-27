/**
 * API Route for Product Highlights - Server-side proxy to Strapi with authentication
 */

import { NextRequest, NextResponse } from 'next/server';
import { getProductHighlights } from '@/lib/api/product-highlights';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse query parameters
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!) : undefined;
    const pageSize = searchParams.get('pageSize') ? parseInt(searchParams.get('pageSize')!) : undefined;
    const sort = searchParams.get('sort') || undefined;
    
    const result = await getProductHighlights({
      page,
      pageSize,
      sort,
    });
    
    return NextResponse.json({
      success: true,
      data: result.highlights,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error('Product Highlights API error:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch product highlights',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
