import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function Hero() {
  return (
    <section className="w-full bg-printibay-gray-soft overflow-hidden section-padding min-h-[calc(90vh-4rem)] md:min-h-[calc(90vh-5rem)] flex items-center">
      <div className="container">
        <div className="grid lg:grid-cols-2 items-center gap-12 md:gap-16">
          {/* Left Column: Headline, Subtext, CTAs */}
          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            <h1 className="font-heading text-printibay-charcoal font-extrabold leading-tight tracking-tighter text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[5rem]">
              Precision.
              <br />
              Durability.
              <br />
              <span className="text-printibay-orange">Identity.</span>
            </h1>
            <p className="font-body text-printibay-charcoal/80 text-base sm:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
              From stainless steel tags to fleet wraps and retail signage — we print it all.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Button
                size="lg"
                variant="primary"
                className="w-full sm:w-auto" // Adjusted class for consistency
                asChild
              >
                <Link href="/quote">
                  Request a Quote
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline" // Default outline is charcoal
                className="w-full sm:w-auto" // Adjusted class for consistency
                asChild
              >
                <Link href="/services">Explore Services</Link>
              </Button>
            </div>
          </div>

          {/* Right Column: Overlapping Image Collage */}
          <div className="relative w-full h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] group">
            {/* Image 1: Phenolic Tags (Larger, back) */}
            <div className="absolute top-[0%] left-[5%] w-3/5 h-3/5 sm:w-7/12 sm:h-7/12 md:w-3/5 md:h-3/5 transform -rotate-6 transition-all duration-500 ease-out group-hover:rotate-[-8deg] group-hover:scale-105 shadow-2xl rounded-lg overflow-hidden">
              <Image
                src="/images/hero-phenolic-tags.jpg"
                alt="Engraved Phenolic Tags"
                layout="fill"
                objectFit="cover"
                className="bg-printibay-gray-medium"
                query="Close-up of industrial engraved phenolic tags, metallic and durable, on a clean background with slight texture"
              />
            </div>
            {/* Image 2: Vehicle Wrap (Medium, middle) */}
            <div className="absolute bottom-[5%] right-[0%] w-7/12 h-7/12 sm:w-3/5 sm:h-3/5 md:w-7/12 md:h-7/12 transform rotate-4 transition-all duration-500 ease-out group-hover:rotate-[6deg] group-hover:scale-105 z-10 shadow-2xl rounded-lg overflow-hidden">
              <Image
                src="/images/hero-vehicle-wrap.jpg"
                alt="Commercial Vehicle Wrap"
                layout="fill"
                objectFit="cover"
                className="bg-printibay-gray-medium"
                query="Dynamic shot of a commercial van with a vibrant, modern full vehicle wrap design featuring orange and charcoal graphics"
              />
            </div>
            {/* Image 3: Acrylic Boards (Smaller, front) */}
            <div className="absolute top-[20%] right-[20%] w-2/5 h-2/5 sm:w-1/3 sm:h-1/3 md:w-5/12 md:h-5/12 transform rotate-12 transition-all duration-500 ease-out group-hover:rotate-[15deg] group-hover:scale-110 z-20 shadow-2xl rounded-lg overflow-hidden">
              <Image
                src="/images/hero-acrylic-signage.jpg"
                alt="Custom Acrylic Signage"
                layout="fill"
                objectFit="cover"
                className="bg-printibay-gray-medium"
                query="Sleek custom acrylic office signage with 3D lettering, mounted on a textured wall, modern design"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
