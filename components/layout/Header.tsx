"use client"

import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Menu, Phone, Mail, MapPin, X } from "lucide-react"
import { useState, useEffect } from "react"
import { usePathname } from "next/navigation"
import { cn } from "@/lib/utils"

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/services", label: "Services" },
  { href: "/products", label: "Products" },
  { href: "/gallery", label: "Gallery" },
  { href: "/quote", label: "Request a Quote" },
  { href: "/contact", label: "Contact" },
]

export default function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const pathname = usePathname()

  useEffect(() => {
    if (mobileMenuOpen) {
      document.body.style.overflow = "hidden"
    } else {
      document.body.style.overflow = "unset"
    }
    return () => {
      document.body.style.overflow = "unset"
    }
  }, [mobileMenuOpen])

  return (
    <>
      {/* This outer div is the new overall header container */}
      <div className="w-full bg-printibay-white">
        {/* Top Row: Contact Info (Not sticky) */}
        <div className="bg-printibay-white">
          <div className="container mx-auto px-4 md:px-6">
            <div className="hidden lg:flex justify-end items-center py-1.5 border-b border-printibay-gray-medium/30">
              <div className="flex items-center space-x-3 text-xs font-body text-printibay-charcoal/70">
                <a
                  href="tel:+966598769111"
                  className="flex items-center gap-1 hover:text-printibay-orange transition-colors"
                >
                  <Phone className="h-3 w-3 text-printibay-orange" />
                  <span>+966 59 876 9111</span>
                </a>
                <span className="text-printibay-gray-medium/50">|</span>
                <a
                  href="mailto:cdesign.ksa@gmail.com"
                  className="flex items-center gap-1 hover:text-printibay-orange transition-colors"
                >
                  <Mail className="h-3 w-3 text-printibay-orange" />
                  <span>cdesign.ksa@gmail.com</span>
                </a>
                <span className="text-printibay-gray-medium/50">|</span>
                <div className="flex items-center gap-1">
                  <MapPin className="h-3 w-3 text-printibay-orange" />
                  <span>60 Street Front of ABYAT</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Row: Logo, Nav, Mobile Menu Button (This part becomes sticky) */}
        <header className="w-full bg-printibay-white shadow-sm sticky top-0 z-50">
          <div className="container mx-auto px-4 md:px-6">
            <div className="flex h-16 md:h-20 items-center justify-between">
              <Link href="/" className="flex items-center gap-2 shrink-0" aria-label="Creative Design Homepage">
                <Image
                  src="/images/creative-design-logo.png"
                  alt="Creative Design Logo"
                  width={256}
                  height={64}
                  className="h-14 md:h-16 w-auto"
                  priority
                />
              </Link>

              {/* Desktop Navigation */}
              <nav className="hidden lg:flex items-center gap-x-4 xl:gap-x-5">
                {navLinks.map((link) => (
                  <Link
                    key={link.label}
                    href={link.href}
                    className={cn(
                      "font-body text-[13px] uppercase tracking-wide font-medium text-printibay-charcoal/80 hover:text-printibay-orange transition-colors duration-200 py-2",
                      pathname === link.href ? "text-printibay-orange" : "",
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </nav>

              {/* Mobile Menu Button */}
              <div className="flex items-center lg:hidden">
                <Button
                  variant="ghost"
                  size="icon"
                  className="text-printibay-charcoal hover:bg-printibay-orange/10"
                  onClick={() => setMobileMenuOpen(true)}
                  aria-label="Open menu"
                >
                  <Menu className="h-6 w-6" />
                </Button>
              </div>
            </div>
          </div>
        </header>
      </div>

      {/* Mobile Menu Overlay & Panel (remains the same) */}
      <div
        className={cn(
          "fixed inset-0 z-[100] lg:hidden transition-all duration-300 ease-in-out",
          mobileMenuOpen ? "opacity-100 visible" : "opacity-0 invisible",
        )}
      >
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setMobileMenuOpen(false)}></div>
        <div
          className={cn(
            "absolute top-0 right-0 h-full w-4/5 max-w-xs bg-printibay-white shadow-2xl p-6 transform transition-transform duration-300 ease-in-out",
            mobileMenuOpen ? "translate-x-0" : "translate-x-full",
          )}
        >
          <div className="flex justify-between items-center mb-8">
            <Link href="/" onClick={() => setMobileMenuOpen(false)} aria-label="Creative Design Homepage">
              <Image
                src="/images/creative-design-logo.png"
                alt="Creative Design Logo"
                width={180}
                height={45}
                className="h-10 w-auto"
              />
            </Link>
            <Button variant="ghost" size="icon" onClick={() => setMobileMenuOpen(false)} aria-label="Close menu">
              <X className="h-6 w-6 text-printibay-charcoal" />
            </Button>
          </div>
          <nav className="flex flex-col space-y-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className={cn(
                  "font-body text-lg text-printibay-charcoal hover:text-printibay-orange transition-colors py-2.5 px-2 rounded-md",
                  pathname === link.href
                    ? "bg-printibay-orange/10 text-printibay-orange"
                    : "hover:bg-printibay-gray-medium/50",
                )}
                onClick={() => setMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <div className="mt-auto border-t border-printibay-gray-medium pt-6 space-y-3 absolute bottom-6 left-6 right-6">
            <a
              href="tel:+966598769111"
              className="flex items-center gap-2 font-body text-sm text-printibay-charcoal hover:text-printibay-orange"
            >
              <Phone className="h-4 w-4 text-printibay-orange" />
              +966 59 876 9111
            </a>
            <a
              href="mailto:cdesign.ksa@gmail.com"
              className="flex items-center gap-2 font-body text-sm text-printibay-charcoal hover:text-printibay-orange"
            >
              <Mail className="h-4 w-4 text-printibay-orange" />
              cdesign.ksa@gmail.com
            </a>
            <div className="flex items-start gap-2 font-body text-sm text-printibay-charcoal">
              <MapPin className="h-4 w-4 text-printibay-orange mt-0.5 shrink-0" />
              <span>60 Street Front of ABYAT</span>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
