"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { ChevronRight, Tag, Truck, Printer, Layers, Award, Package, Wrench } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { ServiceCategory } from "@/lib/types/service"
import RequestInfoModal from "@/components/services/request-info-modal"

interface DynamicServicesContentProps {
  serviceCategories?: ServiceCategory[] | null;
}

// Icon mapping for dynamic icon rendering
const iconMap: Record<string, React.ElementType> = {
  Tag,
  Truck,
  Printer,
  Layers,
  Award,
  Package,
  Wrench,
};

// Fallback static data (same as original)
const fallbackServicesData = [
  {
    id: 1,
    name: "Engraving & Industrial Marking",
    description: "Precision-engraved solutions for industrial identification, branding, and compliance.",
    slug: "engraving-industrial",
    icon: "Tag",
    bannerImage: undefined,
    displayOrder: 1,
    services: [
      {
        id: 1,
        title: "Phenolic Tags & Labels",
        description: "Durable, heat and chemical resistant tags for machinery, control panels, and safety marking.",
        image: {
          url: "/placeholder.svg?width=400&height=300&query=Assortment%20of%20colorful%20phenolic%20tags%20with%20clear%20engraving",
          alt: "Phenolic Tags",
          width: 400,
          height: 300,
        },
        detailsLink: "/products/phenolic-tags/configure",
        displayOrder: 1,
        createdAt: "",
        updatedAt: "",
        publishedAt: "",
      },
      {
        id: 2,
        title: "Stainless Steel Engraving",
        description: "High-precision laser engraving on stainless steel for nameplates, data plates, and signage.",
        image: {
          url: "/placeholder.svg?width=400&height=300&query=Close-up%20of%20laser%20engraved%20stainless%20steel%20plate%20with%20intricate%20details",
          alt: "Stainless Steel Engraving",
          width: 400,
          height: 300,
        },
        displayOrder: 2,
        createdAt: "",
        updatedAt: "",
        publishedAt: "",
      },
    ],
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
  {
    id: 2,
    name: "Vehicle Branding & Graphics",
    description: "Transform your fleet into mobile billboards with high-impact, durable vehicle graphics.",
    slug: "vehicle-branding",
    icon: "Truck",
    bannerImage: undefined,
    displayOrder: 2,
    services: [
      {
        id: 3,
        title: "Full Vehicle Wraps",
        description: "Complete vinyl wraps for cars, vans, and trucks, offering maximum brand exposure.",
        image: {
          url: "/placeholder.svg?width=400&height=300&query=Commercial%20van%20with%20a%20full%2C%20colorful%20vinyl%20wrap",
          alt: "Full Vehicle Wraps",
          width: 400,
          height: 300,
        },
        detailsLink: "/products/full-vehicle-vinyl-wrap/configure",
        displayOrder: 1,
        createdAt: "",
        updatedAt: "",
        publishedAt: "",
      },
    ],
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
];

export default function DynamicServicesContent({ serviceCategories }: DynamicServicesContentProps) {
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedServiceForInquiry, setSelectedServiceForInquiry] = useState<any>(null)

  // Use Strapi data if available, otherwise fallback to static data
  const categoriesData = serviceCategories && serviceCategories.length > 0 ? serviceCategories : fallbackServicesData;

  // Helper function to get image URL
  const getImageUrl = (url: string) => {
    return url.startsWith('http') ? url : `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`;
  };

  // Helper function to get icon component
  const getIconComponent = (iconName: string) => {
    return iconMap[iconName] || Package; // Default to Package if icon not found
  };

  const handleRequestInfoClick = (service: any) => {
    setSelectedServiceForInquiry(service)
    setIsModalOpen(true)
  }

  return (
    <>
      {/* Services Grid */}
      <main className="py-16 md:py-24">
        <div className="container mx-auto px-4 md:px-6">
          {categoriesData.map((category) => {
            const IconComponent = getIconComponent(category.icon);
            
            return (
              <section key={category.id} id={category.slug} className="mb-16 md:mb-20 scroll-mt-20">
                <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 md:mb-12">
                  <div className="mb-4 md:mb-0">
                    <div className="flex items-center mb-3">
                      <IconComponent className="w-8 h-8 md:w-10 md:h-10 text-printibay-orange mr-3" strokeWidth={1.5} />
                      <h2 className="font-heading text-3xl md:text-4xl font-bold text-printibay-charcoal">
                        {category.name}
                      </h2>
                    </div>
                    <p className="font-body text-base md:text-lg text-printibay-charcoal/70 max-w-2xl">
                      {category.description}
                    </p>
                  </div>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
                  {category.services.map((service) => (
                    <Card
                      key={service.id}
                      className="group bg-white shadow-lg hover:shadow-xl transition-all duration-300 ease-out transform hover:-translate-y-1 border border-printibay-gray-medium/20 hover:border-printibay-orange/40 flex flex-col overflow-hidden rounded-lg"
                    >
                      <div className="relative w-full h-48 bg-printibay-gray-medium/30 overflow-hidden">
                        <Image
                          src={getImageUrl(service.image.url)}
                          alt={service.image.alt || service.title}
                          layout="fill"
                          objectFit="cover"
                          className="group-hover:scale-105 transition-transform duration-300"
                          onError={(e) => {
                            e.currentTarget.src = '/placeholder.svg';
                          }}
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
            );
          })}
        </div>
      </main>

      <RequestInfoModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        serviceName={selectedServiceForInquiry?.title || null}
      />
    </>
  )
}
