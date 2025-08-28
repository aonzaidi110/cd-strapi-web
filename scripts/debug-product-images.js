/**
 * Debug script to test Strapi product API and see image data structure
 * Run with: node scripts/debug-product-images.js
 */

const STRAPI_URL = process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337';

async function debugProductImages() {
  try {
    console.log('🔍 Testing Strapi API for product images...');
    console.log('📍 Strapi URL:', STRAPI_URL);
    
    // Test 1: Get product categories
    console.log('\n📁 Testing product categories...');
    const categoriesResponse = await fetch(`${STRAPI_URL}/api/product-categories?populate=*`);
    const categoriesData = await categoriesResponse.json();
    
    console.log('✅ Categories response status:', categoriesResponse.status);
    console.log('📊 Categories found:', categoriesData.data?.length || 0);
    
    if (categoriesData.data && categoriesData.data.length > 0) {
      const firstCategory = categoriesData.data[0];
      console.log('📁 First category:', {
        id: firstCategory.id,
        name: firstCategory.name,
        hasProducts: !!firstCategory.products,
        productCount: firstCategory.products?.length || 0
      });
      
      // Test 2: Get products for first category
      if (firstCategory.products && firstCategory.products.length > 0) {
        console.log('\n📦 Testing products in first category...');
        const firstProduct = firstCategory.products[0];
        console.log('📦 First product:', {
          id: firstProduct.id,
          title: firstProduct.title,
          hasImage: !!firstProduct.image,
          imageData: firstProduct.image ? {
            url: firstProduct.image.url,
            alt: firstProduct.image.alternativeText,
            width: firstProduct.image.width,
            height: firstProduct.image.height,
            formats: firstProduct.image.formats ? Object.keys(firstProduct.image.formats) : 'No formats'
          } : 'No image'
        });
        
        // Test 3: Try to access the image URL directly
        if (firstProduct.image?.url) {
          console.log('\n🖼️ Testing image URL access...');
          const imageUrl = firstProduct.image.url.startsWith('http') 
            ? firstProduct.image.url 
            : `${STRAPI_URL}${firstProduct.image.url}`;
          
          console.log('🖼️ Full image URL:', imageUrl);
          
          try {
            const imageResponse = await fetch(imageUrl);
            console.log('✅ Image response status:', imageResponse.status);
            console.log('✅ Image response headers:', {
              'content-type': imageResponse.headers.get('content-type'),
              'content-length': imageResponse.headers.get('content-length')
            });
          } catch (imageError) {
            console.error('❌ Failed to fetch image:', imageError.message);
          }
        }
      }
    }
    
    // Test 4: Get products directly
    console.log('\n📦 Testing products API directly...');
    const productsResponse = await fetch(`${STRAPI_URL}/api/products?populate=*`);
    const productsData = await productsResponse.json();
    
    console.log('✅ Products response status:', productsResponse.status);
    console.log('📊 Products found:', productsData.data?.length || 0);
    
    if (productsData.data && productsData.data.length > 0) {
      const firstProduct = productsData.data[0];
      console.log('📦 First product from products API:', {
        id: firstProduct.id,
        title: firstProduct.title,
        hasImage: !!firstProduct.image,
        imageData: firstProduct.image ? {
          url: firstProduct.image.url,
          alt: firstProduct.image.alternativeText,
          width: firstProduct.image.width,
          height: firstProduct.image.height
        } : 'No image'
      });
    }
    
  } catch (error) {
    console.error('❌ Error debugging product images:', error);
  }
}

// Run the debug function
debugProductImages();
