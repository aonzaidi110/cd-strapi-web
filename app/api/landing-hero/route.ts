/**
 * API Route for Landing Hero - Server-side proxy to Strapi with authentication
 */

import { NextResponse } from 'next/server';
import { getLandingHero } from '@/lib/api/landing-hero';

export async function GET() {
  try {
    const heroData = await getLandingHero();
    
    return NextResponse.json({
      success: true,
      data: heroData,
    });
  } catch (error) {
    console.error('Landing Hero API error:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to fetch landing hero',
        error: error instanceof Error ? error.message : 'Unknown error',
      },
      { status: 500 }
    );
  }
}
