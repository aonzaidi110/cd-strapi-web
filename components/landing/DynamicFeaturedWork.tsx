"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Eye } from "lucide-react"
import useEmblaCarousel, { type EmblaOptionsType, type EmblaCarouselType } from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { Skeleton } from "@/components/ui/skeleton"
import { FeaturedWork } from "@/lib/types/featured-work"

interface DynamicFeaturedWorkProps {
  featuredWorks?: FeaturedWork[] | null;
}

// Fallback static data (same as original)
const fallbackWorkData = [
  {
    id: 1,
    title: "Antique Brass Tag Project",
    description: "Label plate for HVAC panels",
    tag: "Antique Brass Tag",
    image: {
      url: "/placeholder.svg?height=300&width=400&query=Detailed%20antique%20brass%20tag%20label%20plate%20for%20HVAC%20panels%2C%20showing%20fine%20engraving",
      alt: "Antique brass tag",
      width: 400,
      height: 300,
    },
    projectLink: "/gallery/antique-brass-tag",
    displayOrder: 1,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
  {
    id: 2,
    title: "Fleet Vehicle Wrap",
    description: "Full branding for logistics company",
    tag: "Fleet Vehicle Wrap",
    image: {
      url: "/placeholder.svg?height=300&width=400&query=Full%20vehicle%20wrap%20on%20a%20delivery%20van%20for%20a%20logistics%20company%2C%20dynamic%20and%20colorful",
      alt: "Vehicle wrap",
      width: 400,
      height: 300,
    },
    projectLink: "/gallery/fleet-vehicle-wrap",
    displayOrder: 2,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
  {
    id: 3,
    title: "Acrylic Office Signage",
    description: "Reception area 3D logo",
    tag: "Acrylic Office Signage",
    image: {
      url: "/placeholder.svg?height=300&width=400&query=3D%20acrylic%20logo%20signage%20in%20a%20modern%20office%20reception%20area%2C%20well-lit",
      alt: "Acrylic signage",
      width: 400,
      height: 300,
    },
    projectLink: "/gallery/acrylic-office-signage",
    displayOrder: 3,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
];

const OPTIONS: EmblaOptionsType = {
  loop: true,
  align: "start",
  slidesToScroll: 1,
}

export default function DynamicFeaturedWork({ featuredWorks }: DynamicFeaturedWorkProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS, [Autoplay({ delay: 4500, stopOnInteraction: true })])
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true)

  // Use Strapi data if available, otherwise fallback to static data
  const workData = featuredWorks && featuredWorks.length > 0 ? featuredWorks : fallbackWorkData;

  // Helper function to get image URL
  const getImageUrl = (url: string) => {
    return url.startsWith('http') ? url : `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`;
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 2900)
    return () => clearTimeout(timer)
  }, [])

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])

  const onSelect = useCallback((emblaApi: EmblaCarouselType) => {
    setPrevBtnDisabled(!emblaApi.canScrollPrev())
    setNextBtnDisabled(!emblaApi.canScrollNext())
  }, [])

  useEffect(() => {
    if (!emblaApi) return
    onSelect(emblaApi)
    emblaApi.on("reInit", onSelect)
    emblaApi.on("select", onSelect)
  }, [emblaApi, onSelect])

  const SkeletonFeaturedCard = () => (
    <Card className="overflow-hidden shadow-subtle bg-white/50">
      <Skeleton className="w-full aspect-[4/3] bg-printibay-gray-medium/30" />
      <CardContent className="p-4 space-y-2">
        <Skeleton className="h-4 w-1/3 rounded-full bg-printibay-gray-medium/30" />
        <Skeleton className="h-5 w-3/4 rounded bg-printibay-gray-medium/30" />
      </CardContent>
    </Card>
  )

  if (isLoading) {
    return (
      <section id="gallery" className="section-padding bg-printibay-gray-soft/50 overflow-hidden">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-10">
            <div>
              <Skeleton className="h-10 w-3/4 md:w-96 mb-2 rounded bg-printibay-gray-medium/30" />
              <Skeleton className="h-5 w-full md:w-[500px] rounded bg-printibay-gray-medium/30" />
            </div>
            <div className="hidden md:flex items-center gap-2 mt-4 md:mt-0">
              <Skeleton className="h-10 w-10 rounded-full bg-printibay-gray-medium/30" />
              <Skeleton className="h-10 w-10 rounded-full bg-printibay-gray-medium/30" />
            </div>
          </div>
          <div className="flex touch-pan-y -ml-4">
            {Array.from({ length: 4 }).map((_, index) => (
              <div
                key={index}
                className="flex-[0_0_90%] sm:flex-[0_0_50%] md:flex-[0_0_40%] lg:flex-[0_0_33.33%] xl:flex-[0_0_25%] pl-4"
              >
                <SkeletonFeaturedCard />
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="gallery"
      className="section-padding bg-gradient-to-br from-printibay-gray-soft/30 via-white to-printibay-gray-soft/30 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute -top-24 -right-24 w-[400px] h-[400px] md:w-[500px] md:h-[500px] bg-printibay-orange/15 rounded-full blur-3xl opacity-70"></div>
      <div className="absolute -bottom-32 -left-32 w-[450px] h-[450px] md:w-[550px] md:h-[550px] bg-printibay-charcoal/10 rounded-full blur-3xl opacity-60"></div>

      <div className="container relative z-10">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 md:mb-16">
          <div className="text-center md:text-left">
            <div className="inline-flex items-center gap-3 mb-4 md:mb-5">
              <div className="w-14 h-1 bg-gradient-to-r from-transparent to-printibay-orange rounded-full"></div>
              <span className="text-printibay-orange font-mono text-sm tracking-[0.25em] uppercase font-semibold">
                Showcase
              </span>
              <div className="w-14 h-1 bg-gradient-to-l from-transparent to-printibay-orange rounded-full md:hidden"></div>
            </div>
            <h2 className="font-heading text-4xl sm:text-5xl md:text-[3.5rem] font-bold text-printibay-charcoal mb-3 md:mb-4 tracking-tighter leading-tight">
              Our Finest Creations
            </h2>
            <p className="font-body text-base sm:text-lg text-printibay-charcoal/70 max-w-xl leading-relaxed">
              Explore a curated selection of projects that highlight our dedication to quality and innovation.
            </p>
          </div>
          <div className="flex items-center gap-3 mt-6 md:mt-0">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              disabled={prevBtnDisabled}
              aria-label="Previous Work"
              className="w-12 h-12 rounded-full border-2 border-printibay-orange/40 hover:border-printibay-orange hover:bg-printibay-orange/10 text-printibay-orange transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              disabled={nextBtnDisabled}
              aria-label="Next Work"
              className="w-12 h-12 rounded-full border-2 border-printibay-orange/40 hover:border-printibay-orange hover:bg-printibay-orange/10 text-printibay-orange transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden -mx-4" ref={emblaRef}>
          <div className="flex touch-pan-y -ml-4">
            {workData.map((item) => (
              <div
                key={item.id}
                className="flex-[0_0_90%] sm:flex-[0_0_50%] md:flex-[0_0_40%] lg:flex-[0_0_33.33%] xl:flex-[0_0_25%] pl-4 py-2"
              >
                <Link href={item.projectLink} className="group block">
                  <Card className="overflow-hidden shadow-lg hover:shadow-printibay-orange/25 transition-all duration-300 ease-out transform hover:-translate-y-2.5 border border-white/20 bg-white/70 backdrop-blur-xl group relative rounded-xl">
                    <div className="relative w-full aspect-[4/3] bg-printibay-gray-medium overflow-hidden ring-1 ring-inset ring-white/10">
                      <Image
                        src={getImageUrl(item.image.url)}
                        alt={item.image.alt || item.description}
                        layout="fill"
                        objectFit="cover"
                        className="group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          e.currentTarget.src = '/placeholder.svg';
                        }}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent opacity-0 group-hover:opacity-70 transition-opacity duration-300"></div>
                      <div className="absolute top-3.5 left-3.5 bg-printibay-orange/90 backdrop-blur-sm text-white text-[11px] font-semibold px-3.5 py-1.5 rounded-full border border-white/30 shadow-md">
                        {item.tag}
                      </div>
                    </div>
                    <CardContent className="p-5 relative">
                      <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-printibay-orange via-printibay-orange/70 to-transparent opacity-70 group-hover:opacity-100 transition-opacity duration-300"></div>
                      <h3 className="font-heading text-lg font-semibold text-printibay-charcoal group-hover:text-printibay-orange transition-colors duration-300 leading-tight mt-1.5">
                        {item.description}
                      </h3>
                      <div className="flex items-center mt-3 text-printibay-orange/80 group-hover:text-printibay-orange text-sm font-medium opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-y-1 group-hover:translate-y-0">
                        <Eye className="w-4 h-4 mr-1.5" />
                        <span>View Project</span>
                      </div>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            ))}
          </div>
        </div>
        
        {/* Mobile navigation buttons */}
        <div className="flex md:hidden items-center justify-center gap-3 mt-8">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollPrev}
            disabled={prevBtnDisabled}
            aria-label="Previous Work"
            className="w-12 h-12 rounded-full border-2 border-printibay-orange/40 hover:border-printibay-orange hover:bg-printibay-orange/10 text-printibay-orange transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollNext}
            disabled={nextBtnDisabled}
            aria-label="Next Work"
            className="w-12 h-12 rounded-full border-2 border-printibay-orange/40 hover:border-printibay-orange hover:bg-printibay-orange/10 text-printibay-orange transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
        
        {/* Bottom decoration */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-printibay-charcoal/20 to-transparent"></div>
            <span className="text-printibay-charcoal/40 font-mono text-xs tracking-widest uppercase">
              Crafted with Excellence
            </span>
            <div className="w-20 h-px bg-gradient-to-l from-transparent via-printibay-charcoal/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
