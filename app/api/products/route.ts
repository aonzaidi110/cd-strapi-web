/**
 * API Route for Products - Server-side proxy to Strapi with authentication
 */

import { NextRequest, NextResponse } from 'next/server';
import { getProducts } from '@/lib/api/products';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Parse query parameters
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!) : undefined;
    const pageSize = searchParams.get('pageSize') ? parseInt(searchParams.get('pageSize')!) : undefined;
    const sort = searchParams.get('sort') || undefined;
    
    // Parse filters (simple implementation)
    const filters: Record<string, any> = {};
    searchParams.forEach((value, key) => {
      if (key.startsWith('filter_')) {
        const filterKey = key.replace('filter_', '');
        filters[filterKey] = value;
      }
    });
    
    const result = await getProducts({
      page,
      pageSize,
      sort,
      filters: Object.keys(filters).length > 0 ? filters : undefined,
    });

    return NextResponse.json({
      success: true,
      data: result.products || [],
      pagination: result.pagination || { page: 1, pageSize: 25, pageCount: 1, total: 0 },
    });
  } catch (error) {
    console.error('Products API error:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch products',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
