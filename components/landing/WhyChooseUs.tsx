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
    icon: Award, // Replaced CheckCircle for more visual impact
    title: "Ultra-Detailed Engraving",
    description: "Precision laser engraving for crisp, clear, and permanent markings on various materials.",
  },
  {
    icon: Zap,
    title: "Industrial & Promotional Quality",
    description: "Meeting the highest standards for both heavy-duty industrial use and premium promotional items.",
  },
  {
    icon: CheckCircle, // Using CheckCircle for speed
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
    <section id="why-us" className="section-padding bg-printibay-gray-soft">
      <div className="container">
        <h2 className="section-title">Why Creative Design?</h2>
        <p className="section-subtitle">
          Your trusted partner for all printing and branding needs, delivering excellence and reliability.
        </p>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
          {valuesData.map((value) => (
            <div key={value.title} className="flex items-start gap-4">
              <div className="flex-shrink-0 w-10 h-10 md:w-11 md:h-11 rounded-full bg-printibay-orange/10 flex items-center justify-center mt-1 shadow-sm">
                <value.icon className="w-5 h-5 md:w-6 md:h-6 text-printibay-orange" strokeWidth={2} />
              </div>
              <div>
                <h3 className="font-heading text-lg font-semibold text-printibay-charcoal mb-1.5">{value.title}</h3>
                <p className="font-body text-sm text-printibay-charcoal/70 leading-relaxed">{value.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
