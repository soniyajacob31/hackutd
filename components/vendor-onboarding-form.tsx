"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { ArrowRight, ArrowLeft, Check } from "lucide-react"
import Link from "next/link"

const VENDOR_TYPES = ["SaaS", "Data Processor", "Payments", "Other"]
const REGIONS = ["North America", "Europe", "Asia", "South America", "Africa", "Oceania"]

interface FormData {
  companyName: string
  emailDomain: string
  vendorType: string
  region: string
  countryCode: string
  contactName: string
  contactEmail: string
  contactTitle: string
}

export function VendorOnboardingForm({ onSubmit }: { onSubmit: (id: string) => void }) {
  const [step, setStep] = useState(1)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState("")
  const [formData, setFormData] = useState<FormData>({
    companyName: "",
    emailDomain: "",
    vendorType: "",
    region: "",
    countryCode: "",
    contactName: "",
    contactEmail: "",
    contactTitle: "",
  })

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
    setError("")
  }

  const isStep1Valid = formData.companyName && formData.emailDomain && formData.vendorType

  const isStep2Valid = formData.region && formData.countryCode

  const isStep3Valid = formData.contactName && formData.contactEmail && formData.contactTitle

  const handleNext = () => {
    if (step === 1 && isStep1Valid) {
      setStep(2)
    } else if (step === 2 && isStep2Valid) {
      setStep(3)
    }
  }

  const handleSubmit = async () => {
    if (!isStep3Valid) return

    setIsLoading(true)
    try {
      const response = await fetch("/api/vendors", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          companyName: formData.companyName,
          emailDomain: formData.emailDomain,
          vendorType: formData.vendorType,
          region: formData.region,
          countryCode: formData.countryCode,
          registrationId: `${formData.companyName.substring(0, 3).toUpperCase()}-${new Date().getFullYear()}-${Math.random().toString(36).substr(2, 3).toUpperCase()}`,
          status: "submitted",
          submittedAt: new Date().toISOString(),
          contacts: [
            {
              name: formData.contactName,
              email: formData.contactEmail,
              title: formData.contactTitle,
            },
          ],
        }),
      })

      const data = await response.json()
      onSubmit(data.vendor.id)
    } catch (err) {
      setError("Failed to submit. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background text-foreground flex items-center justify-center px-4 py-8">
      {/* Background gradient effects */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-2xl">
        {/* Header */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-block mb-4">
            <div className="text-2xl font-bold gradient-text">OnDeck</div>
          </Link>
          <h1 className="text-4xl font-bold mb-2">Vendor Onboarding</h1>
          <p className="text-muted-foreground">Complete your vendor profile to get started</p>
        </div>

        {/* Progress Indicator */}
        <div className="flex justify-between mb-12">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex flex-col items-center flex-1">
              <div
                className={`w-10 h-10 rounded-full flex items-center justify-center font-semibold mb-2 ${
                  s < step
                    ? "bg-primary text-primary-foreground"
                    : s === step
                      ? "bg-primary text-primary-foreground"
                      : "bg-card border border-border text-muted-foreground"
                }`}
              >
                {s < step ? <Check className="w-5 h-5" /> : s}
              </div>
              <span className="text-xs text-muted-foreground text-center">
                {s === 1 ? "Company" : s === 2 ? "Location" : "Contact"}
              </span>
            </div>
          ))}
        </div>

        {/* Form Card */}
        <Card className="glass-card border-white/10 mb-8">
          <CardHeader>
            <CardTitle>
              {step === 1 ? "Company Information" : step === 2 ? "Location Details" : "Contact Information"}
            </CardTitle>
            <CardDescription>
              {step === 1
                ? "Tell us about your company"
                : step === 2
                  ? "Where is your company located?"
                  : "Who should we contact?"}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {/* Step 1: Company Information */}
              {step === 1 && (
                <>
                  <div className="space-y-2">
                    <label htmlFor="companyName" className="text-sm font-medium">
                      Company Name
                    </label>
                    <Input
                      id="companyName"
                      placeholder="Acme Corp"
                      value={formData.companyName}
                      onChange={(e) => handleInputChange("companyName", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="emailDomain" className="text-sm font-medium">
                      Email Domain
                    </label>
                    <Input
                      id="emailDomain"
                      placeholder="acmecorp.com"
                      value={formData.emailDomain}
                      onChange={(e) => handleInputChange("emailDomain", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="vendorType" className="text-sm font-medium">
                      Vendor Type
                    </label>
                    <Select value={formData.vendorType} onValueChange={(v) => handleInputChange("vendorType", v)}>
                      <SelectTrigger id="vendorType">
                        <SelectValue placeholder="Select vendor type" />
                      </SelectTrigger>
                      <SelectContent>
                        {VENDOR_TYPES.map((type) => (
                          <SelectItem key={type} value={type}>
                            {type}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </>
              )}

              {/* Step 2: Location Details */}
              {step === 2 && (
                <>
                  <div className="space-y-2">
                    <label htmlFor="region" className="text-sm font-medium">
                      Region
                    </label>
                    <Select value={formData.region} onValueChange={(v) => handleInputChange("region", v)}>
                      <SelectTrigger id="region">
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent>
                        {REGIONS.map((region) => (
                          <SelectItem key={region} value={region}>
                            {region}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="countryCode" className="text-sm font-medium">
                      Country Code
                    </label>
                    <Input
                      id="countryCode"
                      placeholder="US"
                      maxLength={2}
                      value={formData.countryCode}
                      onChange={(e) => handleInputChange("countryCode", e.target.value.toUpperCase())}
                    />
                  </div>
                </>
              )}

              {/* Step 3: Contact Information */}
              {step === 3 && (
                <>
                  <div className="space-y-2">
                    <label htmlFor="contactName" className="text-sm font-medium">
                      Contact Name
                    </label>
                    <Input
                      id="contactName"
                      placeholder="John Doe"
                      value={formData.contactName}
                      onChange={(e) => handleInputChange("contactName", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contactEmail" className="text-sm font-medium">
                      Contact Email
                    </label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="john@acmecorp.com"
                      value={formData.contactEmail}
                      onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <label htmlFor="contactTitle" className="text-sm font-medium">
                      Contact Title
                    </label>
                    <Input
                      id="contactTitle"
                      placeholder="Chief Compliance Officer"
                      value={formData.contactTitle}
                      onChange={(e) => handleInputChange("contactTitle", e.target.value)}
                    />
                  </div>
                </>
              )}

              {/* Error Message */}
              {error && (
                <div className="p-3 bg-destructive/20 border border-destructive/50 rounded-lg text-sm text-destructive">
                  {error}
                </div>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Navigation Buttons */}
        <div className="flex gap-4">
          {step > 1 && (
            <Button variant="outline" onClick={() => setStep(step - 1)} className="gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back
            </Button>
          )}

          {step < 3 ? (
            <Button
              onClick={handleNext}
              disabled={!isStep1Valid && step === 1} // Disable Step 1 check
              className="gap-2 ml-auto"
            >
              Next
              <ArrowRight className="w-4 h-4" />
            </Button>
          ) : (
            <Button onClick={handleSubmit} disabled={!isStep3Valid || isLoading} className="gap-2 ml-auto">
              {isLoading ? "Submitting..." : "Submit"}
              <ArrowRight className="w-4 h-4" />
            </Button>
          )}
        </div>

        {/* Footer Links */}
        <div className="text-center text-sm text-muted-foreground mt-8">
          <p>
            Back to{" "}
            <Link href="/" className="text-primary hover:underline">
              home
            </Link>
          </p>
        </div>
      </div>
    </div>
  )
}
