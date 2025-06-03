import Image from "next/image"
import Link from "next/link"
import { ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"

const portfolioItems = [
  {
    id: 1,
    title: "Industrial Phenolic Tags",
    category: "Engraving",
    imageSrc: "/images/portfolio-phenolic-tags.png", // From previous project
  },
  {
    id: 2,
    title: "Commercial Vehicle Wrap",
    category: "Vehicle Branding",
    imageSrc: "/images/commercial-vehicle-wrap.png", // From previous project
  },
  {
    id: 3,
    title: "Custom Acrylic Signage",
    category: "Acrylic & Display",
    imageSrc: "/images/portfolio-acrylic-signage.png", // From previous project
  },
  {
    id: 4,
    title: "Metal Nameplate Series",
    category: "Premium Engraving",
    imageSrc: "/images/portfolio-metal-nameplate.png", // From previous project
  },
]

export default function PortfolioHighlights() {
  return (
    <section id="portfolio" className="py-16 md:py-24 bg-printibay-gray-soft">
      <div className="container mx-auto px-4 md:px-6">
        <div className="flex flex-col md:flex-row justify-between items-center mb-12 md:mb-16">
          <div>
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-printibay-charcoal">Featured Projects</h2>
            <p className="font-body text-lg text-printibay-charcoal/80 mt-4 max-w-xl">
              A glimpse into our commitment to quality and precision.
            </p>
          </div>
          <Button
            variant="outline"
            className="mt-6 md:mt-0 border-printibay-charcoal/40 hover:bg-printibay-charcoal/5"
            asChild
          >
            <Link href="/products">
              {" "}
              {/* Assuming a full products/portfolio page */}
              View All Projects <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {portfolioItems.map((item) => (
            <div
              key={item.id}
              className="group rounded-lg overflow-hidden shadow-lg hover:shadow-xl transition-shadow duration-300 bg-printibay-white"
            >
              <div className="relative w-full h-60 md:h-72">
                <Image
                  src={item.imageSrc || "/placeholder.svg"}
                  alt={item.title}
                  layout="fill"
                  objectFit="cover"
                  className="group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </div>
              <div className="p-4 md:p-6">
                <p className="font-body text-xs text-printibay-orange uppercase tracking-wider mb-1">{item.category}</p>
                <h3 className="font-heading text-lg font-semibold text-printibay-charcoal">{item.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
