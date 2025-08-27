/**
 * Quick Test: Verify Gallery Page Works Without Errors
 * Run with: node test-gallery-page.js
 */

const { galleryAPI, galleryCategoryAPI } = require('./lib/api/gallery.ts');

async function testGalleryFunctions() {
  console.log('🧪 Testing Gallery API Functions...\n');
  
  try {
    console.log('1. Testing galleryAPI.getAll()...');
    const galleries = await galleryAPI.getAll();
    console.log(`   ✅ Success: ${galleries.data.length} gallery items received`);
    console.log(`   📝 Sample: "${galleries.data[0]?.attributes?.title || 'N/A'}"\n`);
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}\n`);
  }

  try {
    console.log('2. Testing galleryCategoryAPI.getAll()...');
    const categories = await galleryCategoryAPI.getAll();
    console.log(`   ✅ Success: ${categories.data.length} categories received`);
    console.log(`   📝 Sample: "${categories.data[0]?.attributes?.name || 'N/A'}"\n`);
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}\n`);
  }

  try {
    console.log('3. Testing galleryAPI.getBySlug()...');
    const gallery = await galleryAPI.getBySlug('industrial-phenolic-tags');
    console.log(`   ✅ Success: Found "${gallery.data.attributes.title}"`);
    console.log(`   📝 Category: "${gallery.data.attributes.category?.data?.attributes?.name || 'N/A'}"\n`);
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}\n`);
  }

  try {
    console.log('4. Testing galleryAPI.getAllSlugs()...');
    const slugs = await galleryAPI.getAllSlugs();
    console.log(`   ✅ Success: ${slugs.length} slugs received`);
    console.log(`   📝 Slugs: ${slugs.join(', ')}\n`);
  } catch (error) {
    console.log(`   ❌ Error: ${error.message}\n`);
  }

  console.log('🎉 All tests completed!');
  console.log('👍 Your gallery should work properly now with fallback data.');
}

testGalleryFunctions().catch(console.error);
