import Hero from "@/components/landing/Hero"
import ServicesOverview from "@/components/landing/ServicesOverview"
import IndustriesServed from "@/components/landing/IndustriesServed"
import FeaturedWork from "@/components/landing/FeaturedWork"
import WhyChooseUs from "@/components/landing/WhyChooseUs"
import ProductHighlights from "@/components/landing/ProductHighlights"
import ClientTestimonials from "@/components/landing/ClientTestimonials"
import GetAQuoteCTA from "@/components/landing/GetAQuoteCTA"

export default function CreativeDesignHomepage() {
  return (
    <>
      <Hero />
      <ServicesOverview />
      <IndustriesServed />
      <FeaturedWork />
      <WhyChooseUs />
      <ProductHighlights />
      <ClientTestimonials />
      <GetAQuoteCTA />
    </>
  )
}
