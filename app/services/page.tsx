import { Suspense } from 'react'
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { getServiceCategories } from "@/lib/api/services"
import DynamicServicesContent from "@/components/services/DynamicServicesContent"
import { getServicesHero } from "@/lib/api/services-hero"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

// Loading component for services
function ServicesLoading() {
  return (
    <main className="py-16 md:py-24">
      <div className="container mx-auto px-4 md:px-6">
        {Array.from({ length: 3 }).map((_, categoryIndex) => (
          <section key={categoryIndex} className="mb-16 md:mb-20">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12">
              <div className="mb-4 md:mb-0">
                <div className="flex items-center mb-3">
                  <div className="w-8 h-8 md:w-10 md:h-10 bg-gray-200 rounded mr-3 animate-pulse"></div>
                  <div className="h-8 w-64 bg-gray-200 rounded animate-pulse"></div>
                </div>
                <div className="h-5 w-96 bg-gray-200 rounded animate-pulse"></div>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
              {Array.from({ length: 4 }).map((_, serviceIndex) => (
                <div key={serviceIndex} className="bg-white shadow-lg border rounded-lg overflow-hidden">
                  <div className="w-full h-48 bg-gray-200 animate-pulse"></div>
                  <div className="p-6">
                    <div className="h-6 w-3/4 bg-gray-200 rounded mb-3 animate-pulse"></div>
                    <div className="space-y-2 mb-4">
                      <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-4 w-5/6 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                    <div className="h-10 w-full bg-gray-200 rounded animate-pulse"></div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </main>
  )
}

// Server component to fetch services data
async function ServicesContent() {
  try {
    console.log('🔄 Fetching service categories...')
    const { categories } = await getServiceCategories({ pageSize: 20 })
    console.log('✅ Service categories fetched:', categories?.length || 0, 'items')

    if (categories && categories.length > 0) {
      return <DynamicServicesContent serviceCategories={categories} />
    } else {
      console.log('⚠️ No service categories found, using static fallback')
      return (
        <div className="py-16 md:py-24">
          <div className="container mx-auto px-4 md:px-6 text-center">
            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-8 max-w-2xl mx-auto">
              <h3 className="text-xl font-semibold text-yellow-800 mb-4">No Services Data Found</h3>
              <p className="text-yellow-700 mb-6">
                No service categories were found in Strapi. Please set up your service content types and add some data.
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
    console.error('❌ Failed to load service categories data:', error)
    console.log('🔄 Falling back to error display')

    return (
      <div className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <div className="bg-red-50 border border-red-200 rounded-lg p-8 max-w-2xl mx-auto">
            <h3 className="text-xl font-semibold text-red-800 mb-4">Error Loading Services</h3>
            <p className="text-red-700 mb-4">
              Failed to connect to Strapi or load service data.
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

export default async function ServicesPage() {
  const hero = await getServicesHero()

  return (
    <div className="bg-printibay-gray-soft min-h-screen">
      {/* Hero Section */}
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
                <BreadcrumbPage>Our Services</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-printibay-charcoal mb-6">
            {hero?.title || 'Our Comprehensive Services'}
          </h1>
          <p className="font-body text-lg md:text-xl text-printibay-charcoal/80 max-w-3xl mx-auto mb-8">
            {hero?.subtitle || 'Creative Design offers a full spectrum of printing, branding, and fabrication services to meet the diverse\n            needs of businesses across Saudi Arabia. Discover how we can bring your vision to life.'}
          </p>
          <div className="relative w-full max-w-4xl h-64 md:h-80 mx-auto rounded-xl overflow-hidden shadow-xl border border-printibay-gray-medium/20">
            <Image
              src={hero?.bannerImage?.url ? (hero.bannerImage.url.startsWith('http') ? hero.bannerImage.url : `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${hero.bannerImage.url}`) : "/placeholder.svg?width=1000&height=400"}
              alt={hero?.bannerImage?.alt || "Creative Design Services Overview"}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Dynamic Services Content */}
      <Suspense fallback={<ServicesLoading />}>
        <ServicesContent />
      </Suspense>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-printibay-white border-t border-printibay-gray-medium/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Sparkles className="w-12 h-12 text-printibay-orange mx-auto mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-printibay-charcoal mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-lg text-printibay-charcoal/80 max-w-xl mx-auto mb-10">
            Let our experts help you choose the perfect solution for your needs. Contact us today for a personalized
            consultation and quote.
          </p>
          <Button size="lg" variant="default" className="px-10 py-4 text-base" asChild>
            <Link href="/quote">
              Get a Free Quote
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
    </div>
  )
}
