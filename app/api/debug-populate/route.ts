/**
 * Debug API Route to test different populate syntaxes
 */

import { NextResponse } from 'next/server';
import { strapiApi } from '@/lib/strapi';

export async function GET() {
  const results: any = {};

  try {
    // Test 1: No populate
    try {
      results.noPopulate = await strapiApi('/api/products');
    } catch (error) {
      results.noPopulate = { error: error instanceof Error ? error.message : 'Unknown error' };
    }

    // Test 2: Populate all with *
    try {
      results.populateAll = await strapiApi('/api/products?populate=*');
    } catch (error) {
      results.populateAll = { error: error instanceof Error ? error.message : 'Unknown error' };
    }

    // Test 3: Populate specific fields (current approach)
    try {
      results.populateSpecific = await strapiApi('/api/products?populate[icon]=*&populate[heroImages]=*');
    } catch (error) {
      results.populateSpecific = { error: error instanceof Error ? error.message : 'Unknown error' };
    }

    // Test 4: Deep populate
    try {
      results.populateDeep = await strapiApi('/api/products?populate=deep');
    } catch (error) {
      results.populateDeep = { error: error instanceof Error ? error.message : 'Unknown error' };
    }

    return NextResponse.json({
      success: true,
      message: 'Populate syntax tests completed',
      results,
    });
  } catch (error) {
    console.error('Populate test failed:', error);
    
    return NextResponse.json(
      {
        success: false,
        message: 'Failed to test populate syntaxes',
        error: error instanceof Error ? error.message : 'Unknown error',
        results,
      },
      { status: 500 }
    );
  }
}
