/**
 * Test Script for Gallery API Endpoints
 * Run with: node scripts/test-gallery-api.js
 * 
 * This script tests all Gallery API endpoints to ensure they're working correctly
 */

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

// Helper function to make API calls
async function testApiCall(endpoint, description) {
  console.log(`\n🧪 Testing: ${description}`);
  console.log(`   Endpoint: ${STRAPI_URL}${endpoint}`);
  
  try {
    const response = await fetch(`${STRAPI_URL}${endpoint}`);
    
    if (!response.ok) {
      throw new Error(`HTTP ${response.status}: ${response.statusText}`);
    }
    
    const data = await response.json();
    console.log(`   ✅ Success: Received ${Array.isArray(data.data) ? data.data.length : 'single'} item(s)`);
    
    // Log sample data structure for the first item
    if (data.data) {
      const firstItem = Array.isArray(data.data) ? data.data[0] : data.data;
      if (firstItem) {
        console.log(`   📋 Sample data structure:`);
        console.log(`      - ID: ${firstItem.id}`);
        console.log(`      - Type: ${firstItem.attributes ? 'Strapi v4 format' : 'Unknown format'}`);
        if (firstItem.attributes) {
          const attrs = firstItem.attributes;
          console.log(`      - Title: ${attrs.title || 'N/A'}`);
          console.log(`      - Slug: ${attrs.slug || 'N/A'}`);
          if (attrs.category) {
            console.log(`      - Category: ${attrs.category?.data?.attributes?.name || 'N/A'}`);
          }
          if (attrs.image) {
            console.log(`      - Image: ${attrs.image?.data?.attributes?.url ? '✅ Present' : '❌ Missing'}`);
          }
        } else {
          // Handle different Strapi response formats
          console.log(`      - Raw item keys: ${Object.keys(firstItem).join(', ')}`);
        }
      }
    }
    
    return data;
  } catch (error) {
    console.log(`   ❌ Failed: ${error.message}`);
    return null;
  }
}

async function runTests() {
  console.log('🚀 Starting Gallery API Tests...');
  console.log(`🔗 Strapi URL: ${STRAPI_URL}`);

  // Test 1: Get all galleries with full population
  await testApiCall('/api/galleries?populate=*', 'Get all gallery items');

  // Test 2: Get gallery categories
  await testApiCall('/api/gallery-categories?populate=*&sort=name:asc', 'Get all gallery categories');

  // Test 3: Get galleries with pagination
  await testApiCall('/api/galleries?populate=*&pagination[page]=1&pagination[pageSize]=5', 'Get galleries with pagination');

  // Test 4: Get galleries sorted by date
  await testApiCall('/api/galleries?populate=*&sort[0]=date:desc&sort[1]=createdAt:desc', 'Get galleries sorted by date');

  // Test 5: Search for a specific gallery by title (if any exist)
  await testApiCall('/api/galleries?populate=*&filters[title][$containsi]=test', 'Search galleries by title');

  // Test 6: Get galleries by category (example with first category if exists)
  const categoriesData = await testApiCall('/api/gallery-categories', 'Get categories for filtering test');
  if (categoriesData?.data?.[0]?.attributes?.slug) {
    const firstCategorySlug = categoriesData.data[0].attributes.slug;
    await testApiCall(`/api/galleries?populate=*&filters[category][slug][$eq]=${firstCategorySlug}`, `Get galleries by category: ${firstCategorySlug}`);
  } else {
    console.log('   ⚠️ Skipping category filter test - no slug found in category data');
  }

  // Test 7: Test specific gallery by slug (if any exist)
  const galleriesData = await testApiCall('/api/galleries?fields[0]=slug&pagination[pageSize]=1', 'Get gallery slugs for individual testing');
  if (galleriesData?.data?.[0]?.attributes?.slug) {
    const firstSlug = galleriesData.data[0].attributes.slug;
    await testApiCall(`/api/galleries?populate=*&filters[slug][$eq]=${firstSlug}`, `Get gallery by slug: ${firstSlug}`);
  } else {
    console.log('   ⚠️ Skipping slug filter test - no slug found in gallery data');
    console.log('   💡 Make sure your Gallery collection has a "slug" field (UID type)');
  }

  console.log('\n🏁 Gallery API Tests Complete!');
  console.log('\n📚 Next Steps:');
  console.log('   1. Ensure your Strapi server is running');
  console.log('   2. Create Gallery and Gallery Category collection types in Strapi');
  console.log('   3. Add some sample data');
  console.log('   4. Set NEXT_PUBLIC_STRAPI_URL in your .env.local file');
  console.log('   5. Run your Next.js application');
}

// Run the tests
runTests().catch(console.error);
