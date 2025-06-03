"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

// Define types for client logos
interface ClientLogo {
  name: string
  industry: string
  logoUrl: string
}

// Array of potential client logos
const CLIENT_LOGOS: ClientLogo[] = [
  {
    name: "Saudi Aramco",
    industry: "Energy",
    logoUrl: "/images/clients/saudi-aramco.png",
  },
  {
    name: "SABIC",
    industry: "Manufacturing",
    logoUrl: "/images/clients/sabic.png",
  },
  {
    name: "STC",
    industry: "Telecommunications",
    logoUrl: "/images/clients/stc.png",
  },
  {
    name: "Almarai",
    industry: "Food & Beverage",
    logoUrl: "/images/clients/almarai.png",
  },
  {
    name: "Saudi Airlines",
    industry: "Aviation",
    logoUrl: "/images/clients/saudia.png",
  },
  {
    name: "Al Rajhi Bank",
    industry: "Banking",
    logoUrl: "/images/clients/alrajhi.png",
  },
  {
    name: "NEOM",
    industry: "Development",
    logoUrl: "/images/clients/neom.png",
  },
  {
    name: "Red Sea Global",
    industry: "Tourism",
    logoUrl: "/images/clients/red-sea.png",
  },
  {
    name: "Panda Retail",
    industry: "Retail",
    logoUrl: "/images/clients/panda.png",
  },
  {
    name: "Jarir Bookstore",
    industry: "Retail",
    logoUrl: "/images/clients/jarir.png",
  },
  {
    name: "Saudi Electricity Company",
    industry: "Utilities",
    logoUrl: "/images/clients/sec.png",
  },
  {
    name: "Mobily",
    industry: "Telecommunications",
    logoUrl: "/images/clients/mobily.png",
  },
]

export default function ClientLogos() {
  const [displayedLogos, setDisplayedLogos] = useState<ClientLogo[]>([])

  // Randomly select logos on component mount
  useEffect(() => {
    // Shuffle array and take first 8 items
    const shuffled = [...CLIENT_LOGOS].sort(() => 0.5 - Math.random())
    setDisplayedLogos(shuffled.slice(0, 8))
  }, [])

  return (
    <section className="py-16 bg-gray-50">
      <div className="container mx-auto px-6">
        <h2 className="text-3xl md:text-4xl font-bold text-center text-gray-600 mb-12">
          Trusted By 150+ Leading Saudi Companies
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12">
          {displayedLogos.map((logo, index) => (
            <div key={index} className="flex items-center justify-center p-4 transition-transform hover:scale-105">
              <div className="relative h-12 w-full opacity-60 hover:opacity-100 transition-opacity">
                <Image
                  src={logo.logoUrl || "/placeholder.svg"}
                  alt={`${logo.name} logo`}
                  fill
                  className="object-contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
