import { NextResponse } from 'next/server'
import { getProductsHero } from '@/lib/api/products-hero'

export async function GET() {
  try {
    const data = await getProductsHero()
    return NextResponse.json({ success: true, data })
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Unknown error' }, { status: 500 })
  }
}
