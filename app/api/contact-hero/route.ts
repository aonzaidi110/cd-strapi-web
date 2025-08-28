import { NextResponse } from 'next/server'
import { getContactHero } from '@/lib/api/contact-hero'

export async function GET() {
  try {
    const data = await getContactHero()
    return NextResponse.json({ success: true, data })
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Unknown error' }, { status: 500 })
  }
}
