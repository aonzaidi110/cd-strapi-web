import { Award, Zap, Droplets, Lightbulb } from "lucide-react"

const trustFactors = [
  {
    icon: Award,
    text: "ISO Quality Certified",
  },
  {
    icon: Zap,
    text: "Fast Turnaround Times",
  },
  {
    icon: Droplets, // Represents durability against elements
    text: "Heat & Water Resistant",
  },
  {
    icon: Lightbulb,
    text: "Expert Design Assistance",
  },
]

export default function ClientTrustStrip() {
  return (
    <section className="py-12 md:py-16 bg-printibay-gray-soft/50 border-y border-printibay-gray-medium/40">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 md:gap-8">
          {trustFactors.map((factor, index) => (
            <div key={index} className="flex flex-col items-center text-center group">
              <div className="mb-3 p-3 bg-printibay-orange/10 rounded-full group-hover:bg-printibay-orange/20 transition-colors duration-300">
                <factor.icon className="h-7 w-7 md:h-8 md:w-8 text-printibay-orange" strokeWidth={1.5} />
              </div>
              <p className="font-body text-xs sm:text-sm font-medium text-printibay-charcoal/90">{factor.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
