"use client"

import Image from "next/image"
import Link from "next/link"
import type React from "react"
import { ChevronRight, Tag, Truck, Printer, Layers, Award, Package, Wrench, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { useState } from "react"
import RequestInfoModal from "@/components/services/request-info-modal"

interface ServiceItem {
  title: string
  description: string
  imageQuery: string
  detailsLink?: string
}

interface ServiceCategory {
  id: string
  name: string
  description: string
  icon: React.ElementType
  imageQuery: string // For category banner placeholder
  services: ServiceItem[]
}

const servicesData: ServiceCategory[] = [
  {
    id: "engraving-industrial",
    name: "Engraving & Industrial Marking",
    description: "Precision-engraved solutions for industrial identification, branding, and compliance.",
    icon: Tag,
    imageQuery: "Clean layout of various engraved metal tags and phenolic labels, industrial aesthetic",
    services: [
      {
        title: "Phenolic Tags & Labels",
        description: "Durable, heat and chemical resistant tags for machinery, control panels, and safety marking.",
        imageQuery: "Assortment of colorful phenolic tags with clear engraving",
        detailsLink: "/products/phenolic-tags/configure",
      },
      {
        title: "Stainless Steel Engraving",
        description: "High-precision laser engraving on stainless steel for nameplates, data plates, and signage.",
        imageQuery: "Close-up of laser engraved stainless steel plate with intricate details",
      },
      {
        title: "Brass & Metal Nameplates",
        description: "Elegant and durable brass, aluminum, and other metal nameplates for equipment and branding.",
        imageQuery: "Collection of polished brass and brushed aluminum nameplates",
      },
      {
        title: "Control Panel Fascias",
        description: "Custom engraved fascias and overlays for industrial control panels and equipment.",
        imageQuery: "Engraved control panel fascia with cutouts and text",
      },
    ],
  },
  {
    id: "vehicle-branding",
    name: "Vehicle Branding & Graphics",
    description: "Transform your fleet into mobile billboards with high-impact, durable vehicle graphics.",
    icon: Truck,
    imageQuery: "Dynamic collage of wrapped vans, trucks, and cars showcasing vibrant branding",
    services: [
      {
        title: "Full Vehicle Wraps",
        description: "Complete vinyl wraps for cars, vans, and trucks, offering maximum brand exposure.",
        imageQuery: "Commercial van with a full, colorful vinyl wrap",
        detailsLink: "/products/full-vehicle-vinyl-wrap/configure",
      },
      {
        title: "Partial Vehicle Wraps",
        description: "Cost-effective partial wraps focusing on key areas of your vehicle for branding.",
        imageQuery: "Side view of a car with a partial wrap and logo",
      },
      {
        title: "Die-Cut Decals & Lettering",
        description: "Custom-cut vinyl decals, logos, and lettering for vehicles, windows, and more.",
        imageQuery: "Sheet of various die-cut vinyl decals in different colors",
      },
      {
        title: "Fleet Branding Solutions",
        description: "Consistent and professional branding across your entire fleet of vehicles.",
        imageQuery: "Line-up of multiple vehicles with consistent fleet branding",
      },
    ],
  },
  {
    id: "commercial-printing",
    name: "Commercial & Marketing Prints",
    description: "A wide array of printing services to support your marketing and operational needs.",
    icon: Printer,
    imageQuery: "Flat lay of various printed marketing materials: brochures, flyers, business cards",
    services: [
      {
        title: "Business Cards & Stationery",
        description: "Premium business cards, letterheads, envelopes, and other corporate stationery.",
        imageQuery: "Stack of elegant business cards with different finishes",
        detailsLink: "/products/custom-business-cards/configure",
      },
      {
        title: "Flyers, Brochures & Leaflets",
        description: "High-quality printing for promotional flyers, multi-fold brochures, and informational leaflets.",
        imageQuery: "Collection of colorful flyers and folded brochures",
      },
      {
        title: "Posters & Large Format Prints",
        description: "Vibrant posters, banners, and large format prints for events and advertising.",
        imageQuery: "Large printed poster displayed on a wall",
      },
      {
        title: "Custom Stickers & Labels",
        description: "Product labels, promotional stickers, and custom decals in various shapes and materials.",
        imageQuery: "Roll of custom printed product labels",
      },
    ],
  },
  {
    id: "signage-display",
    name: "Signage & Display Solutions",
    description: "Eye-catching and durable signage for indoor and outdoor applications, enhancing visibility.",
    icon: Layers,
    imageQuery: "Modern office interior with various types of custom signage and displays",
    services: [
      {
        title: "Acrylic Signs & Displays",
        description: "Sleek and modern acrylic signs, 3D lettering, and custom displays with UV printing.",
        imageQuery: "Illuminated 3D acrylic logo sign on an office wall",
      },
      {
        title: "PVC Foam Board Signs",
        description: "Lightweight and versatile PVC foam boards for indoor signage, presentations, and displays.",
        imageQuery: "Printed PVC foam board sign with sharp graphics",
      },
      {
        title: "Illuminated & LED Signage",
        description: "Custom lightboxes, LED channel letters, and backlit signs for impactful branding.",
        imageQuery: "Brightly lit LED channel letter sign at night",
      },
      {
        title: "Exhibition Stands & Roll-Ups",
        description: "Portable and custom-designed exhibition stands, pop-up displays, and roll-up banners.",
        imageQuery: "Trade show booth with custom backdrop and roll-up banners",
      },
    ],
  },
  {
    id: "promotional-products",
    name: "Promotional Products & Gifts",
    description: "Branded merchandise and corporate gifts that leave a lasting impression.",
    icon: Award,
    imageQuery: "Assortment of high-quality promotional items: lapel pins, keychains, mugs, pens",
    services: [
      {
        title: "Custom Lapel Pins & Badges",
        description: "Soft and hard enamel lapel pins, custom badges, and name tags for events and corporate identity.",
        imageQuery: "Collection of detailed enamel lapel pins in various designs",
        detailsLink: "/products/soft-enamel-lapel-pin/configure",
      },
      {
        title: "Branded Keychains & Accessories",
        description: "Custom keychains, bottle openers, tie clips, and other small accessories with your logo.",
        imageQuery: "Variety of custom metal and PVC keychains",
      },
      {
        title: "Personalized Drinkware",
        description: "Printed or engraved mugs, tumblers, and water bottles for corporate gifting or resale.",
        imageQuery: "Set of branded mugs and tumblers with logos",
      },
      {
        title: "Corporate Gift Sets",
        description: "Curated gift sets featuring a variety of branded items, perfect for clients and employees.",
        imageQuery: "Elegant corporate gift box with multiple branded items",
      },
    ],
  },
  {
    id: "custom-packaging",
    name: "Custom Packaging Solutions",
    description: "Tailor-made packaging that protects your products and elevates your brand presentation.",
    icon: Package,
    imageQuery: "Collection of custom printed boxes, bags, and packaging materials",
    services: [
      {
        title: "Product Boxes & Cartons",
        description: "Custom-sized and printed boxes for retail products, electronics, and more.",
        imageQuery: "Stack of custom designed product boxes with branding",
      },
      {
        title: "Luxury Gift Boxes",
        description: "Premium rigid boxes with custom inserts, finishes, and branding for high-value items.",
        imageQuery: "Open luxury gift box with silk lining and foil stamped logo",
      },
      {
        title: "Printed Shopping Bags",
        description: "Custom paper and fabric shopping bags with your brand logo and design.",
        imageQuery: "Assortment of branded paper and reusable shopping bags",
      },
      {
        title: "Food & Beverage Packaging",
        description: "Food-grade packaging solutions including boxes, trays, labels, and wrappers.",
        imageQuery: "Various custom printed food packaging items",
      },
    ],
  },
  {
    id: "on-site-services",
    name: "On-Site Services",
    description: "Professional services delivered directly to your location for convenience and efficiency.",
    icon: Wrench,
    imageQuery: "Technician performing on-site service, like engraving or installation",
    services: [
      {
        title: "Mobile Engraving Services",
        description: "On-location engraving for large equipment, fixed assets, or special events.",
        imageQuery: "Mobile engraving setup with technician working on a large panel",
      },
      {
        title: "On-Site Vinyl Application",
        description: "Professional installation of vehicle wraps, window graphics, and wall murals at your premises.",
        imageQuery: "Installer applying large vinyl graphic to an office window",
      },
      {
        title: "Signage Installation",
        description: "Complete installation services for all types of indoor and outdoor signage.",
        imageQuery: "Team installing a large outdoor sign on a building facade",
      },
    ],
  },
]

export default function ServicesPage() {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<ServiceItem | null>(null)

  const handleRequestInfoClick = (service: ServiceItem) => {
    setSelectedServiceForInquiry(service)
    setIsModalOpen(true)
  }

  return (
    <div className="bg-printibay-gray-soft min-h-screen">
      {/* Hero Section */}
      <section className="relative bg-printibay-white pt-12 pb-16 md:pt-16 md:pb-24 border-b border-printibay-gray-medium/30">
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
                <BreadcrumbPage>Our Services</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-printibay-charcoal mb-6">
            Our Comprehensive Services
          </h1>
          <p className="font-body text-lg md:text-xl text-printibay-charcoal/80 max-w-3xl mx-auto mb-8">
            Creative Design offers a full spectrum of printing, branding, and fabrication services to meet the diverse
            needs of businesses across Saudi Arabia. Discover how we can bring your vision to life.
          </p>
          <div className="relative w-full max-w-4xl h-64 md:h-80 mx-auto rounded-xl overflow-hidden shadow-xl border border-printibay-gray-medium/20">
            <Image
              src="/placeholder.svg?width=1000&height=400"
              alt="Creative Design Services Overview"
              layout="fill"
              objectFit="cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <main className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          {servicesData.map((category) => (
            <section key={category.id} id={category.id} className="mb-16 md:mb-20 scroll-mt-20">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12">
                <div className="mb-4 md:mb-0">
                  <div className="flex items-center mb-3">
                    <category.icon className="w-8 h-8 md:w-10 md:h-10 text-printibay-orange mr-3" strokeWidth={1.5} />
                    <h2 className="font-heading text-3xl md:text-4xl font-bold text-printibay-charcoal">
                      {category.name}
                    </h2>
                  </div>
                  <p className="font-body text-base md:text-lg text-printibay-charcoal/70 max-w-2xl">
                    {category.description}
                  </p>
                </div>
                {/* Optional: Link to a dedicated category page if exists */}
                {/* <Button variant="outline" asChild>
                  <Link href={`/services/${category.id}`}>View All <ChevronRight className="w-4 h-4 ml-2" /></Link>
                </Button> */}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                {category.services.map((service) => (
                  <Card
                    key={service.title}
                    className="group bg-white shadow-lg hover:shadow-xl transition-all duration-300 ease-out transform hover:-translate-y-1 border border-printibay-gray-medium/20 hover:border-printibay-orange/40 flex flex-col overflow-hidden rounded-lg"
                  >
                    <div className="relative w-full h-48 bg-printibay-gray-medium/30 overflow-hidden">
                      <Image
                        src={`/placeholder.svg?width=400&height=300&query=${encodeURIComponent(service.imageQuery)}`}
                        alt={service.title}
                        layout="fill"
                        objectFit="cover"
                        className="group-hover:scale-105 transition-transform duration-300"
                      />
                    </div>
                    <CardHeader className="pb-3">
                      <CardTitle className="font-heading text-xl font-semibold text-printibay-charcoal group-hover:text-printibay-orange transition-colors">
                        {service.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent className="flex-grow flex flex-col">
                      <p className="font-body text-sm text-printibay-charcoal/75 leading-relaxed mb-4 flex-grow">
                        {service.description}
                      </p>
                      {service.detailsLink ? (
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-auto w-full group-hover:bg-printibay-orange/10 group-hover:border-printibay-orange group-hover:text-printibay-orange transition-colors"
                          asChild
                        >
                          <Link href={service.detailsLink}>
                            Configure & Quote <ChevronRight className="w-4 h-4 ml-1.5" />
                          </Link>
                        </Button>
                      ) : (
                        <Button
                          variant="outline"
                          size="sm"
                          className="mt-auto w-full group-hover:bg-printibay-orange/10 group-hover:border-printibay-orange group-hover:text-printibay-orange transition-colors"
                          onClick={() => handleRequestInfoClick(service)}
                        >
                          Request Info <ChevronRight className="w-4 h-4 ml-1.5" />
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            </section>
          ))}
        </div>
      </main>

      {/* Call to Action Section */}
      <section className="py-16 md:py-24 bg-printibay-white border-t border-printibay-gray-medium/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Sparkles className="w-12 h-12 text-printibay-orange mx-auto mb-6" />
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-printibay-charcoal mb-6">
            Ready to Start Your Project?
          </h2>
          <p className="font-body text-lg text-printibay-charcoal/80 max-w-xl mx-auto mb-10">
            Let our experts help you choose the perfect solution for your needs. Contact us today for a personalized
            consultation and quote.
          </p>
          <Button size="lg" variant="primary" className="px-10 py-4 text-base" asChild>
            <Link href="/quote">
              Get a Free Quote
              <ChevronRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>
      <RequestInfoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceName={selectedServiceForInquiry?.title || null}
      />
    </div>
  )
}
