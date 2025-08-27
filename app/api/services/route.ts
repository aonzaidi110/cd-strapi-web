/**
 * API Route for Services - Server-side proxy to Strapi with authentication
 */

import { NextRequest, NextResponse } from 'next/server';
import { getServiceCategories, getServices } from '@/lib/api/services';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);

    // Parse query parameters
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!) : undefined;
    const pageSize = searchParams.get('pageSize') ? parseInt(searchParams.get('pageSize')!) : undefined;
    const sort = searchParams.get('sort') || undefined;
    const categoryId = searchParams.get('categoryId') ? parseInt(searchParams.get('categoryId')!) : undefined;

    // If categoryId is provided, fetch services for that category
    if (categoryId) {
      const result = await getServices({
        page,
        pageSize,
        sort,
        categoryId,
      });

      return NextResponse.json({
        success: true,
        data: result.services,
        pagination: result.pagination,
      });
    }

    // Otherwise, fetch service categories
    const result = await getServiceCategories({
      page,
      pageSize,
      sort,
    });

    return NextResponse.json({
      success: true,
      data: result.categories,
      pagination: result.pagination,
    });
  } catch (error) {
    console.error('Services API error:', error);

    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch services',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
