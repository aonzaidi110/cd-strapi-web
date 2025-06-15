import type React from "react"
import { Droplets, CheckCircle, Zap, Users, Globe, Award } from "lucide-react"

interface ValueItem {
  icon: React.ElementType
  title: string
  description: string
}

const valuesData: ValueItem[] = [
  {
    icon: Droplets,
    title: "Heat & Water Resistant Materials",
    description: "Our products are built to withstand harsh environments, ensuring longevity and performance.",
  },
  {
    icon: Award,
    title: "Ultra-Detailed Engraving",
    description: "Precision laser engraving for crisp, clear, and permanent markings on various materials.",
  },
  {
    icon: Zap,
    title: "Industrial & Promotional Quality",
    description: "Meeting the highest standards for both heavy-duty industrial use and premium promotional items.",
  },
  {
    icon: CheckCircle,
    title: "Fast Turnaround (48–72 hrs)",
    description: "Efficient production processes to deliver your orders quickly without compromising quality.",
  },
  {
    icon: Globe,
    title: "Arabic + English Customization",
    description: "Full bilingual support for all your designs, ensuring clear communication for all audiences.",
  },
  {
    icon: Users,
    title: "High-Volume Production Support",
    description: "Equipped to handle large orders with consistent quality and timely delivery for B2B clients.",
  },
]

export default function WhyChooseUs() {
  return (
    <section
      id="why-us"
      className="section-padding bg-gradient-to-b from-printibay-white to-printibay-gray-soft/30 relative overflow-hidden"
    >
      {/* Background decorative elements */}
      <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-printibay-orange/5 rounded-full blur-3xl opacity-60"></div>
      <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-printibay-charcoal/5 rounded-full blur-3xl opacity-50"></div>

      <div className="container relative z-10">
        {/* Enhanced header */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-3 mb-6">
            <div className="w-12 h-px bg-gradient-to-r from-transparent to-printibay-orange"></div>
            <span className="text-printibay-orange font-mono text-xs tracking-[0.2em] uppercase font-semibold">
              Our Commitment
            </span>
            <div className="w-12 h-px bg-gradient-to-l from-transparent to-printibay-orange"></div>
          </div>
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-printibay-charcoal mb-6 tracking-tight">
            Why Creative Design?
          </h2>
          <p className="text-lg text-printibay-charcoal/70 max-w-2xl mx-auto leading-relaxed">
            Your trusted partner for all printing and branding needs, delivering excellence, reliability, and
            unparalleled quality.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {valuesData.map((value) => (
            <div
              key={value.title}
              className="group bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-300 ease-out transform hover:-translate-y-1.5 border border-printibay-gray-medium/20 hover:border-printibay-orange/40"
            >
              <div className="flex-shrink-0 w-12 h-12 md:w-14 md:h-14 rounded-xl bg-gradient-to-br from-printibay-orange/15 to-printibay-orange/5 flex items-center justify-center mb-5 group-hover:scale-105 transition-transform duration-300 shadow-md">
                <value.icon className="w-6 h-6 md:w-7 md:h-7 text-printibay-orange" strokeWidth={1.5} />
              </div>
              <div>
                <h3 className="font-heading text-lg md:text-xl font-semibold text-printibay-charcoal mb-2 group-hover:text-printibay-orange transition-colors">
                  {value.title}
                </h3>
                <p className="font-body text-sm text-printibay-charcoal/75 leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
