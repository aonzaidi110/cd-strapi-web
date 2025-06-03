"use client"
import type React from "react"
import { Zap, HardHat, Briefcase, Presentation, Store, Users } from "lucide-react"
import { useState, useEffect } from "react"
import { Skeleton } from "@/components/ui/skeleton"

interface IndustryItem {
  icon: React.ElementType
  name: string
  focus: string
}

const industriesData: IndustryItem[] = [
  { icon: Zap, name: "Electrical & Industrial", focus: "Engraved metal IDs" },
  { icon: HardHat, name: "Construction", focus: "Vehicle branding" },
  { icon: Briefcase, name: "Corporate", focus: "Cards, letterheads" },
  { icon: Presentation, name: "Exhibitions", focus: "Banners, stands" },
  { icon: Store, name: "Retail", focus: "Wall signs, packaging" },
  { icon: Users, name: "Events", focus: "Badges, lanyards, PVC patches" },
]

export default function IndustriesServed() {
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false)
    }, 2700) // Simulate loading time
    return () => clearTimeout(timer)
  }, [])

  if (isLoading) {
    return (
      <section id="industries" className="section-padding bg-printibay-gray-soft">
        <div className="container">
          <Skeleton className="h-10 w-3/5 md:w-2/5 mx-auto mb-4 rounded" /> {/* Title placeholder */}
          <Skeleton className="h-5 w-4/5 md:w-3/5 mx-auto mb-10 md:mb-12 rounded" /> {/* Subtitle placeholder */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div key={index} className="bg-printibay-white p-4 md:p-6 rounded-lg shadow-subtle text-center">
                <Skeleton className="w-14 h-14 md:w-16 md:h-16 rounded-full mx-auto mb-3 md:mb-4" />{" "}
                {/* Icon placeholder */}
                <Skeleton className="h-5 w-3/4 mx-auto mb-1 rounded" /> {/* Name placeholder */}
                <Skeleton className="h-3 w-1/2 mx-auto rounded" /> {/* Focus placeholder */}
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="industries" className="section-padding bg-printibay-gray-soft">
      <div className="container">
        <h2 className="section-title">We Serve Every Sector</h2>
        <p className="section-subtitle">
          Providing tailored printing and branding solutions across diverse industries in Saudi Arabia.
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {industriesData.map((industry) => (
            <div
              key={industry.name}
              className="group bg-printibay-white p-4 md:p-6 rounded-lg shadow-subtle hover:shadow-subtle-hover transition-all duration-300 ease-out text-center transform hover:-translate-y-1"
            >
              <div className="w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center bg-printibay-orange/10 group-hover:bg-printibay-orange/20 transition-colors mx-auto mb-3 md:mb-4">
                <industry.icon className="w-7 h-7 md:w-8 md:h-8 text-printibay-orange" strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-sm md:text-base font-semibold text-printibay-charcoal mb-1">
                {industry.name}
              </h3>
              <p className="font-body text-xs text-printibay-charcoal/60">{industry.focus}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
