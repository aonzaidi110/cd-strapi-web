import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"
import { LandingHero } from "@/lib/types/landing-hero"

interface DynamicHeroProps {
  heroData?: LandingHero | null;
}

export default function DynamicHero({ heroData }: DynamicHeroProps) {
  // Fallback to static content if no hero data
  const title = heroData?.title || "Precision.\nDurability.\nIdentity.";
  const subtitle = heroData?.subtitle || "From stainless steel tags to fleet wraps and retail signage — we print it all.";
  const primaryButtonText = heroData?.primaryButtonText || "Request a Quote";
  const secondaryButtonText = heroData?.secondaryButtonText || "Explore Services";
  
  // Helper function to get image URL
  const getImageUrl = (url: string) => {
    return url.startsWith('http') ? url : `${process.env.NEXT_PUBLIC_STRAPI_URL}${url}`;
  };

  // Use hero images if available, otherwise fallback to static images
  const heroImages = heroData?.heroImages && heroData.heroImages.length > 0 
    ? heroData.heroImages 
    : [
        { url: '/images/hero-phenolic-tags.png', alt: 'Engraved Phenolic Tags', width: 800, height: 600 },
        { url: '/images/hero-vehicle-wrap.png', alt: 'Commercial Vehicle Wrap', width: 800, height: 600 },
        { url: '/images/hero-acrylic-signage.png', alt: 'Custom Acrylic Signage', width: 800, height: 600 }
      ];

  // Split title by line breaks for styling
  const titleLines = title.split('\n').filter(line => line.trim());

  return (
    <section className="w-full bg-printibay-gray-soft overflow-hidden section-padding min-h-[calc(90vh-4rem)] md:min-h-[calc(90vh-5rem)] flex items-center">
      <div className="container">
        <div className="grid lg:grid-cols-2 items-center gap-12 md:gap-16">
          {/* Left Column: Headline, Subtext, CTAs */}
          <div className="space-y-6 md:space-y-8 text-center lg:text-left">
            <h1 className="font-heading text-printibay-charcoal font-extrabold leading-tight tracking-tighter text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] xl:text-[5rem]">
              {titleLines.map((line, index) => (
                <span key={index}>
                  {index === titleLines.length - 1 ? (
                    <span className="text-printibay-orange">{line}</span>
                  ) : (
                    line
                  )}
                  {index < titleLines.length - 1 && <br />}
                </span>
              ))}
            </h1>
            <p className="font-body text-printibay-charcoal/80 text-base sm:text-lg max-w-lg mx-auto lg:mx-0 leading-relaxed">
              {subtitle}
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <Button
                size="lg"
                variant="primary"
                className="w-full sm:w-auto"
                asChild
              >
                <Link href="/quote">
                  {primaryButtonText}
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Link>
              </Button>
              <Button
                size="lg"
                variant="outline"
                className="w-full sm:w-auto"
                asChild
              >
                <Link href="/services">{secondaryButtonText}</Link>
              </Button>
            </div>
          </div>

          {/* Right Column: Dynamic Image Collage */}
          <div className="relative w-full h-[300px] sm:h-[400px] md:h-[450px] lg:h-[500px] group">
            {/* Cover Image (if single image) or Image Collage (if multiple) */}
            {heroData?.coverImage && !heroImages ? (
              /* Single Cover Image */
              <div className="w-full h-full rounded-lg overflow-hidden shadow-2xl">
                <Image
                  src={getImageUrl(heroData.coverImage.url)}
                  alt={heroData.coverImage.alt || 'Hero image'}
                  layout="fill"
                  objectFit="cover"
                  className="transition-transform duration-500 ease-out group-hover:scale-105"
                  priority
                />
              </div>
            ) : (
              /* Image Collage (3 images) */
              <>
                {/* Image 1: Back/Left (Larger) */}
                {heroImages[0] && (
                  <div className="absolute top-[0%] left-[5%] w-3/5 h-3/5 sm:w-7/12 sm:h-7/12 md:w-3/5 md:h-3/5 transform -rotate-6 transition-all duration-500 ease-out group-hover:rotate-[-8deg] group-hover:scale-105 shadow-2xl rounded-lg overflow-hidden">
                    <Image
                      src={getImageUrl(heroImages[0].url)}
                      alt={heroImages[0].alt || 'Hero image 1'}
                      layout="fill"
                      objectFit="cover"
                      className="bg-printibay-gray-medium"
                      priority
                    />
                  </div>
                )}
                
                {/* Image 2: Bottom/Right (Medium) */}
                {heroImages[1] && (
                  <div className="absolute bottom-[5%] right-[0%] w-7/12 h-7/12 sm:w-3/5 sm:h-3/5 md:w-7/12 md:h-7/12 transform rotate-4 transition-all duration-500 ease-out group-hover:rotate-[6deg] group-hover:scale-105 z-10 shadow-2xl rounded-lg overflow-hidden">
                    <Image
                      src={getImageUrl(heroImages[1].url)}
                      alt={heroImages[1].alt || 'Hero image 2'}
                      layout="fill"
                      objectFit="cover"
                      className="bg-printibay-gray-medium"
                    />
                  </div>
                )}
                
                {/* Image 3: Top/Right (Smaller, front) */}
                {heroImages[2] && (
                  <div className="absolute top-[20%] right-[20%] w-2/5 h-2/5 sm:w-1/3 sm:h-1/3 md:w-5/12 md:h-5/12 transform rotate-12 transition-all duration-500 ease-out group-hover:rotate-[15deg] group-hover:scale-110 z-20 shadow-2xl rounded-lg overflow-hidden">
                    <Image
                      src={getImageUrl(heroImages[2].url)}
                      alt={heroImages[2].alt || 'Hero image 3'}
                      layout="fill"
                      objectFit="cover"
                      className="bg-printibay-gray-medium"
                    />
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
