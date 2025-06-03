import Link from "next/link"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export default function GetAQuoteCTA() {
  return (
    <section id="quote-cta" className="section-padding bg-printibay-white">
      <div className="container text-center">
        <h2 className="section-title !mb-3">Need Custom Printing?</h2>
        <p className="section-subtitle !mb-8 max-w-lg">
          We’re ready to build your tags, decals, signs, or full packages. Let's discuss your project requirements.
        </p>
        <Button
          size="lg" // Uses the updated lg size from button.tsx
          variant="primary"
          className="w-full sm:w-auto" // Ensure it's not full width on larger screens unless intended
          asChild
        >
          <Link href="/quote">
            Start My Quote
            <ArrowRight className="ml-2.5 h-5 w-5" />
          </Link>
        </Button>
      </div>
    </section>
  )
}
