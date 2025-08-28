import { NextResponse } from 'next/server'
import { getQuoteContactInfo } from '@/lib/api/quote-contact-info'

export async function GET() {
  try {
    const data = await getQuoteContactInfo()
    return NextResponse.json({ success: true, data })
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Unknown error' }, { status: 500 })
  }
}
