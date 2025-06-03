// Re-adapting the existing ClientLogos component for the new theme
// Assuming the logo paths in public/images/clients/ are still valid
"use client"

import { useEffect, useState } from "react"
import Image from "next/image"

interface ClientLogo {
  name: string
  logoUrl: string
}

const ALL_CLIENT_LOGOS: ClientLogo[] = [
  { name: "Saudi Aramco", logoUrl: "/images/clients/saudi-aramco.png" },
  { name: "SABIC", logoUrl: "/images/clients/sabic.png" },
  { name: "STC", logoUrl: "/images/clients/stc.png" },
  { name: "Almarai", logoUrl: "/images/clients/almarai.png" },
  { name: "Saudi Airlines", logoUrl: "/images/clients/saudia.png" },
  { name: "Al Rajhi Bank", logoUrl: "/images/clients/alrajhi.png" },
  { name: "NEOM", logoUrl: "/images/clients/neom.png" },
  { name: "Red Sea Global", logoUrl: "/images/clients/red-sea.png" },
  // Add more if needed, or ensure these 8 are diverse enough
]

export default function ClientLogos() {
  const [displayedLogos, setDisplayedLogos] = useState<ClientLogo[]>([])

  useEffect(() => {
    const shuffled = [...ALL_CLIENT_LOGOS].sort(() => 0.5 - Math.random())
    setDisplayedLogos(shuffled.slice(0, 8)) // Display up to 8 logos
  }, [])

  if (displayedLogos.length === 0) {
    // Optional: render nothing or a placeholder if logos are still loading or empty
    return null
  }

  return (
    <section className="py-16 md:py-24 bg-printibay-gray-soft">
      <div className="container mx-auto px-4 md:px-6">
        <h2 className="font-heading text-3xl md:text-4xl font-bold text-center text-printibay-charcoal mb-12">
          Trusted By Leading Saudi Enterprises
        </h2>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 md:gap-12 items-center">
          {displayedLogos.map((logo) => (
            <div key={logo.name} className="flex justify-center items-center">
              <div className="relative h-12 w-36 sm:w-40 opacity-70 hover:opacity-100 transition-opacity duration-300 grayscale hover:grayscale-0">
                <Image
                  src={logo.logoUrl || "/placeholder.svg"}
                  alt={`${logo.name} logo`}
                  layout="fill"
                  objectFit="contain"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
