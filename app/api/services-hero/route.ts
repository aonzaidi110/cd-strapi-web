import { NextResponse } from 'next/server'
import { getServicesHero } from '@/lib/api/services-hero'

export async function GET() {
  try {
    const data = await getServicesHero()
    return NextResponse.json({ success: true, data })
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Unknown error' }, { status: 500 })
  }
}
