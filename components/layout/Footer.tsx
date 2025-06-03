import Link from "next/link"
import Image from "next/image"
import { Phone, Mail, MapPin, Instagram } from "lucide-react"

const quickLinks = [
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/quote", label: "Request a Quote" },
  { href: "/contact", label: "Contact Us" },
]

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer
      id="contact"
      className="bg-printibay-white border-t border-printibay-gray-medium/50 section-padding !pb-8 !pt-12 md:!pt-16"
    >
      <div className="container">
        <div className="grid md:grid-cols-2 lg:grid-cols-12 gap-10 md:gap-12 mb-10 md:mb-12">
          {/* Column 1: Logo + short description */}
          <div className="lg:col-span-4 space-y-4">
            <Link href="/" className="inline-block" aria-label="Creative Design Homepage">
              <Image
                src="/images/creative-design-logo.png"
                alt="Creative Design Logo"
                width={190}
                height={47}
                className="h-10 md:h-11 w-auto"
              />
            </Link>
            <p className="font-body text-sm text-printibay-charcoal/70 leading-relaxed max-w-xs">
              Creative Design: Your premier partner for precision printing and impactful branding solutions in Saudi
              Arabia.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="lg:col-span-3 lg:col-start-6">
            <h3 className="font-heading text-md font-semibold text-printibay-charcoal mb-4">Quick Links</h3>
            <ul className="space-y-2">
              {quickLinks.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="font-body text-sm text-printibay-charcoal/80 hover:text-printibay-orange transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Contact Info */}
          <div className="lg:col-span-4">
            <h3 className="font-heading text-md font-semibold text-printibay-charcoal mb-4">Contact Information</h3>
            <address className="not-italic space-y-2.5">
              <a
                href="tel:+966598769111"
                className="flex items-center gap-2.5 font-body text-sm text-printibay-charcoal/80 hover:text-printibay-orange transition-colors"
              >
                <Phone className="h-4 w-4 text-printibay-orange flex-shrink-0" />
                <span>+966 59 876 9111</span>
              </a>
              <a
                href="mailto:cdesign.ksa@gmail.com"
                className="flex items-center gap-2.5 font-body text-sm text-printibay-charcoal/80 hover:text-printibay-orange transition-colors"
              >
                <Mail className="h-4 w-4 text-printibay-orange flex-shrink-0" />
                <span>cdesign.ksa@gmail.com</span>
              </a>
              <div className="flex items-start gap-2.5 font-body text-sm text-printibay-charcoal/80">
                <MapPin className="h-4 w-4 text-printibay-orange flex-shrink-0 mt-0.5" />
                <span>60 Street Front of ABYAT, Saudi Arabia</span>
              </div>
            </address>
          </div>
        </div>

        <div className="border-t border-printibay-gray-medium/40 pt-6 flex flex-col sm:flex-row justify-between items-center text-center sm:text-left">
          <p className="font-body text-xs text-printibay-charcoal/60 mb-2 sm:mb-0">
            &copy; {currentYear} Creative Design | Advertising & Marketing. All Rights Reserved.
          </p>
          <a
            href="https://instagram.com/creative_designksa"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 font-body text-xs text-printibay-charcoal/60 hover:text-printibay-orange transition-colors"
          >
            <Instagram className="h-4 w-4" />
            @creative_designksa
          </a>
        </div>
      </div>
    </footer>
  )
}
