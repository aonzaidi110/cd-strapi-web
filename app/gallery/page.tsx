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
// Production API with Strapi v5 support
import { galleryAPI, galleryCategoryAPI, getStrapiMediaURL } from '@/lib/api/gallery-production'
import type { Gallery, GalleryCategory } from '@/lib/types/gallery'
import { GalleryContentV5 } from '@/components/gallery/GalleryContentV5'

interface GalleryPageProps {
  searchParams: Promise<{ category?: string }>
}

/**
 * Server Component: Fetch gallery data from Strapi
 * Fallback handling is done in the API layer
 */
async function getGalleryData() {
  const [galleriesResponse, categoriesResponse] = await Promise.all([
    galleryAPI.getAll({
      pagination: { pageSize: 50 }, // Adjust based on your needs
    }),
    galleryCategoryAPI.getAll(),
  ])

  return {
    galleries: galleriesResponse.data,
    categories: categoriesResponse.data,
  }
}

export default async function GalleryPage({ searchParams }: GalleryPageProps) {
  const { galleries, categories } = await getGalleryData()
  
  const resolvedSearchParams = await searchParams
  const selectedCategorySlug = resolvedSearchParams.category

  return (
    <div className="bg-printibay-gray-soft min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-printibay-white pt-12 pb-16 md:pt-16 md:pb-20 border-b border-printibay-gray-medium/30">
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
                <BreadcrumbPage>Gallery</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-printibay-charcoal mb-6">
            Our Portfolio Showcase
          </h1>
          <p className="font-body text-lg md:text-xl text-printibay-charcoal/80 max-w-3xl mx-auto">
            Explore a curated collection of our finest projects, demonstrating our commitment to quality, innovation,
            and craftsmanship across various industries.
          </p>
        </div>
      </section>

      {/* Gallery Content - Client Component for interactivity */}
      <GalleryContentV5 
        galleries={galleries}
        categories={categories}
        selectedCategorySlug={selectedCategorySlug}
      />
    </div>
  )
}
