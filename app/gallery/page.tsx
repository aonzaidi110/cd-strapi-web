"use client"

import Image from "next/image"
import Link from "next/link"
import { useState, useMemo, useEffect } from "react"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog"
import { XIcon, SearchIcon, MaximizeIcon } from "lucide-react" // Added MaximizeIcon

interface GalleryItem {
  id: string
  title: string
  category: string
  imageQuery: string
  description?: string
  date?: string // Optional: date of project completion
}

const galleryData: GalleryItem[] = [
  {
    id: "g1",
    title: "Industrial Phenolic Tags",
    category: "Engraving",
    imageQuery: "Close-up of various industrial phenolic tags, different colors and sizes, clear engraving",
    description: "Durable and heat-resistant phenolic tags for industrial equipment identification.",
    date: "2024-05-15",
  },
  {
    id: "g2",
    title: "Full Vehicle Wrap - Logistics Co.",
    category: "Vehicle Branding",
    imageQuery: "Delivery van with a vibrant full vehicle wrap for a logistics company, side view",
    description: "Complete fleet branding solution for a leading logistics provider.",
    date: "2024-04-20",
  },
  {
    id: "g3",
    title: "Acrylic Office Signage",
    category: "Signage",
    imageQuery: "Modern office reception area with 3D acrylic logo and lettering, backlit",
    description: "Custom 3D acrylic signage for corporate office reception.",
    date: "2024-03-10",
  },
  {
    id: "g4",
    title: "Stainless Steel Nameplates",
    category: "Engraving",
    imageQuery: "Set of brushed stainless steel nameplates with precise laser engraving",
    description: "High-quality stainless steel nameplates for machinery and corporate gifts.",
    date: "2024-06-01",
  },
  {
    id: "g5",
    title: "Retail Storefront Graphics",
    category: "Signage",
    imageQuery: "Retail store window with large format printed graphics and die-cut decals",
    description: "Eye-catching window graphics and branding for a retail storefront.",
    date: "2024-02-25",
  },
  {
    id: "g6",
    title: "Promotional Product Set",
    category: "Promotional Items",
    imageQuery: "Collection of branded promotional items: enamel pins, keychains, custom pens",
    description: "Customized promotional items for a corporate event.",
    date: "2024-05-05",
  },
  {
    id: "g7",
    title: "Partial Truck Wrap - Construction",
    category: "Vehicle Branding",
    imageQuery: "Construction company truck with partial wrap and bold logo graphics",
    description: "Durable partial wrap for heavy-duty construction vehicles.",
    date: "2024-01-15",
  },
  {
    id: "g8",
    title: "Exhibition Booth Graphics",
    category: "Signage",
    imageQuery: "Trade show exhibition booth with large printed backdrops and display stands",
    description: "Complete graphic solutions for a compelling exhibition presence.",
    date: "2023-12-01",
  },
  {
    id: "g9",
    title: "Custom Engraved Awards",
    category: "Engraving",
    imageQuery: "Set of custom engraved acrylic and metal awards on display",
    description: "Bespoke awards and trophies for corporate recognition events.",
    date: "2024-04-30",
  },
  {
    id: "g10",
    title: "Luxury Product Packaging",
    category: "Packaging",
    imageQuery: "Elegant rigid boxes for luxury products with foil stamping and custom inserts",
    description: "Premium packaging solutions for high-end retail products.",
    date: "2024-03-22",
  },
  {
    id: "g11",
    title: "Restaurant Menu Boards",
    category: "Signage",
    imageQuery: "Stylish illuminated menu boards in a modern restaurant setting",
    description: "Custom-designed menu boards, both digital and printed, for food service.",
    date: "2024-02-10",
  },
  {
    id: "g12",
    title: "Branded Corporate Apparel",
    category: "Promotional Items",
    imageQuery: "Polo shirts and caps with embroidered company logos",
    description: "High-quality embroidered and printed apparel for corporate branding.",
    date: "2023-11-15",
  },
]

const categories = ["All", ...new Set(galleryData.map((item) => item.category))]

