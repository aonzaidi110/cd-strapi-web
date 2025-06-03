"use client"

import Link from "next/link"
import type React from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tag, Truck, Printer } from "lucide-react"
import { useState, useEffect } from "react"
import { Skeleton } from "@/components/ui/skeleton"

interface ServiceItem {
  icon: React.ElementType
  title: string
  description: string
  link: string
}

const servicesData: ServiceItem[] = [
  {
    icon: Tag,
    title: "Phenolic Tags & Engraved Metals",
    description:
      "Heat/chemical resistant tags in brass, nickel, stainless steel for industrial and commercial applications.",
    link: "/services#engraving",
  },
  {
    icon: Truck,
    title: "Vehicle Branding",
    description:
      "Car, truck, and van wraps with high-resolution decals & full skins to maximize your brand's mobility.",
    link: "/services#vehicle-branding",
  },
  {
    icon: Printer,
    title: "Business & Commercial Prints",
    description:
      "Flyers, acrylics, signage, custom packaging, and impactful wall branding solutions for all business needs.",
    link: "/services#commercial-printing",
  },
]

export default function ServicesOverview() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2500) // Simulate loading time
    return () => clearTimeout(timer)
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
    <section id="services" className="section-padding bg-printibay-white">
      <div className="container">
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {servicesData.map((service) => (
            <Link href={service.link} key={service.title} className="group block h-full">
              <Card className="h-full shadow-subtle hover:shadow-subtle-hover transition-all duration-300 ease-out transform hover:-translate-y-1 flex flex-col">
                <CardHeader className="pb-4">
                  <div className="w-12 h-12 rounded-lg flex items-center justify-center bg-printibay-orange/10 mb-4 group-hover:bg-printibay-orange/20 transition-colors">
                    <service.icon className="w-6 h-6 text-printibay-orange" strokeWidth={2} />
                  </div>
                  <CardTitle className="font-heading text-xl md:text-2xl font-semibold text-printibay-charcoal group-hover:text-printibay-orange transition-colors">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="flex-grow">
                  <p className="font-body text-sm text-printibay-charcoal/70 leading-relaxed">{service.description}</p>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
