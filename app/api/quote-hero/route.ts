import { NextResponse } from 'next/server'
import { getQuoteHero } from '@/lib/api/quote-hero'

export async function GET() {
  try {
    const data = await getQuoteHero()
    return NextResponse.json({ success: true, data })
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Unknown error' }, { status: 500 })
  }
}