export default function GalleryPage() {
  const [activeCategory, setActiveCategory] = useState("All")
  const [selectedImage, setSelectedImage] = useState<GalleryItem | null>(null)
  const [isModalOpen, setIsModalOpen] = useState(false)

  const filteredItems = useMemo(() => {
    if (activeCategory === "All") {
      return galleryData
    }
    return galleryData.filter((item) => item.category === activeCategory)
  }, [activeCategory])

  const openModal = (item: GalleryItem) => {
    setSelectedImage(item)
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

      {/* Gallery Content */}
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <Tabs value={activeCategory} onValueChange={setActiveCategory} className="mb-8 md:mb-12">
            <TabsList className="grid w-full grid-cols-2 sm:grid-cols-3 md:flex md:flex-wrap justify-center gap-2 h-auto p-1.5 bg-printibay-gray-medium/20 rounded-lg">
              {categories.map((category) => (
                <TabsTrigger
                  key={category}
                  value={category}
                  className="text-xs sm:text-sm data-[state=active]:bg-printibay-orange data-[state=active]:text-printibay-white data-[state=active]:shadow-md rounded-md px-3 py-1.5 sm:px-4 sm:py-2 transition-all"
                >
                  {category}
                </TabsTrigger>
              ))}
            </TabsList>
          </Tabs>

          {filteredItems.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6">
              {filteredItems.map((item) => (
                <Dialog key={item.id} onOpenChange={(open) => !open && closeModal()}>
                  <DialogTrigger asChild>
                    <button
                      onClick={() => openModal(item)}
                      className="group block w-full text-left rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 ease-out transform hover:-translate-y-1 border border-printibay-gray-medium/20 hover:border-printibay-orange/40 bg-white cursor-pointer"
                      aria-label={`View details for ${item.title}`}
                    >
                      <div className="relative w-full aspect-[4/3] bg-printibay-gray-medium/30 overflow-hidden">
                        <Image
                          src={`/placeholder.svg?width=400&height=300&query=${encodeURIComponent(item.imageQuery)}`}
                          alt={item.title}
                          layout="fill"
                          objectFit="cover"
                          className="group-hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-3">
                          <MaximizeIcon className="w-6 h-6 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 absolute bottom-3 right-3" />
                        </div>
                      </div>
                      <div className="p-4">
                        <h3 className="font-heading text-sm font-semibold text-printibay-charcoal group-hover:text-printibay-orange transition-colors mb-1 truncate">
                          {item.title}
                        </h3>
                        <p className="font-body text-xs text-printibay-orange font-medium">{item.category}</p>
                      </div>
                    </button>
                  </DialogTrigger>
                </Dialog>
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-white rounded-xl shadow-md border border-printibay-gray-medium/30">
              <SearchIcon className="mx-auto h-16 w-16 text-printibay-orange/30 mb-6" />
              <h3 className="text-2xl font-semibold text-printibay-charcoal mb-3">No Projects Found</h3>
              <p className="text-printibay-charcoal/70 mb-6 max-w-md mx-auto">
                There are no projects matching the "{activeCategory}" category. Try selecting another one.
              </p>
              <Button
                variant="primary"
                onClick={() => setActiveCategory("All")}
                className="bg-printibay-orange hover:bg-printibay-orange/90"
              >
                Show All Projects
              </Button>
            </div>
          )}
        </div>
      </main>

      {/* Lightbox Modal */}
      {selectedImage && (
        <Dialog open={isModalOpen} onOpenChange={closeModal}>
          <DialogContent className="max-w-3xl w-[90vw] p-0 bg-transparent border-0 shadow-none !rounded-lg overflow-hidden">
            <div className="relative aspect-video bg-printibay-charcoal/80 rounded-lg">
              <Image
                src={`/placeholder.svg?width=1200&height=800&query=${encodeURIComponent(selectedImage.imageQuery)}`}
                alt={selectedImage.title}
                layout="fill"
                objectFit="contain"
                className="rounded-lg"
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
              <h3 className="font-heading text-lg md:text-xl font-semibold text-white mb-1">{selectedImage.title}</h3>
              <p className="font-body text-sm text-printibay-orange">{selectedImage.category}</p>
              {selectedImage.description && (
                <p className="font-body text-xs md:text-sm text-printibay-gray-soft/80 mt-1.5">
                  {selectedImage.description}
                </p>
              )}
            </div>
          </DialogContent>
        </Dialog>
      )}
    </div>
  )
}
