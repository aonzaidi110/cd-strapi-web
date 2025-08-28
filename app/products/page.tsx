import { Suspense } from 'react'
import Image from "next/image"
import Link from "next/link"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { getProductCategories } from "@/lib/api/product-catalog"
import DynamicProductsContent from "@/components/products/DynamicProductsContent"
import { getProductsHero } from "@/lib/api/products-hero"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

// Loading component for products
function ProductsLoading() {
  return (
    <div className="container mx-auto px-4 md:px-6 py-8">
      <main className="space-y-12">
        {Array.from({ length: 2 }).map((_, catIndex) => (
          <section key={`skel-cat-${catIndex}`}>
            <div className="h-8 w-1/2 mb-4 bg-gray-200 rounded animate-pulse" />
            <div className="w-full h-40 md:h-56 bg-gray-200 rounded-xl mb-6 animate-pulse" />
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {Array.from({ length: 4 }).map((_, prodIndex) => (
                <div key={`skel-prod-${catIndex}-${prodIndex}`} className="bg-white p-3.5 rounded-xl shadow-sm border border-gray-200 flex flex-col group overflow-hidden">
                  <div className="w-full aspect-[4/3] bg-gray-200 rounded-lg mb-3 animate-pulse" />
                  <div className="h-5 w-3/4 mb-2 bg-gray-200 rounded animate-pulse" />
                  <div className="h-9 w-full mt-auto bg-gray-200 rounded-md animate-pulse" />
                </div>
              ))}
            </div>
          </section>
        ))}
      </main>
    </div>
  )
}

// Server component to fetch products data
async function ProductsContent() {
  try {
    console.log('🔄 Fetching product categories...')
    const { categories } = await getProductCategories({ pageSize: 20 })
    console.log('✅ Product categories fetched:', categories?.length || 0, 'items')

    if (categories && categories.length > 0) {
      return <DynamicProductsContent productCategories={categories} />
    } else {
      console.log('⚠️ No product categories found, using static fallback')
      return (
        <div className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-yellow-800 mb-4">No Products Data Found</h3>
              <p className="text-yellow-700 mb-6">
                No product categories were found in Strapi. Please set up your product content types and add some data.
              </p>
              <div className="flex gap-3 justify-center">
                <Button asChild variant="default">
                  <a href="http://localhost:1337/admin" target="_blank" rel="noopener noreferrer">
                    Open Strapi Admin
                  </a>
                </Button>
              </div>
            </div>
          </div>
        </div>
      )
    }
  } catch (error) {
    console.error('❌ Failed to load product categories data:', error)
    console.log('🔄 Falling back to error display')

    return (
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-red-800 mb-4">Error Loading Products</h3>
            <p className="text-red-700 mb-4">
              Failed to connect to Strapi or load product data.
            </p>
            <p className="text-red-600 text-sm mb-6">
              Error: {error instanceof Error ? error.message : 'Unknown error'}
            </p>
            <div className="flex gap-3 justify-center">
              <Button asChild variant="default">
                <a href="http://localhost:1337/admin" target="_blank" rel="noopener noreferrer">
                  Open Strapi Admin
                </a>
              </Button>
            </div>
          </div>
        </div>
      </div>
    )
  }
}

export default async function ProductsPage() {
  const hero = await getProductsHero()

  return (
    <div className="bg-printibay-gray-soft min-h-screen">
      <section className="relative bg-printibay-white pt-12 pb-16 md:pt-16 md:pb-24 border-b border-printibay-gray-medium/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Breadcrumb className="justify-center mb-4 md:mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Products</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-printibay-charcoal mb-6">
            {hero?.title || 'Our Product Catalog'}
          </h1>
          <p className="font-body text-lg md:text-xl text-printibay-charcoal/80 max-w-3xl mx-auto mb-8">
            {hero?.subtitle || 'Explore our comprehensive range of custom products and services designed to elevate your brand and meet your business needs.'}
          </p>
          <div className="relative w-full max-w-4xl h-64 md:h-80 mx-auto rounded-xl overflow-hidden shadow-xl border border-printibay-gray-medium/20">
            <Image
              src={hero?.bannerImage?.url ? (hero.bannerImage.url.startsWith('http') ? hero.bannerImage.url : `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${hero.bannerImage.url}`) : "/placeholder.svg?width=1000&height=400"}
              alt={hero?.bannerImage?.alt || "Creative Design Products Overview"}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </section>

      <Suspense fallback={<ProductsLoading />}>
        <ProductsContent />
      </Suspense>
    </div>
  )
}