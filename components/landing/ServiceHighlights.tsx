import Link from "next/link"
import type React from "react"
import { Tag, CheckSquare, Palette, Layers3 } from "lucide-react" // Using more specific icons

interface ServiceHighlightItem {
  icon: React.ElementType
  title: string
  items: string[]
  bgColor: string
  iconColor: string
  link: string
}

const serviceHighlightsData: ServiceHighlightItem[] = [
  {
    icon: Tag,
    title: "Engraved Labels",
    items: ["Phenolic Tags", "Metal Nameplates", "Stainless Steel Markers"],
    bgColor: "bg-printibay-orange/10",
    iconColor: "text-printibay-orange",
    link: "/services#engraving",
  },
  {
    icon: Palette, // Changed from Car for broader branding
    title: "Custom Branding",
    items: ["Vehicle Wraps (Car, Truck)", "Wall Graphics & Murals", "Custom Decals"],
    bgColor: "bg-printibay-charcoal/10",
    iconColor: "text-printibay-charcoal",
    link: "/services#branding",
  },
  {
    icon: Layers3, // Changed from Printer for variety
    title: "Promotional & Commercial",
    items: ["Flyers & Brochures", "Acrylic Displays", "Custom Signage"],
    bgColor: "bg-printibay-orange/10",
    iconColor: "text-printibay-orange",
    link: "/services#printing",
  },
]

export default function ServiceHighlights() {
  return (
    <section id="services-overview" className="py-16 md:py-24 bg-printibay-white">
      <div className="container mx-auto px-4 md:px-6">
        {/* Optional: Add a main title for this section if desired */}
        {/* <div className="text-center mb-12 md:mb-16">
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-printibay-charcoal">What We Do Best</h2>
          <p className="font-body text-lg text-printibay-charcoal/80 mt-4 max-w-2xl mx-auto">
            Specialized solutions for lasting impressions and clear identification.
          </p>
        </div> */}
        <div className="grid md:grid-cols-3 gap-8">
          {serviceHighlightsData.map((service) => (
            <Link
              href={service.link}
              key={service.title}
              className="group block p-6 md:p-8 rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 ease-out bg-printibay-gray-soft border border-printibay-gray-medium/30 hover:border-printibay-orange/50 transform hover:-translate-y-1"
            >
              <div
                className={`w-16 h-16 rounded-xl flex items-center justify-center ${service.bgColor} mb-6 group-hover:scale-105 transition-transform duration-300`}
              >
                <service.icon className={`w-8 h-8 ${service.iconColor}`} strokeWidth={1.5} />
              </div>
              <h3 className="font-heading text-2xl font-semibold text-printibay-charcoal mb-3 group-hover:text-printibay-orange transition-colors">
                {service.title}
              </h3>
              <ul className="space-y-1.5">
                {service.items.map((item) => (
                  <li key={item} className="flex items-center">
                    <CheckSquare className="h-4 w-4 text-printibay-orange/70 mr-2 shrink-0" />
                    <span className="font-body text-sm text-printibay-charcoal/70 leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
