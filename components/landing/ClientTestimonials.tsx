"use client"

import { useCallback, useEffect, useState } from "react"
import Image from "next/image"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Quote } from "lucide-react"
import useEmblaCarousel, { type EmblaOptionsType } from "embla-carousel-react"
import { Skeleton } from "@/components/ui/skeleton"

interface TestimonialItem {
  id: string
  clientName: string
  logoQuery?: string
  logoName?: string
  avatarFallback: string
  quote: string
  industry: string
}

const testimonialsData: TestimonialItem[] = [
  {
    id: "t1",
    clientName: "Ahmed Al-Fahad",
    logoQuery: "Modern, abstract logo for an energy sector company, orange and charcoal colors",
    logoName: "client-logo-energy.png",
    avatarFallback: "AA",
    quote:
      "Creative Design's phenolic tags are unmatched in durability. They've become essential for our industrial sites.",
    industry: "Energy Sector",
  },
  {
    id: "t2",
    clientName: "Fatima Khalil",
    avatarFallback: "FK", // No logo, will use fallback
    quote:
      "The vehicle wraps transformed our delivery fleet into mobile advertisements. We've seen a noticeable increase in inquiries!",
    industry: "Retail & Logistics",
  },
  {
    id: "t3",
    clientName: "Youssef Ibrahim",
    logoQuery: "Elegant, minimalist logo for a real estate development company, charcoal and silver",
    logoName: "client-logo-realestate.png",
    avatarFallback: "YI",
    quote:
      "Their attention to detail on our engraved signage for the new corporate office was exceptional. Truly premium quality.",
    industry: "Real Estate Development",
  },
  {
    id: "t4",
    clientName: "Layla Hassan",
    logoQuery: "Vibrant and dynamic logo for an event management company, using printibay orange",
    logoName: "client-logo-events.png",
    avatarFallback: "LH",
    quote:
      "Fast turnaround and excellent quality for our event banners and promotional materials. Creative Design is our go-to partner.",
    industry: "Event Management",
  },
]

const OPTIONS: EmblaOptionsType = {
  loop: true,
  align: "start",
}

export default function ClientTestimonials() {
  const [isLoading, setIsLoading] = useState(true)
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS)

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3300)
    return () => clearTimeout(timer)
  }, [])

  const scrollPrev = useCallback(() => emblaApi && emblaApi.scrollPrev(), [emblaApi])
  const scrollNext = useCallback(() => emblaApi && emblaApi.scrollNext(), [emblaApi])

  const SkeletonTestimonialCard = () => (
    <Card className="h-full shadow-subtle flex flex-col p-6 md:p-8">
      <Skeleton className="w-8 h-8 mb-4 rounded" /> {/* Quote icon placeholder */}
      <div className="space-y-2 mb-6 flex-grow">
        <Skeleton className="h-4 w-full rounded" />
        <Skeleton className="h-4 w-full rounded" />
        <Skeleton className="h-4 w-3/4 rounded" />
      </div>
      <div className="flex items-center mt-auto pt-4 border-t border-printibay-gray-medium/50">
        <Skeleton className="w-12 h-12 rounded-full mr-3" /> {/* Avatar/Logo placeholder */}
        <div className="space-y-1">
          <Skeleton className="h-5 w-32 rounded" /> {/* Name placeholder */}
          <Skeleton className="h-3 w-24 rounded" /> {/* Industry placeholder */}
        </div>
      </div>
    </Card>
  )

  if (isLoading) {
    return (
      <section id="testimonials" className="section-padding bg-printibay-gray-soft">
        <div className="container">
          <Skeleton className="h-10 w-3/5 md:w-2/5 mx-auto mb-4 rounded" /> {/* Title placeholder */}
          <Skeleton className="h-5 w-4/5 md:w-3/5 mx-auto mb-10 md:mb-12 rounded" /> {/* Subtitle placeholder */}
          <div className="relative">
            <div className="flex -ml-4">
              {Array.from({ length: 3 }).map(
                (
                  _,
                  index, // Show 3 skeleton cards
                ) => (
                  <div key={index} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4">
                    <SkeletonTestimonialCard />
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="testimonials" className="section-padding bg-printibay-gray-soft">
      <div className="container">
        <h2 className="section-title">Trusted by Leading Brands</h2>
        <p className="section-subtitle">
          Hear what our clients in Saudi Arabia say about our commitment to quality and service.
        </p>

        <div className="relative">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex -ml-4">
              {testimonialsData.map((testimonial) => (
                <div key={testimonial.id} className="flex-[0_0_100%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4">
                  <Card className="h-full shadow-subtle flex flex-col p-6 md:p-8">
                    <Quote className="w-8 h-8 text-printibay-orange/30 mb-4 transform scale-x-[-1]" />
                    <p className="font-body text-base text-printibay-charcoal/80 leading-relaxed mb-6 flex-grow">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center mt-auto pt-4 border-t border-printibay-gray-medium/50">
                      {testimonial.logoName ? (
                        <div className="relative w-12 h-12 rounded-full overflow-hidden mr-3 bg-printibay-gray-medium">
                          <Image
                            src={`/images/clients/${testimonial.logoName}`}
                            alt={`${testimonial.clientName} logo`}
                            layout="fill"
                            objectFit="contain"
                            className="p-1"
                          />
                        </div>
                      ) : (
                        <div className="w-12 h-12 rounded-full bg-printibay-orange text-printibay-white flex items-center justify-center font-heading text-lg mr-3">
                          {testimonial.avatarFallback}
                        </div>
                      )}
                      <div>
                        <h4 className="font-heading text-md font-semibold text-printibay-charcoal">
                          {testimonial.clientName}
                        </h4>
                        <p className="font-body text-xs text-printibay-orange">{testimonial.industry}</p>
                      </div>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollPrev}
            className="absolute top-1/2 -translate-y-1/2 left-[-16px] md:left-[-24px] z-10 bg-printibay-white shadow-md hover:bg-printibay-gray-soft"
            aria-label="Previous Testimonial"
          >
            <ArrowLeft className="h-5 w-5" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollNext}
            className="absolute top-1/2 -translate-y-1/2 right-[-16px] md:right-[-24px] z-10 bg-printibay-white shadow-md hover:bg-printibay-gray-soft"
            aria-label="Next Testimonial"
          >
            <ArrowRight className="h-5 w-5" />
          </Button>
        </div>
      </div>
    </section>
  )
}
