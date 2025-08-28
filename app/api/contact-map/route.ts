import { NextResponse } from 'next/server';
import { getContactMap } from '@/lib/api/contact-map';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const data = await getContactMap();
    return NextResponse.json({ success: true, data });
  } catch (err: any) {
    return NextResponse.json({ success: false, error: err?.message || 'Failed to load contact map' }, { status: 500 });
  }
}


