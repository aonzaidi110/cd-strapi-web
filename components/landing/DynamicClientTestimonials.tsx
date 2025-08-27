"use client"

import { useCallback, useEffect, useState } from "react"
import { Card } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, Quote } from "lucide-react"
import useEmblaCarousel, { type EmblaOptionsType, type EmblaCarouselType } from "embla-carousel-react"
import Autoplay from "embla-carousel-autoplay"
import { Skeleton } from "@/components/ui/skeleton"
import { ClientTestimonial } from "@/lib/types/client-testimonial"

interface DynamicClientTestimonialsProps {
  clientTestimonials?: ClientTestimonial[] | null;
}

// Fallback static data (same as original)
const fallbackTestimonialsData = [
  {
    id: 1,
    clientName: "Ahmed Al-Fahad",
    avatarFallback: "AA",
    quote: "Creative Design's phenolic tags are unmatched in durability. They've become essential for our industrial sites, streamlining operations and enhancing safety significantly.",
    industry: "Energy Sector",
    clientLogo: undefined,
    displayOrder: 1,
    featured: true,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
  {
    id: 2,
    clientName: "Fatima Khalil",
    avatarFallback: "FK",
    quote: "The vehicle wraps transformed our delivery fleet into mobile advertisements. We've seen a noticeable increase in inquiries and brand recognition across the city!",
    industry: "Retail & Logistics",
    clientLogo: undefined,
    displayOrder: 2,
    featured: true,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
  {
    id: 3,
    clientName: "Youssef Ibrahim",
    avatarFallback: "YI",
    quote: "Their attention to detail on our engraved signage for the new corporate office was exceptional. Truly premium quality that reflects our brand's standards.",
    industry: "Real Estate Development",
    clientLogo: undefined,
    displayOrder: 3,
    featured: true,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
  {
    id: 4,
    clientName: "Layla Hassan",
    avatarFallback: "LH",
    quote: "Fast turnaround and excellent quality for our event banners and promotional materials. Creative Design is our go-to partner for all major events.",
    industry: "Event Management",
    clientLogo: undefined,
    displayOrder: 4,
    featured: true,
    createdAt: "",
    updatedAt: "",
    publishedAt: "",
  },
  {
    id: 5,
    clientName: "Omar Abdullah",
    avatarFallback: "OA",
    quote: "The durability of their site signage and vehicle branding has been impressive, even in harsh weather conditions. Reliable and professional service every time.",
    industry: "Construction & Engineering",
    clientLogo: undefined,
    displayOrder: 5,
    featured: true,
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

export default function DynamicClientTestimonials({ clientTestimonials }: DynamicClientTestimonialsProps) {
  const [isLoading, setIsLoading] = useState(true)
  const [emblaRef, emblaApi] = useEmblaCarousel(OPTIONS, [Autoplay({ delay: 5000, stopOnInteraction: true })])
  const [prevBtnDisabled, setPrevBtnDisabled] = useState(true)
  const [nextBtnDisabled, setNextBtnDisabled] = useState(true)

  // Use Strapi data if available, otherwise fallback to static data
  const testimonialsData = clientTestimonials && clientTestimonials.length > 0 ? clientTestimonials : fallbackTestimonialsData;

  // Helper function to get image URL
  const getImageUrl = (url: string) => {
    return url.startsWith('http') ? url : `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`;
  };

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 3300)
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

  const SkeletonTestimonialCard = () => (
    <Card className="h-full bg-white/70 backdrop-blur-sm border border-printibay-gray-medium/10 rounded-xl shadow-lg flex flex-col p-6 md:p-8">
      <Skeleton className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-printibay-gray-medium/30 mb-5" />
      <div className="space-y-3 mb-6 flex-grow">
        <Skeleton className="h-4 w-full rounded bg-printibay-gray-medium/30" />
        <Skeleton className="h-4 w-full rounded bg-printibay-gray-medium/30" />
        <Skeleton className="h-4 w-5/6 rounded bg-printibay-gray-medium/30" />
      </div>
      <div className="flex items-center mt-auto pt-5 border-t border-printibay-gray-medium/20">
        <Skeleton className="w-12 h-12 md:w-14 md:h-14 rounded-full mr-4 bg-printibay-gray-medium/30" />
        <div className="space-y-2">
          <Skeleton className="h-5 w-36 rounded bg-printibay-gray-medium/30" />
          <Skeleton className="h-4 w-28 rounded bg-printibay-gray-medium/30" />
        </div>
      </div>
    </Card>
  )

  if (isLoading) {
    return (
      <section
        id="testimonials"
        className="section-padding bg-gradient-to-br from-printibay-white via-printibay-gray-soft/40 to-printibay-white relative overflow-hidden"
      >
        <div className="container">
          <div className="text-center mb-12 md:mb-16">
            <Skeleton className="h-10 w-3/5 md:w-2/5 mx-auto mb-4 rounded bg-printibay-gray-medium/30" />
            <Skeleton className="h-5 w-4/5 md:w-3/5 mx-auto rounded bg-printibay-gray-medium/30" />
          </div>
          <div className="relative">
            <div className="flex -ml-4">
              {Array.from({ length: 3 }).map((_, index) => (
                <div
                  key={index}
                  className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4 py-2"
                >
                  <SkeletonTestimonialCard />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
    )
  }

  return (
    <section
      id="testimonials"
      className="section-padding bg-gradient-to-br from-printibay-white via-printibay-gray-soft/40 to-printibay-white relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute -top-1/3 -left-1/4 w-3/5 h-3/5 bg-printibay-orange/5 rounded-full blur-3xl opacity-70"></div>
      <div className="absolute -bottom-1/3 -right-1/4 w-3/5 h-3/5 bg-printibay-charcoal/5 rounded-full blur-3xl opacity-60"></div>

      <div className="container relative z-10">
        {/* Enhanced header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-printibay-orange"></div>
            <span className="text-printibay-orange font-mono text-xs tracking-[0.2em] uppercase font-semibold">
              Client Voices
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-printibay-orange"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-printibay-charcoal mb-6 tracking-tight">
            Trusted by Leading Brands
          </h2>
          <p className="text-lg text-printibay-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Hear what our clients in Saudi Arabia say about our commitment to quality, innovation, and service.
          </p>
        </div>

        <div className="relative">
          <div className="overflow-hidden -mx-2 md:-mx-4" ref={emblaRef}>
            <div className="flex -ml-4">
              {testimonialsData.map((testimonial) => (
                <div
                  key={testimonial.id}
                  className="flex-[0_0_100%] sm:flex-[0_0_50%] md:flex-[0_0_50%] lg:flex-[0_0_33.33%] pl-4 py-2"
                >
                  <Card className="h-full bg-white/80 backdrop-blur-md border border-printibay-gray-medium/20 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 ease-out transform hover:-translate-y-1.5 flex flex-col p-6 md:p-8 relative overflow-hidden group">
                    <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-printibay-orange via-printibay-orange/70 to-transparent opacity-80 group-hover:opacity-100 transition-opacity duration-300"></div>
                    <Quote className="w-10 h-10 md:w-12 md:h-12 text-printibay-orange/25 mb-5 md:mb-6 transform scale-x-[-1] group-hover:text-printibay-orange/30 transition-colors duration-300" />
                    <p className="font-body text-base md:text-lg text-printibay-charcoal/90 leading-relaxed mb-8 flex-grow">
                      "{testimonial.quote}"
                    </p>
                    <div className="flex items-center mt-auto pt-6 border-t border-printibay-gray-medium/30">
                      {/* Client Logo or Avatar Fallback */}
                      {testimonial.clientLogo ? (
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full overflow-hidden mr-4 shadow-md bg-white flex items-center justify-center">
                          <img
                            src={getImageUrl(testimonial.clientLogo.url)}
                            alt={testimonial.clientLogo.alt || testimonial.clientName}
                            className="w-full h-full object-contain"
                            onError={(e) => {
                              // Fallback to avatar if image fails
                              e.currentTarget.style.display = 'none';
                              const fallback = e.currentTarget.nextElementSibling as HTMLElement;
                              if (fallback) fallback.style.display = 'flex';
                            }}
                          />
                          <div 
                            className="w-full h-full bg-gradient-to-br from-printibay-orange to-orange-500 text-printibay-white flex items-center justify-center font-heading text-xl md:text-2xl"
                            style={{ display: 'none' }}
                          >
                            {testimonial.avatarFallback}
                          </div>
                        </div>
                      ) : (
                        <div className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-printibay-orange to-orange-500 text-printibay-white flex items-center justify-center font-heading text-xl md:text-2xl mr-4 shadow-md">
                          {testimonial.avatarFallback}
                        </div>
                      )}
                      <div>
                        <h4 className="font-heading text-lg md:text-xl font-bold text-printibay-charcoal group-hover:text-printibay-orange transition-colors duration-300">
                          {testimonial.clientName}
                        </h4>
                        <p className="font-body text-sm text-printibay-orange font-medium">{testimonial.industry}</p>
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
            disabled={prevBtnDisabled}
            className="absolute top-1/2 -translate-y-1/2 left-[-20px] md:left-[-28px] z-10 w-11 h-11 md:w-12 md:h-12 rounded-full border-2 border-printibay-orange/40 hover:border-printibay-orange bg-white/80 backdrop-blur-sm hover:bg-printibay-orange/10 text-printibay-orange transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Previous Testimonial"
          >
            <ArrowLeft className="h-5 w-5 md:h-6 md:w-6" />
          </Button>
          <Button
            variant="outline"
            size="icon"
            onClick={scrollNext}
            disabled={nextBtnDisabled}
            className="absolute top-1/2 -translate-y-1/2 right-[-20px] md:right-[-28px] z-10 w-11 h-11 md:w-12 md:h-12 rounded-full border-2 border-printibay-orange/40 hover:border-printibay-orange bg-white/80 backdrop-blur-sm hover:bg-printibay-orange/10 text-printibay-orange transition-all duration-300 shadow-lg hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
            aria-label="Next Testimonial"
          >
            <ArrowRight className="h-5 w-5 md:h-6 md:w-6" />
          </Button>
        </div>
        {/* Bottom decorative element */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-printibay-charcoal/20 to-transparent"></div>
            <span className="text-printibay-charcoal/40 font-mono text-xs tracking-widest uppercase">
              Real Experiences, Real Results
            </span>
            <div className="w-20 h-px bg-gradient-to-l from-transparent via-printibay-charcoal/20 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
