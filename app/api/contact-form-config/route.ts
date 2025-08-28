import { NextResponse } from 'next/server'
import { getContactFormConfig } from '@/lib/api/contact-form-config'

export async function GET() {
  try {
    const data = await getContactFormConfig()
    return NextResponse.json({ success: true, data })
  } catch (e: any) {
    return NextResponse.json({ success: false, error: e?.message || 'Unknown error' }, { status: 500 })
  }
}
