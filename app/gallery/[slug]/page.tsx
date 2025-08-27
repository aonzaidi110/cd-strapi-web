import Image from "next/image"
import Link from "next/link"
import { notFound } from "next/navigation"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, Calendar, ExternalLink } from "lucide-react"
import { galleryAPI, getStrapiMediaURL } from '@/lib/api/gallery-production'
import type { Gallery } from '@/lib/types/gallery'

interface GalleryItemPageProps {
  params: {
    slug: string
  }
}

/**
 * Generate static paths for all gallery items
 */
export async function generateStaticParams() {
  try {
    const slugs = await galleryAPI.getAllSlugs()
    return slugs.map((slug) => ({
      slug: slug,
    }))
  } catch (error) {
    console.error('Failed to generate static params for gallery:', error)
    return []
  }
}

/**
 * Fetch gallery item data for the page
 */
async function getGalleryItem(slug: string): Promise<Gallery | null> {
  try {
    const response = await galleryAPI.getBySlug(slug)
    return response.data
  } catch (error) {
    console.error(`Failed to fetch gallery item with slug "${slug}":`, error)
    return null
  }
}

/**
 * Gallery Item Detail Page
 */
export default async function GalleryItemPage({ params }: GalleryItemPageProps) {
  const gallery = await getGalleryItem(params.slug)
  
  if (!gallery) {
    notFound()
  }

  // Format date helper
  const formatDate = (dateString?: string) => {
    if (!dateString) return null
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Get image source with fallback (updated for flat format)
  const getImageSrc = (size: 'large' | 'full' = 'full') => {
    // Handle both single image and array format
    const imageData = Array.isArray(gallery.image) ? gallery.image[0] : gallery.image
    
    if (imageData?.url) {
      return getStrapiMediaURL(imageData.url)
    }
    
    // Fallback to placeholder with imageQuery if available
    const imageQuery = gallery.imageQuery || gallery.title
    const dimensions = size === 'large' ? 'width=1200&height=800' : 'width=800&height=600'
    return `/placeholder.svg?${dimensions}&query=${encodeURIComponent(imageQuery)}`
  }

  const categoryName = gallery.gallery_category?.name || 'Uncategorized'
  const formattedDate = formatDate(gallery.date)

  return (
    <div className="bg-printibay-gray-soft min-h-screen">
      {/* Breadcrumb & Navigation */}
      <section className="bg-printibay-white border-b border-printibay-gray-medium/30">
        <div className="container mx-auto px-4 md:px-6 py-6">
          <Breadcrumb className="mb-4">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/gallery">Gallery</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>{gallery.title}</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>

          <Button variant="ghost" asChild className="mb-4 -ml-2">
            <Link href="/gallery" className="flex items-center gap-2 text-printibay-charcoal hover:text-printibay-orange">
              <ArrowLeft className="h-4 w-4" />
              Back to Gallery
            </Link>
          </Button>
        </div>
      </section>

      {/* Main Content */}
      <main className="py-8 md:py-12">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12">
            {/* Image Section */}
            <div className="space-y-4">
              <div className="relative aspect-[4/3] bg-printibay-gray-medium/30 rounded-xl overflow-hidden shadow-lg">
                <Image
                  src={getImageSrc('large')}
                  alt={(Array.isArray(gallery.image) ? gallery.image[0]?.alternativeText : gallery.image?.alternativeText) || gallery.title}
                  fill
                  className="object-cover"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority
                />
              </div>
              
              {/* Image Actions */}
              <div className="flex gap-3">
                <Button 
                  variant="outline" 
                  className="flex-1 border-printibay-orange text-printibay-orange hover:bg-printibay-orange hover:text-white"
                  asChild
                >
                  <a 
                    href={getImageSrc('full')} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2"
                  >
                    <ExternalLink className="h-4 w-4" />
                    View Full Size
                  </a>
                </Button>
              </div>
            </div>

            {/* Content Section */}
            <div className="space-y-6">
              {/* Header */}
              <div>
                <Badge 
                  variant="secondary" 
                  className="bg-printibay-orange/10 text-printibay-orange border-printibay-orange/20 mb-3"
                >
                  {categoryName}
                </Badge>
                <h1 className="font-heading text-3xl md:text-4xl font-bold text-printibay-charcoal mb-4">
                  {gallery.title}
                </h1>
                {formattedDate && (
                  <div className="flex items-center gap-2 text-printibay-charcoal/60 mb-4">
                    <Calendar className="h-4 w-4" />
                    <span className="font-body text-sm">{formattedDate}</span>
                  </div>
                )}
              </div>

              {/* Description */}
              {gallery.description && (
                <div className="prose prose-sm max-w-none">
                  <p className="font-body text-printibay-charcoal/80 leading-relaxed text-base">
                    {gallery.description}
                  </p>
                </div>
              )}

              {/* Project Details */}
              <div className="bg-white p-6 rounded-xl shadow-sm border border-printibay-gray-medium/20">
                <h3 className="font-heading text-lg font-semibold text-printibay-charcoal mb-4">
                  Project Details
                </h3>
                <dl className="space-y-3">
                  <div className="flex justify-between">
                    <dt className="font-body text-sm text-printibay-charcoal/60">Category:</dt>
                    <dd className="font-body text-sm font-medium text-printibay-charcoal">{categoryName}</dd>
                  </div>
                  {formattedDate && (
                    <div className="flex justify-between">
                      <dt className="font-body text-sm text-printibay-charcoal/60">Completion Date:</dt>
                      <dd className="font-body text-sm font-medium text-printibay-charcoal">{formattedDate}</dd>
                    </div>
                  )}
                  {gallery.featured && (
                    <div className="flex justify-between">
                      <dt className="font-body text-sm text-printibay-charcoal/60">Status:</dt>
                      <dd>
                        <Badge variant="secondary" className="bg-printibay-orange/10 text-printibay-orange text-xs">
                          Featured Project
                        </Badge>
                      </dd>
                    </div>
                  )}
                </dl>
              </div>

              {/* Actions */}
              <div className="flex flex-col sm:flex-row gap-3">
                <Button asChild className="flex-1 bg-printibay-orange hover:bg-printibay-orange/90">
                  <Link href="/contact">
                    Get Quote for Similar Project
                  </Link>
                </Button>
                <Button 
                  variant="outline" 
                  asChild
                  className="border-printibay-charcoal text-printibay-charcoal hover:bg-printibay-charcoal hover:text-white"
                >
                  <Link href="/gallery">
                    View More Projects
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Related Projects Section */}
      <section className="py-8 md:py-12 bg-printibay-white border-t border-printibay-gray-medium/30">
        <div className="container mx-auto px-4 md:px-6">
          <div className="text-center mb-8">
            <h2 className="font-heading text-2xl md:text-3xl font-bold text-printibay-charcoal mb-4">
              More Projects
            </h2>
            <p className="font-body text-printibay-charcoal/70">
              Explore other projects in our portfolio
            </p>
          </div>
          
          <div className="text-center">
            <Button asChild size="lg" className="bg-printibay-orange hover:bg-printibay-orange/90">
              <Link href="/gallery">
                View All Gallery Items
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}

/**
 * Generate metadata for SEO
 */
export async function generateMetadata({ params }: GalleryItemPageProps) {
  const gallery = await getGalleryItem(params.slug)
  
  if (!gallery) {
    return {
      title: 'Gallery Item Not Found',
    }
  }

  const categoryName = gallery.gallery_category?.name || 'Portfolio'
  const imageData = Array.isArray(gallery.image) ? gallery.image[0] : gallery.image

  return {
    title: `${gallery.title} - ${categoryName} | Gallery`,
    description: gallery.description || `View ${gallery.title} from our ${categoryName} portfolio.`,
    openGraph: {
      title: gallery.title,
      description: gallery.description,
      images: imageData?.url 
        ? [getStrapiMediaURL(imageData.url)]
        : [],
    },
  }
}
