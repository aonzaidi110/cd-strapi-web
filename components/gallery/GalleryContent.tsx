"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useMemo, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { XIcon, SearchIcon, MaximizeIcon } from "lucide-react"
import { getStrapiMediaURL } from '@/lib/api/gallery-dev'
import type { Gallery, GalleryCategory } from '@/lib/types/gallery'

interface GalleryContentProps {
  galleries: Gallery[]
  categories: GalleryCategory[]
  selectedCategorySlug?: string
}

/**
 * Client Component: Interactive Gallery Content
 * Handles filtering, modal interactions, and URL state management
 */
export function GalleryContent({ galleries, categories, selectedCategorySlug }: GalleryContentProps) {
  const router = useRouter()
  const [selectedImage, setSelectedImage] = useState<Gallery | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  // Determine active category
  const activeCategory = selectedCategorySlug || "all"

  // Create categories array with "All" option
  const categoryOptions = [
    { name: "All", slug: "all" },
    ...categories.map(cat => ({ name: cat.attributes.name, slug: cat.attributes.slug }))
  ]

  // Filter galleries based on selected category
  const filteredGalleries = useMemo(() => {
    if (activeCategory === "all") {
      return galleries
    }
    return galleries.filter((gallery) => 
      gallery.attributes.category?.data?.attributes.slug === activeCategory
    )
  }, [galleries, activeCategory])

  const handleCategoryChange = (categorySlug: string) => {
    if (categorySlug === "all") {
      router.push("/gallery")
    } else {
      router.push(`/gallery?category=${categorySlug}`)
    }
  }

  const openModal = (gallery: Gallery) => {
    setSelectedImage(gallery)
    setIsModalOpen(true)
  }

  const closeModal = () => {
    setIsModalOpen(false)
    // Delay clearing selectedImage to allow modal fade-out animation
    setTimeout(() => setSelectedImage(null), 300)
  }

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (isModalOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [isModalOpen])

  // Format date helper
  const formatDate = (dateString?: string) => {
    if (!dateString) return null
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  // Get image source with fallback
  const getImageSrc = (gallery: Gallery) => {
    const strapiImageUrl = gallery.attributes.image?.data?.attributes?.url
    if (strapiImageUrl) {
      return getStrapiMediaURL(strapiImageUrl)
    }
    
    // Fallback to placeholder with imageQuery if available
    const imageQuery = gallery.attributes.imageQuery || gallery.attributes.title
    return `/placeholder.svg?width=400&height=300&query=${encodeURIComponent(imageQuery)}`
  }

  const getLightboxImageSrc = (gallery: Gallery) => {
    const strapiImageUrl = gallery.attributes.image?.data?.attributes?.url
    if (strapiImageUrl) {
      return getStrapiMediaURL(strapiImageUrl)
    }
    
    // Fallback to placeholder with imageQuery if available
    const imageQuery = gallery.attributes.imageQuery || gallery.attributes.title
    return `/placeholder.svg?width=1200&height=800&query=${encodeURIComponent(imageQuery)}`
  }

  return (
    <main className="py-12 md:py-16">
      <div className="container mx-auto px-4 md:px-6">
        {/* Category Filters */}
        <Tabs value={activeCategory} onValueChange={handleCategoryChange} className="mb-8 md:mb-12">
          <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap justify-center gap-2 h-auto p-1.5 bg-printibay-gray-medium/20 rounded-lg">
            {categoryOptions.map((category) => (
              <TabsTrigger
                key={category.slug}
                value={category.slug}
                className="text-xs sm:text-sm data-[state=active]:bg-printibay-orange data-[state=active]:text-printibay-white data-[state=active]:shadow-md rounded-md px-3 py-1.5 sm:px-4 sm:py-2 transition-all"
              >
                {category.name}
              </TabsTrigger>
            ))}
          </TabsList>
        </Tabs>

        {/* Gallery Grid */}
        {filteredGalleries.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
            {filteredGalleries.map((gallery) => (
              <div key={gallery.id} className="group relative">
                {/* Gallery Item - Clickable for individual page */}
                <Link 
                  href={`/gallery/${gallery.attributes.slug}`}
                  className="block rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ease-out transform hover:-translate-y-1 border border-printibay-gray-medium/20 hover:border-printibay-orange/40 bg-white"
                  aria-label={`View details for ${gallery.attributes.title}`}
                >
                  <div className="relative w-full aspect-[4/3] bg-printibay-gray-medium/30 overflow-hidden">
                    <Image
                      src={getImageSrc(gallery)}
                      alt={gallery.attributes.image?.data?.attributes?.alternativeText || gallery.attributes.title}
                      fill
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <MaximizeIcon className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-3 right-3" />
                    </div>
                  </div>
                  <div className="p-4">
                    <h3 className="font-heading text-sm font-semibold text-printibay-charcoal group-hover:text-printibay-orange transition-colors mb-1 truncate">
                      {gallery.attributes.title}
                    </h3>
                    <p className="font-body text-xs text-printibay-orange font-medium">
                      {gallery.attributes.category?.data?.attributes.name || 'Uncategorized'}
                    </p>
                    {gallery.attributes.date && (
                      <p className="font-body text-xs text-printibay-charcoal/50 mt-1">
                        {formatDate(gallery.attributes.date)}
                      </p>
                    )}
                  </div>
                </Link>

                {/* Quick View Modal Trigger - Positioned over the link */}
                <Dialog onOpenChange={(open) => !open && closeModal()}>
                  <DialogTrigger asChild>
                    <button
                      onClick={(e) => {
                        e.preventDefault();
                        e.stopPropagation();
                        openModal(gallery);
                      }}
                      className="absolute top-3 right-3 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors opacity-0 group-hover:opacity-100 z-20"
                      aria-label={`Quick view ${gallery.attributes.title}`}
                    >
                      <MaximizeIcon className="w-4 h-4" />
                    </button>
                  </DialogTrigger>
                </Dialog>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-xl shadow-md border border-printibay-gray-medium/30">
            <SearchIcon className="mx-auto h-16 w-16 text-printibay-orange/30 mb-6" />
            <h3 className="text-2xl font-semibold text-printibay-charcoal mb-3">No Projects Found</h3>
            <p className="text-printibay-charcoal/70 mb-6 max-w-md mx-auto">
              There are no projects matching the selected category. Try selecting another one.
            </p>
            <Button
              variant="secondary"
              onClick={() => handleCategoryChange("all")}
              className="bg-printibay-orange hover:bg-printibay-orange/90"
            >
              Show All Projects
            </Button>
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      {selectedImage && (
        <Dialog open={isModalOpen} onOpenChange={closeModal}>
          <DialogContent className="max-w-3xl w-[90vw] p-0 bg-transparent border-0 shadow-none !rounded-lg overflow-hidden">
            <div className="relative aspect-video bg-printibay-charcoal/80 rounded-lg">
              <Image
                src={getLightboxImageSrc(selectedImage)}
                alt={selectedImage.attributes.image?.data?.attributes?.alternativeText || selectedImage.attributes.title}
                fill
                className="object-contain rounded-lg"
                sizes="90vw"
              />
            </div>
            <button
              onClick={closeModal}
              className="absolute top-3 right-3 p-2 bg-black/50 text-white rounded-full hover:bg-black/70 transition-colors z-50"
              aria-label="Close image preview"
            >
              <XIcon className="w-5 h-5" />
            </button>
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-4 md:p-6 rounded-b-lg">
              <h3 className="font-heading text-lg md:text-xl font-semibold text-white mb-1">
                {selectedImage.attributes.title}
              </h3>
              <p className="font-body text-sm text-printibay-orange">
                {selectedImage.attributes.category?.data?.attributes.name || 'Uncategorized'}
              </p>
              {selectedImage.attributes.description && (
                <p className="font-body text-xs md:text-sm text-printibay-gray-soft/80 mt-1.5">
                  {selectedImage.attributes.description}
                </p>
              )}
              {selectedImage.attributes.date && (
                <p className="font-body text-xs text-printibay-gray-soft/60 mt-2">
                  {formatDate(selectedImage.attributes.date)}
                </p>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </main>
  )
}
