import { Suspense } from 'react'
import Hero from "@/components/landing/Hero"
import DynamicHero from "@/components/landing/DynamicHero"
import ServicesOverview from "@/components/landing/ServicesOverview"
import IndustriesServed from "@/components/landing/IndustriesServed"
import FeaturedWork from "@/components/landing/FeaturedWork"
import DynamicFeaturedWork from "@/components/landing/DynamicFeaturedWork"
import WhyChooseUs from "@/components/landing/WhyChooseUs"
import ProductHighlights from "@/components/landing/ProductHighlights"
import DynamicProductHighlights from "@/components/landing/DynamicProductHighlights"
import ClientTestimonials from "@/components/landing/ClientTestimonials"
import DynamicClientTestimonials from "@/components/landing/DynamicClientTestimonials"
import GetAQuoteCTA from "@/components/landing/GetAQuoteCTA"
import { getLandingHero } from "@/lib/api/landing-hero"
import { getFeaturedWorks } from "@/lib/api/featured-work"
import { getProductHighlights } from "@/lib/api/product-highlights"
import { getClientTestimonials } from "@/lib/api/client-testimonials"

// Force dynamic rendering
export const dynamic = 'force-dynamic'

// Loading component for hero
function HeroLoading() {
  return (
    <section className="w-full bg-printibay-gray-soft overflow-hidden section-padding min-h-[calc(90vh-4rem)] md:min-h-[calc(90vh-5rem)] flex items-center">
      <div className="container">
        <div className="grid lg:grid-cols-2 items-center gap-12 md:gap-16">
          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            <div className="h-32 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-20 bg-gray-200 rounded animate-pulse"></div>
            <div className="flex gap-4">
              <div className="h-12 w-32 bg-gray-200 rounded animate-pulse"></div>
              <div className="h-12 w-32 bg-gray-200 rounded animate-pulse"></div>
            </div>
          </div>
          <div className="h-[400px] bg-gray-200 rounded animate-pulse"></div>
        </div>
      </div>
    </section>
  )
}

// Server component to fetch hero data
async function HeroSection() {
  try {
    const heroData = await getLandingHero()
    return <DynamicHero heroData={heroData} />
  } catch (error) {
    console.error('Failed to load hero data, falling back to static hero:', error)
    return <Hero />
  }
}

