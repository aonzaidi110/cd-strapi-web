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
    <section
      id="industries"
      className="section-padding bg-gradient-to-br from-printibay-white via-printibay-gray-soft/30 to-printibay-white relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute top-1/4 left-0 w-64 h-64 bg-printibay-orange/3 rounded-full blur-3xl -translate-x-1/2"></div>
      <div className="absolute bottom-1/4 right-0 w-80 h-80 bg-printibay-charcoal/3 rounded-full blur-3xl translate-x-1/2"></div>

      {/* Geometric pattern overlay */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fillRule='evenodd'%3E%3Cg fill='%23333333' fillOpacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2V6h4V4h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2V6h4V4H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")`,
            backgroundSize: "60px 60px",
          }}
        ></div>
      </div>

      <div className="container relative z-10">
        {/* Enhanced header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-printibay-orange"></div>
            <span className="text-printibay-orange font-mono text-xs tracking-[0.2em] uppercase font-semibold">
              Industry Focus
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-printibay-orange"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-printibay-charcoal mb-6 tracking-tight">
            We Serve Every Sector
          </h2>
          <p className="text-lg text-printibay-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Providing tailored printing and branding solutions across diverse industries in Saudi Arabia.
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-6">
          {industriesData.map((industry, index) => (
            <div
              key={industry.name}
              className="group relative bg-white p-4 md:p-6 rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 ease-out text-center transform hover:-translate-y-3 border border-printibay-gray-medium/20 hover:border-printibay-orange/30 overflow-hidden"
            >
              {/* Background gradient overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-printibay-orange/5 via-transparent to-printibay-charcoal/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>

              {/* Industry number indicator */}
              <div className="absolute top-2 right-2 w-6 h-6 bg-printibay-orange/10 text-printibay-orange text-xs font-bold rounded-full flex items-center justify-center group-hover:bg-printibay-orange group-hover:text-white transition-all duration-300">
                {index + 1}
              </div>

              <div className="relative z-10">
                <div className="w-14 h-14 md:w-16 md:h-16 rounded-2xl flex items-center justify-center bg-gradient-to-br from-printibay-orange/10 to-printibay-orange/5 group-hover:from-printibay-orange/20 group-hover:to-printibay-orange/10 transition-all duration-300 mx-auto mb-3 md:mb-4 group-hover:scale-110 group-hover:rotate-3 shadow-lg">
                  <industry.icon
                    className="w-7 h-7 md:w-8 md:h-8 text-printibay-orange group-hover:scale-110 transition-transform duration-300"
                    strokeWidth={1.5}
                  />
                </div>
                <h3 className="font-heading text-sm md:text-base font-semibold text-printibay-charcoal mb-1 group-hover:text-printibay-orange transition-colors duration-300">
                  {industry.name}
                </h3>
                <p className="font-body text-xs text-printibay-charcoal/60 group-hover:text-printibay-charcoal/80 transition-colors duration-300">
                  {industry.focus}
                </p>
              </div>

              {/* Decorative corner accent */}
              <div className="absolute bottom-0 left-0 w-8 h-8 bg-gradient-to-tr from-printibay-orange/20 to-transparent rounded-tr-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        {/* Bottom decorative element */}
        <div className="text-center mt-16">
          <div className="inline-flex items-center gap-4">
            <div className="w-20 h-px bg-gradient-to-r from-transparent via-printibay-charcoal/30 to-transparent"></div>
            <span className="text-printibay-charcoal/50 font-mono text-xs tracking-widest uppercase">
              Tailored Solutions for Every Industry
            </span>
            <div className="w-20 h-px bg-gradient-to-l from-transparent via-printibay-charcoal/30 to-transparent"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
