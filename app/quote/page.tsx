"use client"

import { useState, type FormEvent, useEffect } from "react"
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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"
import { UploadCloud, Loader2, CheckCircle, Mail, Phone, MapPin } from "lucide-react"
import type { QuoteHero } from "@/lib/types/quote-hero"
import type { QuoteContactInfo } from "@/lib/types/quote-contact-info"

interface QuoteCategory {
  id: string
  name: string
}

interface TimelineOption {
  id: string
  name: string
}

const quoteCategories: QuoteCategory[] = [
  { id: "general-inquiry", name: "General Inquiry" },
  { id: "engraving", name: "Engraving & Industrial Marking" },
  { id: "vehicle-branding", name: "Vehicle Branding" },
  { id: "commercial-printing", name: "Commercial & Marketing Prints" },
  { id: "signage-display", name: "Signage & Display Solutions" },
  { id: "promotional-products", name: "Promotional Products & Gifts" },
  { id: "custom-packaging", name: "Custom Packaging" },
  { id: "on-site-services", name: "On-Site Services" },
  { id: "other", name: "Other" },
]

const timelineOptions: TimelineOption[] = [
  { id: "flexible", name: "Flexible (Standard)" },
  { id: "1-2-weeks", name: "1-2 Weeks (Moderate Rush)" },
  { id: "urgent", name: "Urgent (ASAP)" },
]

