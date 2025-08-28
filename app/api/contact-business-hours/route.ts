import { NextResponse } from 'next/server'
import { getContactBusinessHours } from '@/lib/api/contact-business-hours'

export async function GET() {
  try {
    const data = await getContactBusinessHours()
    return NextResponse.json({ success: true, data })
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Unknown error' }, { status: 500 })
  }
}
