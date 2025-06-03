import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ArrowRight } from "lucide-react"

export default function CallToActionStrip() {
  return (
    <section className="py-16 md:py-20 bg-printibay-charcoal text-printibay-white">
      <div className="container mx-auto px-4 md:px-6 text-center">
        <h2 className="font-heading text-3xl md:text-4xl font-bold mb-6">Ready to Elevate Your Brand?</h2>
        <p className="font-body text-lg text-printibay-gray-soft/80 mb-10 max-w-xl mx-auto">
          Let&apos;s discuss your next project. Get in touch for a personalized consultation and quote.
        </p>
        <Button
          size="lg"
          variant="primary"
          className="px-10 py-4 text-base bg-printibay-orange hover:bg-printibay-orange/90 text-printibay-white"
          asChild
        >
          <Link href="#contact">
            {" "}
            {/* Assuming footer has id="contact" */}
            Get a Free Quote
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
