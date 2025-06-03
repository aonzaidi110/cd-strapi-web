import Link from "next/link"
import { ArrowRight, Star, Settings, Zap, Package } from "lucide-react" // Added more icons

export default function ServiceHighlight() {
  return (
    <section className="container mx-auto pt-12 pb-16 md:pt-16 md:pb-24 px-4 md:px-6">
      <div className="grid md:grid-cols-12 gap-8 md:gap-12 items-center">
        <div className="md:col-span-5 lg:col-span-4 space-y-3">
          <div className="flex items-center gap-2">
            <Settings className="h-5 w-5 text-printibay-orange" />
            <p className="font-body text-sm text-printibay-charcoal/80">Advanced Printing Technology</p>
          </div>
          <div className="flex items-center gap-2">
            <Zap className="h-5 w-5 text-printibay-orange" />
            <p className="font-body text-sm text-printibay-charcoal/80">Rapid Project Turnaround</p>
          </div>
          <div className="flex items-center gap-2">
            <Package className="h-5 w-5 text-printibay-orange" />
            <p className="font-body text-sm text-printibay-charcoal/80">Premium Material Selection</p>
          </div>
        </div>

        <div className="md:col-span-7 lg:col-span-8 text-left md:text-right">
          <div className="mb-3 md:mb-4">
            <span className="font-heading text-5xl sm:text-6xl md:text-7xl font-bold text-printibay-charcoal">
              8<span className="text-printibay-orange"> +</span>
            </span>
            <span className="font-heading text-2xl sm:text-3xl md:text-4xl text-printibay-charcoal/90 ml-2 sm:ml-3 align-bottom">
              Core Service Categories
            </span>
          </div>
          <Link
            href="#services" // Link to services section
            className="inline-flex items-center font-body text-sm text-printibay-charcoal hover:text-printibay-orange transition-colors group"
          >
            <Star className="h-4 w-4 text-printibay-orange mr-1.5 group-hover:fill-printibay-orange/20 transition-colors" />
            Explore All Services
            <ArrowRight className="h-4 w-4 ml-1 group-hover:translate-x-1 transition-transform" />
          </Link>
          <p className="font-body text-xs text-printibay-gray-dark mt-3 tracking-wider uppercase">
            Part of Our 360° <br className="sm:hidden" /> Digital Printing Revolution
          </p>
        </div>
      </div>
    </section>
  )
}
