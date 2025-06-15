import type React from "react"
import type { Metadata } from "next"
import { DM_Sans, DM_Mono } from "next/font/google"
import "./globals.css"
import Header from "@/components/layout/Header"
import Footer from "@/components/layout/Footer"
import WhatsAppButton from "@/components/ui/WhatsAppButton"
import { cn } from "@/lib/utils"
import PageTransitionEffect from "@/components/layout/page-transition-effect"

// Assuming "Pilu" is a custom font. For this example, we'll use DM Sans as a stand-in for Pilu.
// If you have Pilu font files, you'd load them here.
// e.g., const pilu = localFont({ src: '../public/fonts/Pilu-Variable.woff2', variable: '--font-pilu' })
const pilu_font_stand_in = DM_Sans({
  subsets: ["latin"],
  variable: "--font-pilu", // This will be used by Tailwind's fontFamily.heading
  weight: ["400", "500", "700", "900"], // Pilu might be bolder
  display: "swap",
})

const dm_sans_body = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dmsans", // General sans fallback
  weight: ["400", "500", "700"],
  display: "swap",
})

const dm_mono_body = DM_Mono({
  subsets: ["latin"],
  variable: "--font-dmsans-mono", // This will be used by Tailwind's fontFamily.body
  weight: ["300", "400", "500"],
  display: "swap",
})

export const metadata: Metadata = {
  title: "Creative Design | Advertising & Marketing - Saudi Arabia",
  description:
    "Your premier partner for phenolic tags, vehicle wraps, engraved signage, and custom printing services in Saudi Arabia.",
  generator: "v0.dev",
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="en" className={cn(pilu_font_stand_in.variable, dm_sans_body.variable, dm_mono_body.variable)}>
      <body>
        <Header />
        <PageTransitionEffect>
          <main>{children}</main>
        </PageTransitionEffect>
        <Footer />
        <WhatsAppButton phoneNumber="+966598769111" />
      </body>
    </html>
  )
}
