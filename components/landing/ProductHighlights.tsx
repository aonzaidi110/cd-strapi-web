"use client"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { useState, useEffect } from "react"
import { Skeleton } from "@/components/ui/skeleton"

interface ProductHighlightItem {
  id: string
  name: string
  imageQuery: string
  imageName: string
  materials: string[]
  crafts: string[]
  accessories: string[]
  link: string
}

const productsData: ProductHighlightItem[] = [
  {
    id: "ph1",
    name: "Custom Lapel Pins",
    imageQuery:
      "Collection of custom-made enamel lapel pins with gold, nickel, glow-in-the-dark, and glitter finishes, high detail",
    imageName: "product-lapel-pins.jpg",
    materials: ["Gold Plated", "Nickel Finish", "Glow-in-the-Dark", "Glitter Enamel"],
    crafts: ["Soft Enamel", "Hard Enamel"],
    accessories: ["Butterfly Clutch", "Rubber Clutch", "Safety Pin"],
    link: "/products/lapel-pins",
  },
  {
    id: "ph2",
    name: "Branded Bottle Openers",
    imageQuery:
      "Assortment of branded bottle openers made from stainless steel and antique brass, with laser engraved logos",
    imageName: "product-bottle-openers.jpg",
    materials: ["Stainless Steel", "Antique Brass", "Aluminum"],
    crafts: ["Laser Engraved", "Printed Logo"],
    accessories: ["Keychain Ring", "Magnetic Back"],
    link: "/products/bottle-openers",
  },
  {
    id: "ph3",
    name: "Tactical PVC Patches",
    imageQuery: "Set of durable tactical PVC patches with 2D and 3D designs, featuring Velcro backing",
    imageName: "product-pvc-patches.jpg",
    materials: ["Durable PVC", "Rubberized Feel"],
    crafts: ["2D/3D Design", "Velcro Backing"],
    accessories: ["Sew-on Channel", "Heat Adhesive"],
    link: "/products/pvc-patches",
  },
  {
    id: "ph4",
    name: "Corporate Tie Clips",
    imageQuery: "Elegant corporate tie clips in polished brass and brushed nickel, with finely engraved logos",
    imageName: "product-tie-clips.jpg",
    materials: ["Polished Brass", "Brushed Nickel", "Antique Silver"],
    crafts: ["Engraved Logo", "Enamel Infill"],
    accessories: ["Gift Box", "Spring Clip"],
    link: "/products/tie-clips",
  },
]

export default function ProductHighlights() {
  const [isLoading, setIsLoading] = useState(true)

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
                    src={`/placeholder.svg?height=256&width=400&query=${encodeURIComponent(product.imageQuery)}`}
                    alt={product.name}
                    layout="fill"
                    objectFit="cover"
                    className="group-hover:scale-110 transition-transform duration-500"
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
                    <Link href={product.link}>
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
