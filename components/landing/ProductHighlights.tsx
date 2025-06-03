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

  const SkeletonProductCard = () => (
    <div className="bg-printibay-white/5 p-5 rounded-lg shadow-lg flex flex-col">
      <Skeleton className="w-full aspect-square rounded-md mb-4" />
      <Skeleton className="h-6 w-3/4 mb-2 rounded" />
      <div className="space-y-2 text-xs mb-4 flex-grow">
        <Skeleton className="h-3 w-full rounded" />
        <Skeleton className="h-3 w-full rounded" />
        <Skeleton className="h-3 w-5/6 rounded" />
      </div>
      <Skeleton className="h-10 w-full mt-auto rounded-md" />
    </div>
  )

  if (isLoading) {
    return (
      <section id="products-highlight" className="section-padding bg-printibay-charcoal text-printibay-white">
        <div className="container">
          <Skeleton className="h-10 w-3/5 md:w-2/5 mx-auto mb-4 rounded" /> {/* Title placeholder */}
          <Skeleton className="h-5 w-4/5 md:w-3/5 mx-auto mb-10 md:mb-12 rounded" /> {/* Subtitle placeholder */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {Array.from({ length: 4 }).map((_, index) => (
              <SkeletonProductCard key={index} />
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="products-highlight" className="section-padding bg-printibay-charcoal text-printibay-white">
      <div className="container">
        <h2 className="section-title !text-printibay-white">Premium Promotional Items</h2>
        <p className="section-subtitle !text-printibay-gray-soft/80">
          Elevate your brand with our high-quality custom-designed promotional products.
        </p>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {productsData.map((product) => (
            <div
              key={product.id}
              className="group bg-printibay-white/5 hover:bg-printibay-white/10 p-5 rounded-lg shadow-lg transition-all duration-300 ease-out flex flex-col"
            >
              <div className="relative w-full aspect-square rounded-md overflow-hidden mb-4 bg-printibay-gray-medium/20">
                <Image
                  src={`/images/products/${product.imageName}`}
                  alt={product.name}
                  layout="fill"
                  objectFit="contain"
                  className="group-hover:scale-105 transition-transform duration-300 p-2"
                />
              </div>
              <h3 className="font-heading text-lg font-semibold text-printibay-white mb-2">{product.name}</h3>
              <div className="space-y-1.5 text-xs mb-4 flex-grow">
                <p>
                  <strong className="text-printibay-orange/80">Materials:</strong> {product.materials.join(", ")}
                </p>
                <p>
                  <strong className="text-printibay-orange/80">Craft:</strong> {product.crafts.join(", ")}
                </p>
                <p>
                  <strong className="text-printibay-orange/80">Accessories:</strong> {product.accessories.join(", ")}
                </p>
              </div>
              <Button
                variant="primary"
                className="w-full mt-auto bg-printibay-orange/90 hover:bg-printibay-orange"
                asChild
              >
                <Link href={product.link}>Request Custom Design</Link>
              </Button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
