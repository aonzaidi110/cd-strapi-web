"use client"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { ProductHighlight } from "@/lib/types/product-highlight"

interface DynamicProductHighlightsProps {
  productHighlights?: ProductHighlight[] | null;
}

// Fallback static data (same as original)
const fallbackProductsData = [
  {
    id: 1,
    name: "Custom Lapel Pins",
    image: {
      url: "/placeholder.svg?height=256&width=400&query=Collection%20of%20custom-made%20enamel%20lapel%20pins%20with%20gold%2C%20nickel%2C%20glow-in-the-dark%2C%20and%20glitter%20finishes%2C%20high%20detail",
      alt: "Custom Lapel Pins",
      width: 400,
      height: 256,
    },
    materials: ["Gold Plated", "Nickel Finish", "Glow-in-the-Dark", "Glitter Enamel"],
    crafts: ["Soft Enamel", "Hard Enamel"],
    accessories: ["Butterfly Clutch", "Rubber Clutch", "Safety Pin"],
    productLink: "/products/lapel-pins",
    displayOrder: 1,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
  {
    id: 2,
    name: "Branded Bottle Openers",
    image: {
      url: "/placeholder.svg?height=256&width=400&query=Assortment%20of%20branded%20bottle%20openers%20made%20from%20stainless%20steel%20and%20antique%20brass%2C%20with%20laser%20engraved%20logos",
      alt: "Branded Bottle Openers",
      width: 400,
      height: 256,
    },
    materials: ["Stainless Steel", "Antique Brass", "Aluminum"],
    crafts: ["Laser Engraved", "Printed Logo"],
    accessories: ["Keychain Ring", "Magnetic Back"],
    productLink: "/products/bottle-openers",
    displayOrder: 2,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
  {
    id: 3,
    name: "Tactical PVC Patches",
    image: {
      url: "/placeholder.svg?height=256&width=400&query=Set%20of%20durable%20tactical%20PVC%20patches%20with%202D%20and%203D%20designs%2C%20featuring%20Velcro%20backing",
      alt: "Tactical PVC Patches",
      width: 400,
      height: 256,
    },
    materials: ["Durable PVC", "Rubberized Feel"],
    crafts: ["2D/3D Design", "Velcro Backing"],
    accessories: ["Sew-on Channel", "Heat Adhesive"],
    productLink: "/products/pvc-patches",
    displayOrder: 3,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
  {
    id: 4,
    name: "Corporate Tie Clips",
    image: {
      url: "/placeholder.svg?height=256&width=400&query=Elegant%20corporate%20tie%20clips%20in%20polished%20brass%20and%20brushed%20nickel%2C%20with%20finely%20engraved%20logos",
      alt: "Corporate Tie Clips",
      width: 400,
      height: 256,
    },
    materials: ["Polished Brass", "Brushed Nickel", "Antique Silver"],
    crafts: ["Engraved Logo", "Enamel Infill"],
    accessories: ["Gift Box", "Spring Clip"],
    productLink: "/products/tie-clips",
    displayOrder: 4,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
];

export default function DynamicProductHighlights({ productHighlights }: DynamicProductHighlightsProps) {
  const [isLoading, setIsLoading] = useState(true)

  // Use Strapi data if available, otherwise fallback to static data
  const productsData = productHighlights && productHighlights.length > 0 ? productHighlights : fallbackProductsData;

  // Helper function to get image URL
  const getImageUrl = (url: string) => {
    return url.startsWith('http') ? url : `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`;
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3100)
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <section
        id="products-highlight"
        className="section-padding bg-gray-900 text-printibay-white relative overflow-hidden"
      >
        <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-gradient-to-br from-printibay-orange/10 to-transparent rounded-full blur-3xl opacity-50"></div>
        <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-gradient-to-tl from-printibay-charcoal/10 via-gray-800/10 to-transparent rounded-full blur-3xl opacity-50"></div>
        <div className="container relative z-10">
          <Skeleton className="h-10 w-3/5 md:w-2/5 mx-auto mb-4 rounded bg-white/10" />
          <Skeleton className="h-5 w-4/5 md:w-3/5 mx-auto mb-10 md:mb-12 rounded bg-white/10" />
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-12">
            {Array.from({ length: 4 }).map((_, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-md p-5 rounded-xl border border-white/10">
                <Skeleton className="w-full aspect-square rounded-lg bg-white/10 mb-4" />
                <Skeleton className="h-6 w-3/4 mb-3 rounded bg-white/10" />
                <div className="space-y-2.5 mb-4">
                  <Skeleton className="h-3 w-full rounded bg-white/10" />
                  <Skeleton className="h-3 w-full rounded bg-white/10" />
                  <Skeleton className="h-3 w-5/6 rounded bg-white/10" />
                </div>
                <Skeleton className="h-10 w-full mt-auto rounded-md bg-white/10" />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="products-highlight" className="section-padding bg-slate-900 text-white relative overflow-hidden">
      {/* Geometric background elements */}
      <div className="absolute inset-0">
        <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-b from-slate-800 to-slate-900"></div>
      </div>

      <div className="container relative z-10">
        {/* Header with accent line */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-4 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-printibay-orange"></div>
            <span className="text-printibay-orange font-mono text-sm tracking-widest uppercase">Excellence</span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-printibay-orange"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-white mb-6 tracking-tight">
            Premium Promotional Items
          </h2>
          <p className="text-lg text-slate-300 max-w-2xl mx-auto leading-relaxed">
            Precision-crafted promotional products that embody your brand's commitment to quality and attention to
            detail.
          </p>
        </div>

        {/* Product showcase with new card design */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {productsData.map((product, index) => (
            <div key={product.id} className="group relative">
              {/* Main card with split design */}
              <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl transition-all duration-700 hover:shadow-printibay-orange/20 hover:-translate-y-4">
                {/* Top section - Image area with dark overlay */}
                <div className="relative h-64 overflow-hidden">
                  <Image
                    src={getImageUrl(product.image.url)}
                    alt={product.image.alt || product.name}
                    layout="fill"
                    objectFit="cover"
                    className="group-hover:scale-110 transition-transform duration-500"
                    onError={(e) => {
                      e.currentTarget.src = '/placeholder.svg';
                    }}
                  />
                  {/* Dark overlay */}
                  <div className="absolute inset-0 bg-black/20"></div>
                  {/* Floating number badge */}
                  <div className="absolute top-4 left-4 w-8 h-8 bg-printibay-orange rounded-full flex items-center justify-center text-white font-bold text-sm z-10">
                    {index + 1}
                  </div>
                  {/* Premium tag */}
                  <div className="absolute top-4 right-4 bg-white/20 backdrop-blur-sm text-white text-xs font-semibold px-3 py-1 rounded-full border border-white/30 z-10">
                    Premium
                  </div>
                </div>

                {/* Bottom section - Content area */}
                <div className="p-6 bg-white text-gray-900">
                  <h3 className="font-heading text-xl font-bold text-gray-900 mb-4 group-hover:text-printibay-orange transition-colors duration-300">
                    {product.name}
                  </h3>

                  {/* Compact specs with icons */}
                  <div className="space-y-2 mb-6">
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-printibay-orange rounded-full"></div>
                      <span className="text-sm text-gray-600">
                        {product.materials[0]} & {product.materials.length - 1} more
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">{product.crafts.join(", ")}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                      <span className="text-sm text-gray-600">{product.accessories.length} accessories included</span>
                    </div>
                  </div>

                  {/* Action button */}
                  <Button
                    className="w-full bg-gray-900 hover:bg-printibay-orange text-white font-semibold py-3 rounded-xl transition-all duration-300 group-hover:shadow-lg"
                    asChild
                  >
                    <Link href={product.productLink}>
                      Customize Now
                      <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                      </svg>
                    </Link>
                  </Button>
                </div>

                {/* Hover overlay effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-printibay-orange/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom accent */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-slate-600 to-transparent"></div>
            <span className="text-slate-500 font-mono text-xs tracking-widest uppercase">Crafted with Precision</span>
            <div className="w-20 h-px bg-gradient-to-l from-transparent via-slate-600 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
