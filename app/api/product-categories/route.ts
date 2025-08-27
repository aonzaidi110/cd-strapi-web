import { NextRequest, NextResponse } from 'next/server'
import { getProductCategories } from '@/lib/api/product-catalog'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    
    const page = searchParams.get('page') ? parseInt(searchParams.get('page')!) : undefined
    const pageSize = searchParams.get('pageSize') ? parseInt(searchParams.get('pageSize')!) : undefined
    const sort = searchParams.get('sort') || undefined

    const result = await getProductCategories({
      page,
      pageSize,
      sort,
    })

    return NextResponse.json({
      success: true,
      data: result.categories,
      pagination: result.pagination,
    })
  } catch (error) {
    console.error('API Error - Product Categories:', error)
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch product categories',
        details: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    )
  }
}