export default function RequestQuotePage() {
  const [fullName, setFullName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [serviceType, setServiceType] = useState("")
  const [quantity, setQuantity] = useState("")
  const [projectDescription, setProjectDescription] = useState("")
  const [targetTimeline, setTargetTimeline] = useState("")
  const [uploadedFile, setUploadedFile] = useState<File | null>(null)
  const [agreedToTerms, setAgreedToTerms] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const [hero, setHero] = useState<QuoteHero | null>(null)
  const [contactInfo, setContactInfo] = useState<QuoteContactInfo | null>(null)

  useEffect(() => {
    let isMounted = true
    fetch('/api/quote-hero', { cache: 'no-store' })
      .then((r) => r.json())
      .then((json) => {
        if (!isMounted) return
        if (json?.success && json?.data) setHero(json.data as QuoteHero)
      })
      .catch(() => {})

    fetch('/api/quote-contact-info', { cache: 'no-store' })
      .then((r) => r.json())
      .then((json) => {
        if (!isMounted) return
        if (json?.success && json?.data) setContactInfo(json.data as QuoteContactInfo)
      })
      .catch(() => {})

    return () => {
      isMounted = false
    }
  }, [])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitSuccess(false)
    setSubmitError(null)

    await new Promise((resolve) => setTimeout(resolve, 1500))

    if (email.includes("error")) {
      setSubmitError("Failed to send quote request. Please try again later.")
    } else {
      console.log("Quote Request Submitted:", {
        fullName,
        email,
        phone,
        serviceType,
        quantity,
        projectDescription,
        targetTimeline,
        uploadedFile: uploadedFile?.name,
        agreedToTerms,
      })
      setSubmitSuccess(true)
      setTimeout(() => {
        setFullName("")
        setEmail("")
        setPhone("")
        setServiceType("")
        setQuantity("")
        setProjectDescription("")
        setTargetTimeline("")
        setUploadedFile(null)
        setAgreedToTerms(false)
      }, 500)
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
                <BreadcrumbPage>Request a Quote</BreadcrumbPage>
              </BreadcrumbItem>
            </BreadcrumbList>
          </Breadcrumb>
          <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-printibay-charcoal mb-6">
            {hero?.title || 'Request a Custom Quote'}
          </h1>
          <p className="font-body text-lg md:text-xl text-printibay-charcoal/80 max-w-3xl mx-auto mb-8">
            {hero?.subtitle || 'Tell us about your project, and our team will provide a personalized quote tailored to your specific needs and requirements.'}
          </p>
          <div className="relative w-full max-w-4xl h-64 md:h-80 mx-auto rounded-xl overflow-hidden shadow-xl border border-printibay-gray-medium/20">
            <Image
              src={hero?.bannerImage?.url ? (hero.bannerImage.url.startsWith('http') ? hero.bannerImage.url : `${process.env.NEXT_PUBLIC_STRAPI_URL || 'http://localhost:1337'}${hero.bannerImage.url}`) : "/placeholder.svg?width=1000&height=400"}
              alt={hero?.bannerImage?.alt || "Request a Quote"}
              fill
              style={{ objectFit: 'cover' }}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
          </div>
        </div>
      </section>

      {/* Quote Form Section */}
      <main className="py-12 md:py-16">
        <div className="container mx-auto px-4 md:px-6">
          <div className="grid lg:grid-cols-3 gap-10 md:gap-12">
            {/* Left Column: Contact Info / Intro */}
            <div className="lg:col-span-1 space-y-8">
              <div className="bg-white p-6 rounded-lg shadow-lg border border-printibay-gray-medium/20">
                <h2 className="font-heading text-2xl font-bold text-printibay-charcoal mb-4">{contactInfo?.title || 'Get Started'}</h2>
                <p className="font-body text-printibay-charcoal/75 mb-6">
                  {contactInfo?.description || 'Fill out the form to provide us with details about your project. The more information you provide, the more accurate our quote will be.'}
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-printibay-charcoal/80">
                    <Phone className="w-5 h-5 text-printibay-orange" />
                    <span>{contactInfo?.phone || '+966 59 876 9111'}</span>
                  </div>
                  <div className="flex items-center gap-3 text-printibay-charcoal/80">
                    <Mail className="w-5 h-5 text-printibay-orange" />
                    <span>{contactInfo?.email || 'cdesign.ksa@gmail.com'}</span>
                  </div>
                  <div className="flex items-start gap-3 text-printibay-charcoal/80">
                    <MapPin className="w-5 h-5 text-printibay-orange mt-0.5" />
                    <span>{contactInfo?.address || '60 Street Front of ABYAT, Saudi Arabia'}</span>
                  </div>
                </div>
              </div>

              <div className="bg-white p-6 rounded-lg shadow-lg border border-printibay-gray-medium/20">
                <h3 className="font-heading text-xl font-bold text-printibay-charcoal mb-4">What Happens Next?</h3>
                <ul className="list-disc list-inside font-body text-printibay-charcoal/75 space-y-2">
                  <li>Our team reviews your request.</li>
                  <li>We may contact you for more details.</li>
                  <li>Receive a detailed quote within 24-48 hours.</li>
                  <li>Proceed with design and production!</li>
                </ul>
              </div>
            </div>

            {/* Right Column: The Form */}
            <div className="lg:col-span-2 bg-white p-6 md:p-8 rounded-lg shadow-xl border border-printibay-gray-medium/30">
              {submitSuccess ? (
                <div className="py-12 text-center">
                  <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-6" />
                  <h3 className="font-heading text-2xl font-bold text-printibay-charcoal mb-3">Quote Request Sent!</h3>
                  <p className="font-body text-printibay-charcoal/70 mb-6">
                    Thank you for your inquiry. We have received your request and will get back to you within 24-48
                    business hours.
                  </p>
                  <Button asChild className="bg-printibay-orange hover:bg-printibay-orange/90 text-white">
                    <Link href="/">Return to Homepage</Link>
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  {/* Section 1: Contact Information */}
                  <fieldset className="space-y-4 border-b border-printibay-gray-medium/30 pb-6">
                    <legend className="font-heading text-xl font-bold text-printibay-charcoal mb-4">
                      1. Your Contact Information
                    </legend>
                    <div>
                      <Label htmlFor="fullName" className="text-printibay-charcoal/90 mb-1 block">
                        Full Name <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="fullName"
                        value={fullName}
                        onChange={(e) => setFullName(e.target.value)}
                        placeholder="John Doe"
                        required
                        className="border-printibay-gray-medium focus:border-printibay-orange"
                      />
                    </div>
                    <div>
                      <Label htmlFor="email" className="text-printibay-charcoal/90 mb-1 block">
                        Email Address <span className="text-red-500">*</span>
                      </Label>
                      <Input
                        id="email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="john.doe@example.com"
                        required
                        className="border-printibay-gray-medium focus:border-printibay-orange"
                      />
                    </div>
                    <div>
                      <Label htmlFor="phone" className="text-printibay-charcoal/90 mb-1 block">
                        Phone Number (Optional)
                      </Label>
                      <Input
                        id="phone"
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+966 5x xxx xxxx"
                        className="border-printibay-gray-medium focus:border-printibay-orange"
                      />
                    </div>
                  </fieldset>

                  {/* Section 2: Project Details */}
                  <fieldset className="space-y-4 border-b border-printibay-gray-medium/30 pb-6 pt-4">
                    <legend className="font-heading text-xl font-bold text-printibay-charcoal mb-4">
                      2. Project Details
                    </legend>
                    <div>
                      <Label htmlFor="serviceType" className="text-printibay-charcoal/90 mb-1 block">
                        Type of Product/Service <span className="text-red-500">*</span>
                      </Label>
                      <Select value={serviceType} onValueChange={setServiceType} required>
                        <SelectTrigger
                          id="serviceType"
                          className="border-printibay-gray-medium focus:border-printibay-orange"
                        >
                          <SelectValue placeholder="Select a service or product category" />
                        </SelectTrigger>
                        <SelectContent>
                          {quoteCategories.map((cat) => (
                            <SelectItem key={cat.id} value={cat.id}>
                              {cat.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label htmlFor="quantity" className="text-printibay-charcoal/90 mb-1 block">
                        Estimated Quantity (if applicable)
                      </Label>
                      <Input
                        id="quantity"
                        type="text"
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder="e.g., 500 pcs, 10 meters, 3 vehicles"
                        className="border-printibay-gray-medium focus:border-printibay-orange"
                      />
                    </div>
                    <div>
                      <Label htmlFor="projectDescription" className="text-printibay-charcoal/90 mb-1 block">
                        Detailed Project Description <span className="text-red-500">*</span>
                      </Label>
                      <Textarea
                        id="projectDescription"
                        value={projectDescription}
                        onChange={(e) => setProjectDescription(e.target.value)}
                        placeholder="Describe your project, including materials, dimensions, colors, and any specific requirements."
                        rows={6}
                        required
                        className="border-printibay-gray-medium focus:border-printibay-orange"
                      />
                    </div>
                    <div>
                      <Label htmlFor="targetTimeline" className="text-printibay-charcoal/90 mb-1 block">
                        Target Timeline
                      </Label>
                      <Select value={targetTimeline} onValueChange={setTargetTimeline}>
                        <SelectTrigger
                          id="targetTimeline"
                          className="border-printibay-gray-medium focus:border-printibay-orange"
                        >
                          <SelectValue placeholder="Select your desired timeline" />
                        </SelectTrigger>
                        <SelectContent>
                          {timelineOptions.map((option) => (
                            <SelectItem key={option.id} value={option.id}>
                              {option.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </fieldset>

                  {/* Section 3: Attachments */}
                  <fieldset className="space-y-4 border-b border-printibay-gray-medium/30 pb-6 pt-4">
                    <legend className="font-heading text-xl font-bold text-printibay-charcoal mb-4">
                      3. Upload Design File (Optional)
                    </legend>
                    <div className="mt-1 flex justify-center px-6 py-10 border-2 border-printibay-gray-medium/50 border-dashed rounded-md hover:border-printibay-orange/50 transition-colors">
                      <div className="space-y-1 text-center">
                        <UploadCloud className="mx-auto h-12 w-12 text-printibay-gray-dark" />
                        <div className="flex text-sm text-printibay-charcoal/70">
                          <Label
                            htmlFor="file-upload"
                            className="relative cursor-pointer rounded-md font-medium text-printibay-orange hover:text-printibay-orange/80 focus-within:outline-none focus-within:ring-2 focus-within:ring-offset-2 focus-within:ring-printibay-orange"
                          >
                            <span>Upload a file</span>
                            <Input
                              id="file-upload"
                              name="file-upload"
                              type="file"
                              className="sr-only"
                              onChange={(e) => setUploadedFile(e.target.files ? e.target.files[0] : null)}
                              accept=".pdf,.ai,.png,.jpg,.jpeg,.svg,.eps"
                            />
                          </Label>
                          <p className="pl-1">or drag and drop</p>
                        </div>
                        <p className="text-xs text-printibay-gray-dark">PDF, AI, SVG, PNG, JPG up to 10MB</p>
                        {uploadedFile && <p className="text-xs text-green-600 mt-1">Selected: {uploadedFile.name}</p>}
                      </div>
                    </div>
                  </fieldset>

                  {/* Section 4: Terms & Submit */}
                  <fieldset className="space-y-4 pt-4">
                    <div className="flex items-center space-x-2">
                      <Checkbox
                        id="agreedToTerms"
                        checked={agreedToTerms}
                        onCheckedChange={(checked) => setAgreedToTerms(!!checked)}
                        required
                      />
                      <Label htmlFor="agreedToTerms" className="text-sm font-normal text-printibay-charcoal/90">
                        I agree to the{" "}
                        <Link href="#" className="text-printibay-orange hover:underline">
                          Terms of Service
                        </Link>{" "}
                        and{" "}
                        <Link href="#" className="text-printibay-orange hover:underline">
                          Privacy Policy
                        </Link>
                        . <span className="text-red-500">*</span>
                      </Label>
                    </div>
                    {submitError && <p className="text-sm text-red-600">{submitError}</p>}
                    <Button
                      type="submit"
                      className="w-full bg-printibay-orange hover:bg-printibay-orange/90 text-white font-semibold text-base py-3.5 h-14 text-lg"
                      disabled={isSubmitting || !agreedToTerms}
                    >
                      {isSubmitting ? (
                        <>
                          <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                          Submitting Request...
                        </>
                      ) : (
                        hero?.primaryButtonText || "Submit Quote Request"
                      )}
                    </Button>
                  </fieldset>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
