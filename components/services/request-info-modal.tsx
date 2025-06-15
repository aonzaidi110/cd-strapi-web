"use client"

import type React from "react"

import { useState, type FormEvent } from "react"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { Loader2 } from "lucide-react"

interface RequestInfoModalProps {
  isOpen: boolean
  onClose: () => void
  serviceName: string | null
}

export default function RequestInfoModal({ isOpen, onClose, serviceName }: RequestInfoModalProps) {
  const [name, setName] = useState("")
  const [email, setEmail] = useState("")
  const [phone, setPhone] = useState("")
  const [message, setMessage] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitSuccess, setSubmitSuccess] = useState(false)
  const [submitError, setSubmitError] = useState<string | null>(null)

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    setSubmitSuccess(false)
    setSubmitError(null)

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500))

    // Simulate success/failure
    if (email.includes("error")) {
      // Simple way to test error state
      setSubmitError("Failed to send inquiry. Please try again later.")
    } else {
      console.log("Inquiry Submitted:", { serviceName, name, email, phone, message })
      setSubmitSuccess(true)
      // Reset form fields after a short delay
      setTimeout(() => {
        setName("")
        setEmail("")
        setPhone("")
        setMessage("")
      }, 500)
    }
    setIsSubmitting(false)
  }

  const handleCloseDialog = () => {
    onClose()
    // Reset states when dialog is closed, after animations
    setTimeout(() => {
      setSubmitSuccess(false)
      setSubmitError(null)
      if (!submitSuccess) {
        // Don't clear form if it was a success and user might want to see it
        setName("")
        setEmail("")
        setPhone("")
        setMessage("")
      }
    }, 300)
  }

  return (
    <Dialog open={isOpen} onOpenChange={handleCloseDialog}>
      <DialogContent className="sm:max-w-lg bg-printibay-white font-body">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl text-printibay-charcoal">Request Information</DialogTitle>
          {serviceName && (
            <DialogDescription className="text-printibay-charcoal/70">
              You are inquiring about: <span className="font-semibold text-printibay-orange">{serviceName}</span>.
              Please fill out the form below.
            </DialogDescription>
          )}
        </DialogHeader>

        {submitSuccess ? (
          <div className="py-8 text-center">
            <CheckCircleIcon className="w-16 h-16 text-green-500 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-printibay-charcoal mb-2">Inquiry Sent!</h3>
            <p className="text-printibay-charcoal/70">Thank you for your interest. We will get back to you shortly.</p>
            <Button
              onClick={handleCloseDialog}
              className="mt-6 bg-printibay-orange hover:bg-printibay-orange/90 text-white"
            >
              Close
            </Button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 pt-2">
            <div>
              <Label htmlFor="name" className="text-printibay-charcoal/90">
                Full Name
              </Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Your Full Name"
                required
                className="border-printibay-gray-medium focus:border-printibay-orange"
              />
            </div>
            <div>
              <Label htmlFor="email" className="text-printibay-charcoal/90">
                Email Address
              </Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="your@email.com"
                required
                className="border-printibay-gray-medium focus:border-printibay-orange"
              />
            </div>
            <div>
              <Label htmlFor="phone" className="text-printibay-charcoal/90">
                Phone Number (Optional)
              </Label>
              <Input
                id="phone"
                type="tel"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="Your Phone Number"
                className="border-printibay-gray-medium focus:border-printibay-orange"
              />
            </div>
            <div>
              <Label htmlFor="message" className="text-printibay-charcoal/90">
                Message / Questions
              </Label>
              <Textarea
                id="message"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder={`Please provide details or ask any questions about ${serviceName || "this service"}...`}
                rows={4}
                required
                className="border-printibay-gray-medium focus:border-printibay-orange"
              />
            </div>
            {submitError && <p className="text-sm text-red-600">{submitError}</p>}
            <DialogFooter>
              <Button
                type="button"
                variant="outline"
                onClick={handleCloseDialog}
                className="border-printibay-gray-medium text-printibay-charcoal hover:bg-printibay-gray-soft"
                disabled={isSubmitting}
              >
                Cancel
              </Button>
              <Button
                type="submit"
                className="bg-printibay-orange hover:bg-printibay-orange/90 text-white"
                disabled={isSubmitting}
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  "Submit Inquiry"
                )}
              </Button>
            </DialogFooter>
          </form>
        )}
      </DialogContent>
    </Dialog>
  )
}

// Helper Icon (can be moved to a separate icons file if used elsewhere)
function CheckCircleIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  )
}
