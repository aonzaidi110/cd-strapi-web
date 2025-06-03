"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Phone, Mail, MapPin, Instagram, Shield, Zap, Package, Users, ArrowRight, X, Menu } from "lucide-react"
import Image from "next/image"
import { useState, useEffect } from "react"
import ClientLogos from "@/components/client-logos"

export default function HomeContent() {
  const [hoveredService, setHoveredService] = useState<number | null>(null)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [currentPortfolioImage, setCurrentPortfolioImage] = useState(0)

  // Prevent body scroll when mobile menu is open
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

  const services = [
    {
      title: "Phenolic Tags",
      subtitle: "Industrial Excellence",
      description: "Engraved, heatproof, and customized for industries",
      color: "from-orange-500 to-orange-600",
      icon: "🏷️",
      image: "/images/service-phenolic-tags.png",
    },
    {
      title: "Vehicle Branding",
      subtitle: "Mobile Impact",
      description: "Die-cut decals and full wraps that demand attention",
      color: "from-gray-700 to-gray-900",
      icon: "🚗",
      image: "/images/service-vehicle-branding.png",
    },
    {
      title: "Print Everything",
      subtitle: "Complete Solutions",
      description: "Flyers, business cards, brochures, acrylic boards & more",
      color: "from-orange-600 to-red-600",
      icon: "🖨️",
      image: "/images/service-print-everything.png",
    },
  ]

  const portfolioImages = [
    {
      src: "/images/portfolio-metal-nameplate.png",
      title: "Antique Brass Nameplate",
      material: "Material: Antique Brass",
    },
    {
      src: "/images/portfolio-vehicle-wrap.png",
      title: "Full Vehicle Wrap",
      material: "Full Vehicle Wrap – A/C Service",
    },
    {
      src: "/images/portfolio-phenolic-tags.png",
      title: "Industrial Phenolic Tags",
      material: "Material: Black Phenolic",
    },
    {
      src: "/images/portfolio-acrylic-signage.png",
      title: "Custom Acrylic Signage",
      material: "Material: Clear Acrylic with UV Print",
    },
  ]

  const trustFactors = [
    {
      icon: Shield,
      title: "Waterproof & UV-Resistant",
      micro: "Built to last",
    },
    {
      icon: Package,
      title: "High Material Variety",
      micro: "Every surface covered",
    },
    {
      icon: Zap,
      title: "Fast Turnaround",
      micro: "Rush orders welcome",
    },
    {
      icon: Users,
      title: "Bulk & B2B Friendly",
      micro: "Volume discounts",
    },
  ]

  const nextPortfolioImage = () => {
    setCurrentPortfolioImage((prev) => (prev + 1) % portfolioImages.length)
  }

  const prevPortfolioImage = () => {
    setCurrentPortfolioImage((prev) => (prev - 1 + portfolioImages.length) % portfolioImages.length)
  }

  return (
    <div className="min-h-screen bg-white overflow-x-hidden" style={{ fontFamily: "'DM Sans', sans-serif" }}>
      {/* Custom Styles */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap');
        
        .text-gradient {
          background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        
        .metallic-button {
          background: linear-gradient(135deg, #ff6b35 0%, #f7931e 100%);
          position: relative;
          overflow: hidden;
        }
        
        .metallic-button::before {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.3), transparent);
          transition: left 0.5s;
        }
        
        .metallic-button:hover::before {
          left: 100%;
        }
        
        .circuit-pattern {
          background-image: url("data:image/svg+xml,%3Csvg width='100' height='100' viewBox='0 0 100 100' xmlns='http://www.w3.org/2000/svg'%3E%3Cpath d='M10 10h10v10h10v10h10v10h10v10h10v10h10v10h10' stroke='%23e5e5e5' strokeWidth='0.5' fill='none'/%3E%3Ccircle cx='20' cy='20' r='2' fill='%23e5e5e5'/%3E%3Ccircle cx='40' cy='40' r='2' fill='%23e5e5e5'/%3E%3Ccircle cx='60' cy='60' r='2' fill='%23e5e5e5'/%3E%3Ccircle cx='80' cy='80' r='2' fill='%23e5e5e5'/%3E%3C/svg%3E");
          background-size: 100px 100px;
        }
        
        .brush-metal {
          background: linear-gradient(180deg, #e5e5e5 0%, #f5f5f5 50%, #e5e5e5 100%);
          position: relative;
        }
        
        .brush-metal::after {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: repeating-linear-gradient(
            90deg,
            transparent,
            transparent 2px,
            rgba(0,0,0,0.03) 2px,
            rgba(0,0,0,0.03) 4px
          );
        }
        
        .mobile-menu-overlay {
          backdrop-filter: blur(4px);
        }
      `}</style>

      {/* Mobile Menu Overlay */}
      <div
        className={`fixed inset-0 bg-black/50 mobile-menu-overlay z-40 lg:hidden transition-opacity duration-300 ${
          mobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
        onClick={() => setMobileMenuOpen(false)}
      />

      {/* Mobile Menu Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-[85%] max-w-sm bg-white shadow-2xl z-50 lg:hidden transform transition-transform duration-300 ease-out ${
          mobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Mobile Menu Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <Image
            src="/images/creative-design-logo.png"
            alt="Creative Design Logo"
            width={180}
            height={72}
            className="h-10 w-auto"
          />
          <button
            onClick={() => setMobileMenuOpen(false)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <X className="w-6 h-6 text-gray-700" />
          </button>
        </div>

        {/* Mobile Menu Navigation */}
        <nav className="px-6 py-8 space-y-6">
          <a
            href="#home"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-lg font-medium text-gray-700 hover:text-orange-500 transition-colors"
          >
            Home
          </a>
          <a
            href="/products"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-lg font-medium text-gray-700 hover:text-orange-500 transition-colors"
          >
            Products
          </a>
          <a
            href="#portfolio"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-lg font-medium text-gray-700 hover:text-orange-500 transition-colors"
          >
            Portfolio
          </a>
          <a
            href="#quote"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-lg font-medium text-gray-700 hover:text-orange-500 transition-colors"
          >
            Quote Request
          </a>
          <a
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
            className="block text-lg font-medium text-gray-700 hover:text-orange-500 transition-colors"
          >
            Contact
          </a>
        </nav>

        {/* Mobile Menu Contact Info */}
        <div className="px-6 py-6 border-t border-gray-200 space-y-4">
          <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-4">Contact Info</h3>
          <div className="space-y-3">
            <a href="tel:+966598769111" className="flex items-center gap-3 text-gray-600 hover:text-orange-500">
              <Phone className="w-5 h-5 text-orange-500" />
              <span>+966 59 876 9111</span>
            </a>
            <a
              href="mailto:cdesign.ksa@gmail.com"
              className="flex items-center gap-3 text-gray-600 hover:text-orange-500"
            >
              <Mail className="w-5 h-5 text-orange-500" />
              <span>cdesign.ksa@gmail.com</span>
            </a>
            <div className="flex items-start gap-3 text-gray-600">
              <MapPin className="w-5 h-5 text-orange-500 mt-0.5" />
              <span>60 Street Front of ABYAT</span>
            </div>
          </div>
        </div>

        {/* Mobile Menu CTA */}
        <div className="px-6 pb-6">
          <Button className="w-full metallic-button text-white py-3 rounded-none font-semibold">Get a Quote</Button>
        </div>
      </div>

      {/* Header */}
      <header className="bg-gray-50 border-b border-gray-200 relative z-30">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <div className="flex items-center">
              <Image
                src="/images/creative-design-logo.png"
                alt="Creative Design Logo"
                width={220}
                height={88}
                className="h-12 lg:h-14 w-auto"
              />
            </div>

            {/* Desktop Contact Info */}
            <div className="hidden xl:flex items-center space-x-6 text-sm">
              <div className="flex items-center gap-2 text-gray-600">
                <Phone className="w-4 h-4 text-orange-500" />
                <span>+966 59 876 9111</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <Mail className="w-4 h-4 text-orange-500" />
                <span>cdesign.ksa@gmail.com</span>
              </div>
              <div className="flex items-center gap-2 text-gray-600">
                <MapPin className="w-4 h-4 text-orange-500" />
                <span>60 Street Front of ABYAT</span>
              </div>
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="lg:hidden p-2 hover:bg-gray-200 rounded-full transition-colors"
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center justify-center mt-4 space-x-8 text-sm font-medium">
            <a href="#home" className="text-gray-700 hover:text-orange-500 transition-colors">
              Home
            </a>
            <a href="/products" className="text-gray-700 hover:text-orange-500 transition-colors">
              Products
            </a>
            <a href="#portfolio" className="text-gray-700 hover:text-orange-500 transition-colors">
              Portfolio
            </a>
            <a href="#quote" className="text-gray-700 hover:text-orange-500 transition-colors">
              Quote Request
            </a>
            <a href="#contact" className="text-gray-700 hover:text-orange-500 transition-colors">
              Contact
            </a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden">
        {/* Background Montage */}
        <div className="absolute inset-0">
          <div className="absolute inset-0 bg-gradient-to-br from-black/70 via-black/50 to-transparent z-10"></div>
          <Image
            src="/images/hero-montage.png"
            alt="Phenolic Tags, Vehicle Graphics, and Printing Services"
            fill
            className="object-cover"
          />
        </div>

        {/* Content */}
        <div className="relative z-20 h-full flex items-center">
          <div className="container mx-auto px-6">
            <div className="max-w-3xl">
              <h1 className="text-4xl md:text-5xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                Precision.
                <br />
                Durability.
                <br />
                <span className="text-gradient">Identity.</span>
              </h1>
              <p className="text-lg md:text-xl text-gray-200 mb-8 max-w-2xl">
                From industrial-grade phenolic labels to premium vehicle branding & marketing prints.
              </p>
              <Button
                size="lg"
                className="metallic-button text-white px-6 md:px-8 py-4 md:py-6 text-base md:text-lg font-semibold rounded-none relative"
              >
                Request a Custom Quote
                <ArrowRight className="ml-2 w-4 md:w-5 h-4 md:h-5" />
              </Button>
            </div>
          </div>
        </div>

        {/* Asymmetric Shape */}
        <div className="absolute bottom-0 left-0 right-0 h-16 md:h-24 bg-white transform -skew-y-2 origin-bottom-right"></div>
      </section>

      {/* Services Overview */}
      <section id="products" className="py-16 md:py-20 relative">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-0 -mt-8 md:-mt-12">
            {services.map((service, index) => (
              <div
                key={index}
                className={`relative group cursor-pointer transform transition-all duration-500 ${
                  index === 1 ? "lg:-mt-8" : index === 2 ? "lg:-mt-16" : ""
                }`}
                onMouseEnter={() => setHoveredService(index)}
                onMouseLeave={() => setHoveredService(null)}
              >
                <div
                  className={`h-[350px] md:h-[400px] bg-gradient-to-br ${service.color} p-6 md:p-8 flex flex-col justify-between relative overflow-hidden`}
                >
                  {/* Service Image Background */}
                  <div className="absolute inset-0 opacity-20">
                    <Image
                      src={service.image || "/placeholder.svg"}
                      alt={service.title}
                      fill
                      className="object-cover"
                    />
                  </div>

                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div
                      className="absolute inset-0 bg-repeat"
                      style={{
                        backgroundImage: `url("data:image/svg+xml,%3Csvg width='40' height='40' viewBox='0 0 40 40' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='white' fillOpacity='0.3'%3E%3Cpath d='M0 40L40 0H20L0 20M40 40V20L20 40'/%3E%3C/g%3E%3C/svg%3E")`,
                        backgroundSize: "40px 40px",
                      }}
                    ></div>
                  </div>

                  <div className="relative z-10">
                    <div className="text-4xl md:text-5xl mb-4">{service.icon}</div>
                    <h3 className="text-2xl md:text-3xl font-bold text-white mb-2">{service.title}</h3>
                    <p className="text-white/80 text-xs md:text-sm uppercase tracking-wider">{service.subtitle}</p>
                  </div>

                  <div className="relative z-10">
                    <p className="text-white/90 text-base md:text-lg leading-relaxed">{service.description}</p>
                  </div>

                  {/* Hover Effect */}
                  <div
                    className={`absolute inset-0 bg-black/20 transform transition-transform duration-500 ${
                      hoveredService === index ? "translate-y-0" : "translate-y-full"
                    }`}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Client Logos Section */}
      <ClientLogos />

      {/* Portfolio Carousel */}
      <section id="portfolio" className="py-16 md:py-20 bg-gray-50">
        <div className="container mx-auto px-6">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">Our Portfolio</h2>
            <p className="text-gray-600 text-lg">Recent projects showcasing our craftsmanship</p>
          </div>

          <div className="max-w-4xl mx-auto">
            <div className="relative">
              <div className="overflow-hidden rounded-lg shadow-xl">
                <Image
                  src={portfolioImages[currentPortfolioImage].src || "/placeholder.svg"}
                  alt={portfolioImages[currentPortfolioImage].title}
                  width={800}
                  height={400}
                  className="w-full h-[300px] md:h-[400px] object-cover"
                />
                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-6">
                  <h3 className="text-xl font-semibold text-white mb-1">
                    {portfolioImages[currentPortfolioImage].title}
                  </h3>
                  <p className="text-orange-300">{portfolioImages[currentPortfolioImage].material}</p>
                </div>
              </div>

              {/* Navigation Buttons */}
              <button
                onClick={prevPortfolioImage}
                className="absolute left-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all"
              >
                <ArrowRight className="w-5 h-5 rotate-180" />
              </button>
              <button
                onClick={nextPortfolioImage}
                className="absolute right-4 top-1/2 -translate-y-1/2 bg-white/90 hover:bg-white p-2 rounded-full shadow-lg transition-all"
              >
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>

            {/* Thumbnail Indicators */}
            <div className="flex justify-center mt-6 gap-2">
              {portfolioImages.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setCurrentPortfolioImage(index)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    index === currentPortfolioImage ? "bg-orange-500 w-8" : "bg-gray-300"
                  }`}
                />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Visual Divider */}
      <div className="h-16 brush-metal relative overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="w-full h-0.5 bg-gradient-to-r from-transparent via-gray-400 to-transparent"></div>
        </div>
      </div>

      {/* Client Trust Strip */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {trustFactors.map((factor, index) => (
              <div key={index} className="text-center group">
                <div className="inline-flex items-center justify-center w-14 h-14 bg-white rounded-full shadow-md mb-4 group-hover:shadow-lg transition-shadow">
                  <factor.icon className="w-6 h-6 text-orange-500" />
                </div>
                <h4 className="font-semibold text-gray-900 mb-1">{factor.title}</h4>
                <p className="text-sm text-gray-500">{factor.micro}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="bg-gray-900 text-white relative overflow-hidden">
        {/* Circuit Pattern Background */}
        <div className="absolute inset-0 circuit-pattern opacity-5"></div>

        <div className="relative z-10 container mx-auto px-6 py-16">
          <div className="grid md:grid-cols-3 gap-12">
            {/* Contact */}
            <div>
              <h3 className="text-xl font-bold mb-6">Contact</h3>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-orange-400" />
                  <span>+966 59 876 9111</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-orange-400" />
                  <span>cdesign.ksa@gmail.com</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-orange-400" />
                  <span>60 Street Front of ABYAT</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-xl font-bold mb-6">Quick Links</h3>
              <div className="space-y-3">
                <a href="#" className="block text-gray-300 hover:text-orange-400 transition-colors">
                  Products
                </a>
                <a href="#" className="block text-gray-300 hover:text-orange-400 transition-colors">
                  Portfolio
                </a>
                <a href="#" className="block text-gray-300 hover:text-orange-400 transition-colors">
                  Quote Request
                </a>
                <a href="#" className="block text-gray-300 hover:text-orange-400 transition-colors">
                  About Us
                </a>
              </div>
            </div>

            {/* Request Callback */}
            <div>
              <h3 className="text-xl font-bold mb-6">Request Callback</h3>
              <div className="space-y-4">
                <Input
                  placeholder="Your Name"
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 rounded-none"
                />
                <Input
                  placeholder="Phone Number"
                  className="bg-gray-800 border-gray-700 text-white placeholder-gray-400 rounded-none"
                />
                <Button className="w-full bg-orange-500 hover:bg-orange-600 text-white rounded-none">
                  Request Callback
                </Button>
              </div>
              <div className="mt-6 flex items-center gap-3 text-gray-400">
                <Instagram className="w-5 h-5" />
                <span>@creative_designksa</span>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-12 pt-8 text-center text-gray-400">
            <p>&copy; {new Date().getFullYear()} Creative Design | Advertising & Marketing. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