// Loading component for featured work
function FeaturedWorkLoading() {
  return (
    <section className="section-padding bg-printibay-gray-soft/50 overflow-hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-10">
          <div>
            <div className="h-10 w-96 mb-2 bg-gray-200 rounded animate-pulse"></div>
            <div className="h-5 w-[500px] bg-gray-200 rounded animate-pulse"></div>
          </div>
          <div className="hidden md:flex items-center gap-2 mt-4 md:mt-0">
            <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse"></div>
            <div className="h-10 w-10 bg-gray-200 rounded-full animate-pulse"></div>
          </div>
        </div>
        <div className="flex touch-pan-y -ml-4">
          {Array.from({ length: 4 }).map((_, index) => (
            <div
              key={index}
              className="flex-[0_0_90%] sm:flex-[0_0_50%] md:flex-[0_0_40%] lg:flex-[0_0_33.33%] xl:flex-[0_0_25%] pl-4"
            >
              <div className="bg-white/50 rounded-lg overflow-hidden shadow-sm">
                <div className="w-full aspect-[4/3] bg-gray-200 animate-pulse"></div>
                <div className="p-4 space-y-2">
                  <div className="h-4 w-1/3 bg-gray-200 rounded-full animate-pulse"></div>
                  <div className="h-5 w-3/4 bg-gray-200 rounded animate-pulse"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Server component to fetch featured work data
async function FeaturedWorkSection() {
  try {
    console.log('🔄 Fetching featured works...')
    const { works } = await getFeaturedWorks({ pageSize: 12 })
    console.log('✅ Featured works fetched:', works?.length || 0, 'items')

    if (works && works.length > 0) {
      console.log('📊 Using dynamic featured work with', works.length, 'items')
      return <DynamicFeaturedWork featuredWorks={works} />
    } else {
      console.log('⚠️ No featured works found, using static fallback')
      return <FeaturedWork />
    }
  } catch (error) {
    console.error('❌ Failed to load featured work data:', error)
    console.log('🔄 Falling back to static featured work')
    return <FeaturedWork />
  }
}

// Loading component for product highlights
function ProductHighlightsLoading() {
  return (
    <section className="section-padding bg-gray-900 text-printibay-white relative overflow-hidden">
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-br from-printibay-orange/10 to-transparent rounded-full blur-3xl opacity-50"></div>
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-tl from-printibay-charcoal/10 via-gray-800/10 to-transparent rounded-full blur-3xl opacity-50"></div>
      <div className="container relative z-10">
        <div className="h-10 w-3/5 md:w-2/5 mx-auto mb-4 bg-white/10 rounded animate-pulse"></div>
        <div className="h-5 w-4/5 md:w-3/5 mx-auto mb-10 md:mb-12 bg-white/10 rounded animate-pulse"></div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
          {Array.from({ length: 4 }).map((_, index) => (
            <div key={index} className="bg-white/5 backdrop-blur-md p-5 rounded-xl border border-white/10">
              <div className="w-full aspect-square bg-white/10 rounded-lg mb-4 animate-pulse"></div>
              <div className="h-6 w-3/4 mb-3 bg-white/10 rounded animate-pulse"></div>
              <div className="space-y-2.5 mb-4">
                <div className="h-3 w-full bg-white/10 rounded animate-pulse"></div>
                <div className="h-3 w-full bg-white/10 rounded animate-pulse"></div>
                <div className="h-3 w-5/6 bg-white/10 rounded animate-pulse"></div>
              </div>
              <div className="h-10 w-full mt-auto bg-white/10 rounded-md animate-pulse"></div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

// Server component to fetch product highlights data
async function ProductHighlightsSection() {
  try {
    console.log('🔄 Fetching product highlights...')
    const { highlights } = await getProductHighlights({ pageSize: 8 })
    console.log('✅ Product highlights fetched:', highlights?.length || 0, 'items')

    if (highlights && highlights.length > 0) {
      console.log('📊 Using dynamic product highlights with', highlights.length, 'items')
      return <DynamicProductHighlights productHighlights={highlights} />
    } else {
      console.log('⚠️ No product highlights found, using static fallback')
      return <ProductHighlights />
    }
  } catch (error) {
    console.error('❌ Failed to load product highlights data:', error)
    console.log('🔄 Falling back to static product highlights')
    return <ProductHighlights />
  }
}

// Loading component for client testimonials
function ClientTestimonialsLoading() {
  return (
    <section className="section-padding bg-gradient-to-br from-printibay-white via-printibay-gray-soft/40 to-printibay-white relative overflow-hidden">
      <div className="container">
        <div className="text-center mb-12 md:mb-16">
          <div className="h-10 w-3/5 md:w-2/5 mx-auto mb-4 bg-gray-200 rounded animate-pulse"></div>
          <div className="h-5 w-4/5 md:w-3/5 mx-auto bg-gray-200 rounded animate-pulse"></div>
        </div>
        <div className="relative">
          <div className="flex -ml-4">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4 py-2"
              >
                <div className="h-full bg-white/70 backdrop-blur-sm border border-gray-200 rounded-xl shadow-lg flex flex-col p-6 md:p-8">
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-gray-200 rounded-full mb-5 animate-pulse"></div>
                  <div className="space-y-3 mb-6 flex-grow">
                    <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-full bg-gray-200 rounded animate-pulse"></div>
                    <div className="h-4 w-5/6 bg-gray-200 rounded animate-pulse"></div>
                  </div>
                  <div className="flex items-center mt-auto pt-5 border-t border-gray-200">
                    <div className="w-12 h-12 md:w-14 md:h-14 bg-gray-200 rounded-full mr-4 animate-pulse"></div>
                    <div className="space-y-2">
                      <div className="h-5 w-36 bg-gray-200 rounded animate-pulse"></div>
                      <div className="h-4 w-28 bg-gray-200 rounded animate-pulse"></div>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

// Server component to fetch client testimonials data
async function ClientTestimonialsSection() {
  try {
    console.log('🔄 Fetching client testimonials...')
    const { testimonials } = await getClientTestimonials({ pageSize: 10 })
    console.log('✅ Client testimonials fetched:', testimonials?.length || 0, 'items')

    if (testimonials && testimonials.length > 0) {
      console.log('📊 Using dynamic client testimonials with', testimonials.length, 'items')
      return <DynamicClientTestimonials clientTestimonials={testimonials} />
    } else {
      console.log('⚠️ No client testimonials found, using static fallback')
      return <ClientTestimonials />
    }
  } catch (error) {
    console.error('❌ Failed to load client testimonials data:', error)
    console.log('🔄 Falling back to static client testimonials')
    return <ClientTestimonials />
  }
}

export default function CreativeDesignHomepage() {
  return (
    <>
      <Suspense fallback={<HeroLoading />}>
        <HeroSection />
      </Suspense>
      <ServicesOverview />
      <IndustriesServed />
      <Suspense fallback={<FeaturedWorkLoading />}>
        <FeaturedWorkSection />
      </Suspense>
      <WhyChooseUs />
      <Suspense fallback={<ProductHighlightsLoading />}>
        <ProductHighlightsSection />
      </Suspense>
      <Suspense fallback={<ClientTestimonialsLoading />}>
        <ClientTestimonialsSection />
      </Suspense>
      <GetAQuoteCTA />
    </>
  )
}
