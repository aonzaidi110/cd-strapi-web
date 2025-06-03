"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Card, CardContent } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight } from "lucide-react"
import useEmblaCarousel, { type EmblaOptionsType, type EmblaCarouselType } from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { Skeleton } from "@/components/ui/skeleton"

interface WorkItem {
  id: string
  imageQuery: string
  imageName: string
  tag: string
  description: string
  link: string
}

const featuredWorkData: WorkItem[] = [
  {
    id: "fw1",
    imageQuery: "Detailed antique brass tag label plate for HVAC panels, showing fine engraving",
    imageName: "portfolio-antique-brass-tag.jpg",
    tag: "Antique Brass Tag",
    description: "Label plate for HVAC panels",
    link: "/gallery/antique-brass-tag",
  },
  {
    id: "fw2",
    imageQuery: "Full vehicle wrap on a delivery van for a logistics company, dynamic and colorful",
    imageName: "portfolio-fleet-vehicle-wrap.jpg",
    tag: "Fleet Vehicle Wrap",
    description: "Full branding for logistics company",
    link: "/gallery/fleet-vehicle-wrap",
  },
  {
    id: "fw3",
    imageQuery: "3D acrylic logo signage in a modern office reception area, well-lit",
    imageName: "portfolio-acrylic-office-signage.jpg",
    tag: "Acrylic Office Signage",
    description: "Reception area 3D logo",
    link: "/gallery/acrylic-office-signage",
  },
  {
    id: "fw4",
    imageQuery: "Close-up of durable stainless steel tags for industrial machinery, clear engraving",
    imageName: "portfolio-stainless-steel-tags.jpg",
    tag: "Stainless Steel Tags",
    description: "Durable tags for machinery",
    link: "/gallery/stainless-steel-tags",
  },
  {
    id: "fw5",
    imageQuery: "Elegant custom retail packaging boxes for a boutique product, high-quality print",
    imageName: "portfolio-custom-retail-packaging.jpg",
    tag: "Custom Retail Packaging",
    description: "Boutique product boxes",
    link: "/gallery/custom-retail-packaging",
  },
  {
    id: "fw6",
    imageQuery: "Portable roll-up banner stand displayed at a trade show, vibrant graphics",
    imageName: "portfolio-event-banner-stand.jpg",
    tag: "Event Banner Stand",
    description: "Roll-up banner for trade show",
    link: "/gallery/event-banner-stand",
  },
]

const OPTIONS: EmblaOptionsType = {
  loop: true,
  align: "start",
  slidesToScroll: 1,
}

export default function FeaturedWork() {
  const [isLoading, setIsLoading] = useState(true)
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS, [Autoplay({ delay: 5000, stopOnInteraction: true })])
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true)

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
    <Card className="overflow-hidden shadow-subtle">
      <Skeleton className="w-full aspect-[4/3]" />
      <CardContent className="p-4 space-y-2">
        <Skeleton className="h-4 w-1/3 rounded-full" />
        <Skeleton className="h-5 w-3/4 rounded" />
      </CardContent>
    </Card>
  )

  if (isLoading) {
    return (
      <section id="gallery" className="section-padding bg-printibay-white overflow-hidden">
        <div className="container">
          <div className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-10">
            <div>
              <Skeleton className="h-10 w-3/4 md:w-96 mb-2 rounded" /> {/* Title placeholder */}
              <Skeleton className="h-5 w-full md:w-[500px] rounded" /> {/* Subtitle placeholder */}
            </div>
            <div className="hidden md:flex items-center gap-2 mt-4 md:mt-0">
              <Skeleton className="h-10 w-10 rounded-full" />
              <Skeleton className="h-10 w-10 rounded-full" />
            </div>
          </div>
          <div className="flex touch-pan-y -ml-4">
            {Array.from({ length: 4 }).map(
              (
                _,
                index, // Show 4 skeleton cards
              ) => (
                <div
                  key={index}
                  className="flex-[0_0_90%] sm:flex-[0_0_50%] md:flex-[0_0_40%] lg:flex-[0_0_33.33%] xl:flex-[0_0_25%] pl-4"
                >
                  <SkeletonFeaturedCard />
                </div>
              ),
            )}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="gallery" className="section-padding bg-printibay-white overflow-hidden">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center mb-8 md:mb-10">
          <div>
            <h2 className="section-title text-left !mb-2">Some of Our Best Work</h2>
            <p className="font-body text-base text-printibay-charcoal/70 max-w-xl text-center md:text-left">
              A glimpse into our portfolio of high-quality printing and branding projects.
            </p>
          </div>
          <div className="hidden md:flex items-center gap-2 mt-4 md:mt-0">
            <Button
              variant="outline"
              size="icon"
              onClick={scrollPrev}
              disabled={prevBtnDisabled}
              aria-label="Previous Work"
            >
              <ArrowLeft className="h-5 w-5" />
            </Button>
            <Button
              variant="outline"
              size="icon"
              onClick={scrollNext}
              disabled={nextBtnDisabled}
              aria-label="Next Work"
            >
              <ArrowRight className="h-5 w-5" />
            </Button>
          </div>
        </div>

        <div className="overflow-hidden -mx-4" ref={emblaRef}>
          <div className="flex touch-pan-y -ml-4">
            {featuredWorkData.map((item) => (
              <div
                key={item.id}
                className="flex-[0_0_90%] sm:flex-[0_0_50%] md:flex-[0_0_40%] lg:flex-[0_0_33.33%] xl:flex-[0_0_25%] pl-4"
              >
                <Link href={item.link} className="group block">
                  <Card className="overflow-hidden shadow-subtle hover:shadow-subtle-hover transition-all duration-300 ease-out transform hover:-translate-y-1">
                    <div className="relative w-full aspect-[4/3] bg-printibay-gray-medium">
                      <Image
                        src={`/images/portfolio/${item.imageName}`}
                        alt={item.description}
                        layout="fill"
                        objectFit="cover"
                        className="group-hover:scale-105 transition-transform duration-300"
                        // query={item.imageQuery} // Removed as it's not a valid prop for Image component
                      />
                    </div>
                    <CardContent className="p-4">
                      <span className="inline-block bg-printibay-orange/10 text-printibay-orange text-xs font-medium px-2 py-0.5 rounded-full mb-2">
                        {item.tag}
                      </span>
                      <h3 className="font-heading text-base font-semibold text-printibay-charcoal group-hover:text-printibay-orange transition-colors">
                        {item.description}
                      </h3>
                    </CardContent>
                  </Card>
                </Link>
              </div>
            ))}
          </div>
        </div>
        <div className="flex md:hidden items-center justify-center gap-2 mt-6">
          <Button
            variant="outline"
            size="icon"
            onClick={scrollPrev}
            disabled={prevBtnDisabled}
            aria-label="Previous Work"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Button variant="outline" size="icon" onClick={scrollNext} disabled={nextBtnDisabled} aria-label="Next Work">
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
