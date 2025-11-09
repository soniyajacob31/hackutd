"use client"

import { useState } from "react"
import { VendorOnboardingForm } from "@/components/vendor-onboarding-form"
import { VendorResultsPage } from "@/components/vendor-results-page"

export default function VendorPortal() {
  const [submitted, setSubmitted] = useState(false)
  const [vendorId, setVendorId] = useState<string | null>(null)

  const handleFormSubmit = (id: string) => {
    setVendorId(id)
    setSubmitted(true)
  }

  const handleReset = () => {
    setSubmitted(false)
    setVendorId(null)
  }

  return (
    <div className="min-h-screen bg-background text-foreground">
      {submitted && vendorId ? (
        <VendorResultsPage vendorId={vendorId} onReset={handleReset} />
      ) : (
        <VendorOnboardingForm onSubmit={handleFormSubmit} />
      )}
    </div>
  )
}
