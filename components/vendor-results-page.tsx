"use client"

import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { CheckCircle2, AlertCircle, BarChart3, Mail, Globe, Tag } from "lucide-react"
import Link from "next/link"

interface Vendor {
  id: string
  companyName: string
  emailDomain: string
  vendorType: string
  region: string
  countryCode: string
  registrationId: string
  status: string
  submittedAt: string
  contacts?: Array<{
    name: string
    email: string
    title: string
  }>
}

export function VendorResultsPage({ vendorId, onReset }: { vendorId: string; onReset: () => void }) {
  const [vendor, setVendor] = useState<Vendor | null>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchVendor = async () => {
      try {
        const response = await fetch("/api/vendors")
        const data = await response.json()
        const found = data.vendors.find((v: Vendor) => v.id === vendorId)
        setVendor(found)
      } catch (err) {
        console.error("Failed to fetch vendor:", err)
      } finally {
        setLoading(false)
      }
    }

    fetchVendor()
  }, [vendorId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="inline-block animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
          <p className="mt-4 text-muted-foreground">Loading results...</p>
        </div>
      </div>
    )
  }

  if (!vendor) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4">
        <div className="text-center">
          <AlertCircle className="w-12 h-12 text-destructive mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2">Vendor not found</h1>
          <Button onClick={onReset} className="mt-4">
            Start New Onboarding
          </Button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background text-foreground px-4 py-8">
      {/* Background gradient effects */}
      <div className="absolute inset-0 -z-10 opacity-30">
        <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-4xl mx-auto">
        {/* Success Header */}
        <div className="text-center mb-12">
          <CheckCircle2 className="w-16 h-16 text-primary mx-auto mb-4" />
          <h1 className="text-4xl font-bold mb-2">Submission Received</h1>
          <p className="text-xl text-muted-foreground">
            Thank you for submitting your vendor information. We{"'"}re analyzing your profile.
          </p>
        </div>

        {/* Main Results Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Vendor Information */}
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle>Company Information</CardTitle>
              <CardDescription>Submitted details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-1">Company Name</p>
                <p className="text-lg font-semibold">{vendor.companyName}</p>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Registration ID</p>
                <p className="font-mono text-primary">{vendor.registrationId}</p>
              </div>

              <div className="flex gap-2">
                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Vendor Type</p>
                  <div className="flex items-center gap-2">
                    <Tag className="w-4 h-4 text-secondary" />
                    <span>{vendor.vendorType}</span>
                  </div>
                </div>

                <div className="flex-1">
                  <p className="text-sm text-muted-foreground mb-1">Region</p>
                  <div className="flex items-center gap-2">
                    <Globe className="w-4 h-4 text-accent" />
                    <span>{vendor.region}</span>
                  </div>
                </div>
              </div>

              <div>
                <p className="text-sm text-muted-foreground mb-1">Email Domain</p>
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-muted-foreground" />
                  <span>{vendor.emailDomain}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Contact Information */}
          <Card className="glass-card border-white/10">
            <CardHeader>
              <CardTitle>Contact Information</CardTitle>
              <CardDescription>Primary contact</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {vendor.contacts && vendor.contacts.length > 0 ? (
                vendor.contacts.map((contact, idx) => (
                  <div key={idx}>
                    <p className="text-sm text-muted-foreground mb-1">Contact Name</p>
                    <p className="text-lg font-semibold mb-4">{contact.name}</p>

                    <p className="text-sm text-muted-foreground mb-1">Title</p>
                    <p className="text-base mb-4">{contact.title}</p>

                    <p className="text-sm text-muted-foreground mb-1">Email</p>
                    <p className="font-mono text-primary">{contact.email}</p>
                  </div>
                ))
              ) : (
                <p className="text-muted-foreground">No contact information provided</p>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Analysis Status */}
        <Card className="glass-card border-white/10 mb-8">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="w-5 h-5" />
              Analysis Status
            </CardTitle>
            <CardDescription>Our AI is analyzing your vendor profile</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-card/50 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-primary animate-pulse"></div>
                  <span className="font-medium">Compliance Verification</span>
                </div>
                <span className="text-sm text-muted-foreground">In Progress</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-card/50 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-secondary animate-pulse"></div>
                  <span className="font-medium">Risk Analysis</span>
                </div>
                <span className="text-sm text-muted-foreground">Queued</span>
              </div>

              <div className="flex items-center justify-between p-4 bg-card/50 rounded-lg border border-border">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 rounded-full bg-muted"></div>
                  <span className="font-medium">Final Review</span>
                </div>
                <span className="text-sm text-muted-foreground">Pending</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground mt-6">
              You{"'"}ll receive an email at{" "}
              <span className="font-semibold text-foreground">{vendor.contacts?.[0]?.email}</span> once analysis is
              complete.
            </p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/" className="flex-1 sm:flex-none">
            <Button variant="outline" className="w-full bg-transparent">
              Back to Home
            </Button>
          </Link>

          <Button onClick={onReset} className="flex-1 sm:flex-none">
            Submit Another Vendor
          </Button>
        </div>
      </div>
    </div>
  )
}
