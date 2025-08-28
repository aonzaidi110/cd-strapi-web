"use client"

import Link from "next/link"
import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tag, Truck, Printer, Package } from "lucide-react"
import { useState, useEffect } from "react"
import { Skeleton } from "@/components/ui/skeleton"
import { getServiceCategoriesClient } from "@/lib/api/services"
import type { ServiceCategory } from "@/lib/types/service"

// Map icon names from Strapi to Lucide React components
const iconMap: Record<string, React.ElementType> = {
	Tag,
	Truck,
	Printer,
}

const getIconByName = (name?: string): React.ElementType => {
	return (name && iconMap[name]) || Package
}

export default function ServicesOverview() {
  const [isLoading, setIsLoading] = useState(true)
  const [categories, setCategories] = useState<ServiceCategory[]>([])

  useEffect(() => {
    let cancelled = false
    ;(async () => {
      try {
        const { categories: cats } = await getServiceCategoriesClient({ pageSize: 3, sort: "displayOrder:asc,createdAt:desc" })
        if (!cancelled) setCategories(cats || [])
      } catch (e) {
        if (!cancelled) setCategories([])
      } finally {
        if (!cancelled) setIsLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  if (isLoading) {
    return (
      <section id="services" className="section-padding bg-printibay-white">
        <div className="container">
          <div className="grid md:grid-cols-3 gap-6 md:gap-8">
            {Array.from({ length: 3 }).map((_, index) => (
              <Card key={index} className="h-full shadow-subtle flex flex-col">
                <CardHeader className="pb-4">
                  <Skeleton className="w-12 h-12 rounded-lg mb-4" /> {/* Icon placeholder */}
                  <Skeleton className="h-6 w-3/4 mb-1 rounded" /> {/* Title placeholder */}
                </CardHeader>
                <CardContent className="flex-grow space-y-2">
                  <Skeleton className="h-4 w-full rounded" />
                  <Skeleton className="h-4 w-5/6 rounded" />
                  <Skeleton className="h-4 w-full rounded" />
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="services"
      className="section-padding bg-gradient-to-br from-printibay-gray-soft via-white to-printibay-gray-soft/50 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-0 left-0 w-72 h-72 bg-printibay-orange/5 rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2"></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-printibay-charcoal/5 rounded-full blur-3xl translate-x-1/2 translate-y-1/2"></div>

      <div className="container relative z-10">
        {/* Enhanced header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-8 h-px bg-gradient-to-r from-transparent to-printibay-orange"></div>
            <span className="text-printibay-orange font-mono text-xs tracking-[0.2em] uppercase font-semibold">
              Our Expertise
            </span>
            <div className="w-8 h-px bg-gradient-to-l from-transparent to-printibay-orange"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-printibay-charcoal mb-6 tracking-tight">
            Comprehensive Solutions
          </h2>
          <p className="text-lg text-printibay-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            From industrial-grade materials to premium promotional items, we deliver excellence across every category.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 md:gap-10">
          {categories.map((category, index) => {
            const Icon = getIconByName(category.icon)
            const link = `/services#${category.slug}`
            return (
            <Link href={link} key={category.id} className="group block h-full">
              <Card className="h-full shadow-lg hover:shadow-2xl transition-all duration-500 ease-out transform hover:-translate-y-2 border-0 bg-white/80 backdrop-blur-sm overflow-hidden relative">
                {/* Card number indicator */}
                <div className="absolute top-4 right-4 w-10 h-10 bg-gradient-to-br from-printibay-orange to-printibay-orange/80 text-white font-bold text-sm flex items-center justify-center rounded-full shadow-lg">
                  {String(index + 1).padStart(2, "0")}
                </div>

                {/* Decorative line */}
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-printibay-orange via-printibay-orange/60 to-transparent"></div>

                <CardHeader className="pb-6 pt-8">
                  <div className="w-16 h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-printibay-orange/10 to-printibay-orange/5 mb-6 group-hover:scale-110 group-hover:rotate-3 transition-all duration-300 shadow-lg">
                    <Icon className="w-8 h-8 text-printibay-orange" strokeWidth={1.5} />
                  </div>
                  <CardTitle className="font-heading text-2xl md:text-3xl font-bold text-printibay-charcoal group-hover:text-printibay-orange transition-colors duration-300 leading-tight">
                    {category.name}
                  </CardTitle>
                </CardHeader>

                <CardContent className="flex-grow pt-0">
                  <p className="font-body text-base text-printibay-charcoal/70 leading-relaxed mb-6">
                    {category.description}
                  </p>

                  {/* Call to action indicator */}
                  <div className="flex items-center text-printibay-orange font-semibold text-sm group-hover:translate-x-2 transition-transform duration-300">
                    <span>Explore Service</span>
                    <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </CardContent>

                {/* Hover gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-printibay-orange/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
              </Card>
            </Link>
            )
          })}
        </div>

        {/* Bottom decorative element */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4">
            <div className="w-16 h-px bg-gradient-to-r from-transparent via-printibay-charcoal/30 to-transparent"></div>
            <span className="text-printibay-charcoal/50 font-mono text-xs tracking-widest uppercase">
              Precision in Every Detail
            </span>
            <div className="w-16 h-px bg-gradient-to-l from-transparent via-printibay-charcoal/30 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
