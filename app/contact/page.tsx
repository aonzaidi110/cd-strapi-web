import { useEffect, useRef } from "react";
// ...existing code...
import { GoogleMap, useJsApiLoader, Marker } from "@react-google-maps/api";
"use client"

import { useState, type FormEvent, useEffect as useEffectReact } from "react"
import Image from "next/image"
import Link from "next/link"
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from "@/components/ui/breadcrumb"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Loader2, CheckCircle, Mail, Phone, MapPin } from "lucide-react"
import type { ContactHero } from "@/lib/types/contact-hero"
import type { ContactFormConfig } from "@/lib/types/contact-form-config"
import type { ContactBusinessHours } from "@/lib/types/contact-business-hours"
import type { ContactMap } from "@/lib/types/contact-map"

export default function ContactPage() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [subject, setSubject] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const [hero, setHero] = useState<ContactHero | null>(null)
  const [formConfig, setFormConfig] = useState<ContactFormConfig | null>(null)
  const [businessHours, setBusinessHours] = useState<ContactBusinessHours | null>(null)
  const [contactMap, setContactMap] = useState<ContactMap | null>(null)

  useEffectReact(() => {
    let isMounted = true
    fetch('/api/contact-hero', { cache: 'no-store' })
      .then((r) => r.json())
      .then((json) => { if (isMounted && json?.success && json?.data) setHero(json.data as ContactHero) })
      .catch(() => {})

    fetch('/api/contact-form-config', { cache: 'no-store' })
      .then((r) => r.json())
      .then((json) => { if (isMounted && json?.success && json?.data) setFormConfig(json.data as ContactFormConfig) })
      .catch(() => {})

    fetch('/api/contact-business-hours', { cache: 'no-store' })
      .then((r) => r.json())
      .then((json) => { if (isMounted && json?.success && json?.data) setBusinessHours(json.data as ContactBusinessHours) })
      .catch(() => {})

    fetch('/api/contact-map', { cache: 'no-store' })
      .then((r) => r.json())
      .then((json) => { if (isMounted && json?.success && json?.data) setContactMap(json.data as ContactMap) })
      .catch(() => {})

    return () => { isMounted = false }
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitSuccess(false)
    setSubmitError(null)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Simulate success/failure
    if (email.includes("error")) {
      setSubmitError(formConfig?.errorMessage || "Failed to send message. Please try again later.")
    } else {
      console.log("Contact Message Submitted:", { fullName, email, subject, message })
      setSubmitSuccess(true)
      setTimeout(() => { setFullName(""); setEmail(""); setSubject(""); setMessage("") }, 500)
    }
    setIsSubmitting(false)
  }

  return (
    <div className="bg-printibay-gray-soft min-h-screen font-body text-printibay-charcoal overflow-x-hidden">
      {/* Hero Section */}
      <section className="relative bg-printibay-white pt-12 pb-16 md:pt-16 md:pb-20 border-b border-printibay-gray-medium/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <Breadcrumb className="justify-center mb-4 md:mb-6">
            <BreadcrumbList>
              <BreadcrumbItem>
                <BreadcrumbLink asChild>
                  <Link href="/">Home</Link>
                </BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator />
              <BreadcrumbItem>
                <BreadcrumbPage>Contact Us</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-printibay-charcoal mb-6">
            {hero?.title || 'Get in Touch'}
          </h1>
          <p className="font-body text-lg md:text-xl text-printibay-charcoal/80 max-w-3xl mx-auto mb-8">
            {hero?.subtitle || "We're here to help with all your printing and branding needs. Reach out to us with your questions, project inquiries, or feedback."}
          </p>
          <div className="relative w-full max-w-4xl h-64 md:h-80 mx-auto rounded-xl overflow-hidden shadow-xl border border-printibay-gray-medium/20">
            <Image
              src={hero?.bannerImage?.url ? (hero.bannerImage.url.startsWith('http') ? hero.bannerImage.url : `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${hero.bannerImage.url}`) : "/placeholder.svg?width=1000&height=400"}
              alt={hero?.bannerImage?.alt || "Contact Us Banner"}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Contact Content Section */}
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-10 md:gap-12">
            {/* Left Column: Contact Information */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white p-6 rounded-lg shadow-lg border border-printibay-gray-medium/20">
                <h2 className="font-heading text-2xl font-bold text-printibay-charcoal mb-4">Our Details</h2>
                <p className="font-body text-printibay-charcoal/75 mb-6">
                  Feel free to contact us through any of the following channels. Our team is ready to assist you.
                </p>
                <div className="space-y-4">
                  <a href="tel:+966598769111" className="flex items-center gap-3 text-printibay-charcoal/80 hover:text-printibay-orange transition-colors">
                    <Phone className="w-5 h-5 text-printibay-orange" />
                    <span>+966 59 876 9111</span>
                  </a>
                  <a href="mailto:cdesign.ksa@gmail.com" className="flex items-center gap-3 text-printibay-charcoal/80 hover:text-printibay-orange transition-colors">
                    <Mail className="w-5 h-5 text-printibay-orange" />
                    <span>cdesign.ksa@gmail.com</span>
                  </a>
                  <div className="flex items-start gap-3 text-printibay-charcoal/80">
                    <MapPin className="w-5 h-5 text-printibay-orange mt-0.5" />
                    <span>60 Street Front of ABYAT, Saudi Arabia</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-printibay-gray-medium/20">
                <h3 className="font-heading text-xl font-bold text-printibay-charcoal mb-4">{businessHours?.title || 'Business Hours'}</h3>
                <ul className="font-body text-printibay-charcoal/75 space-y-2">
                  {(businessHours?.lines || ['Sunday - Thursday: 9:00 AM - 6:00 PM','Friday - Saturday: Closed']).map((line, idx) => (
                    <li key={idx}>{line}</li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-lg shadow-xl border border-printibay-gray-medium/30">
              {submitSuccess ? (
                <div className="py-12 text-center">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                  <h3 className="font-heading text-2xl font-bold text-printibay-charcoal mb-3">{formConfig?.successTitle || 'Message Sent!'}</h3>
                  <p className="font-body text-printibay-charcoal/70 mb-6">
                    {formConfig?.successBody || 'Thank you for contacting us. We will review your message and get back to you as soon as possible.'}
                  </p>
                  <Button asChild className="bg-printibay-orange hover:bg-printibay-orange/90 text-white">
                    <Link href="/">{formConfig?.successButtonText || 'Return to Homepage'}</Link>
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <h2 className="font-heading text-2xl font-bold text-printibay-charcoal mb-4">{formConfig?.formTitle || 'Send Us a Message'}</h2>
                  <div>
                    <Label htmlFor="fullName" className="text-printibay-charcoal/90 mb-1 block">
                      {formConfig?.fullNameLabel || 'Full Name'} <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="fullName"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder={formConfig?.fullNamePlaceholder || 'Your Full Name'}
                      required
                      className="border-printibay-gray-medium focus:border-printibay-orange"
                    />
                  </div>
                  <div>
                    <Label htmlFor="email" className="text-printibay-charcoal/90 mb-1 block">
                      {formConfig?.emailLabel || 'Email Address'} <span className="text-red-500">*</span>
                    </Label>
                    <Input
                      id="email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={formConfig?.emailPlaceholder || 'your@email.com'}
                      required
                      className="border-printibay-gray-medium focus:border-printibay-orange"
                    />
                  </div>
                  <div>
                    <Label htmlFor="subject" className="text-printibay-charcoal/90 mb-1 block">
                      {formConfig?.subjectLabel || 'Subject'}
                    </Label>
                    <Input
                      id="subject"
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={formConfig?.subjectPlaceholder || 'Regarding your services...'}
                      className="border-printibay-gray-medium focus:border-printibay-orange"
                    />
                  </div>
                  <div>
                    <Label htmlFor="message" className="text-printibay-charcoal/90 mb-1 block">
                      {formConfig?.messageLabel || 'Your Message'} <span className="text-red-500">*</span>
                    </Label>
                    <Textarea
                      id="message"
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder={formConfig?.messagePlaceholder || 'Type your message here...'}
                      rows={6}
                      required
                      className="border-printibay-gray-medium focus:border-printibay-orange"
                    />
                  </div>
                  {submitError && <p className="text-sm text-red-600">{submitError}</p>}
                  <Button
                    type="submit"
                    className="w-full bg-printibay-orange hover:bg-printibay-orange/90 text-white font-semibold text-base py-3.5 h-14 text-lg"
                    disabled={isSubmitting}
                  >
                    {isSubmitting ? (
                      <>
                        <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                        {formConfig?.submittingText || 'Sending Message...'}
                      </>
                    ) : (
                      formConfig?.submitButtonText || 'Send Message'
                    )}
                  </Button>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Map Section */}
      <section className="py-12 md:py-16 bg-printibay-white border-t border-printibay-gray-medium/30">
        <div className="container mx-auto px-4 md:px-6 text-center">
          <h2 className="font-heading text-3xl md:text-4xl font-bold text-printibay-charcoal mb-6">
            {contactMap?.title || 'Find Our Location'}
          </h2>
          { (contactMap?.subtitle || '').length > 0 && (
            <p className="font-body text-lg text-printibay-charcoal/80 max-w-xl mx-auto mb-8">
              {contactMap?.subtitle}
            </p>
          )}
          <div className="relative w-full max-w-4xl h-64 md:h-96 mx-auto rounded-xl overflow-hidden shadow-xl border border-printibay-gray-medium/20">
            <Image
              src={contactMap?.mapImage?.url ? (contactMap.mapImage.url.startsWith('http') ? contactMap.mapImage.url : `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${contactMap.mapImage.url}`) : "/image.png"}
              alt={contactMap?.mapImage?.alt || "Our Location on Map"}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
            <div className="absolute inset-0 bg-black/10"></div>
            <div className="absolute inset-0 flex items-center justify-center">
              <Button
                asChild
                variant="secondary"
                className="bg-white/90 hover:bg-white text-printibay-charcoal font-semibold px-6 py-3 rounded-full shadow-lg"
              >
                <a
                  href={contactMap?.mapLinkUrl || "https://www.google.com/maps/search/?api=1&query=60+Street+Front+of+ABYAT,+Saudi+Arabia"}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {contactMap?.mapLinkText || 'Open in Google Maps'}
                </a>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
