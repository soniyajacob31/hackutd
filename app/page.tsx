"use client"

import { Shield, UserCheck, Building2, Sparkles } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import Link from "next/link"
import Image from "next/image"

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Image src="/logo.png" alt="OnDeck logo" width={32} height={32} />
            <span className="text-xl font-bold text-foreground">OnDeck</span>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="px-6 py-16 md:py-24">
        <div className="max-w-5xl mx-auto text-center space-y-6">
          {/* <Badge
            variant="secondary"
            className="mb-4 bg-primary/10 text-primary border-primary/20"
          >
            <Sparkles className="w-3 h-3 mr-1" />
            AI-Powered Vendor Intelligence
          </Badge> */}

          <h1 className="text-4xl md:text-6xl font-bold text-balance text-foreground">
            Trust starts before the contract
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
            Secure vendor onboarding with AI-powered compliance analysis, biometric verification,
            and real-time risk assessment.
          </p>
        </div>
      </section>

      {/* Login Cards */}
      <section className="px-6 pb-24">
        <div className="max-w-4xl mx-auto grid md:grid-cols-2 gap-6">
          {/* Vendor Card */}
          <Card className="enterprise-card hover:shadow-lg transition-shadow duration-300 border-2 flex flex-col justify-between">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <Building2 className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">Vendor Login</CardTitle>
              <CardDescription className="text-base">
                Begin the onboarding process for new vendors
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col justify-between flex-1 space-y-4">
              <div className="flex-grow" />
              <Link href="/vendor">
                <Button
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Start Onboarding
                </Button>
              </Link>

              <ul className="text-sm text-muted-foreground space-y-2 pt-4">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Driver’s license verification
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Face matching & validation
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Instant AI approval decision
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Admin Card */}
          <Card className="enterprise-card hover:shadow-lg transition-shadow duration-300 border-2 flex flex-col justify-between">
            <CardHeader>
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4">
                <UserCheck className="w-6 h-6 text-primary" />
              </div>
              <CardTitle className="text-2xl">Admin Login</CardTitle>
              <CardDescription className="text-base">
                Access the dashboard to review vendors and monitor risk
              </CardDescription>
            </CardHeader>

            <CardContent className="flex flex-col justify-between flex-1 space-y-4">
              <div className="flex-grow" />
              <Link href="/admin">
                <Button
                  size="lg"
                  className="w-full bg-primary hover:bg-primary/90 text-primary-foreground"
                >
                  Admin Sign In
                </Button>
              </Link>

              <ul className="text-sm text-muted-foreground space-y-2 pt-4">
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Review vendor submissions
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  AI-powered risk scoring
                </li>
                <li className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Compliance audit trails
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Trust Section */}
      <section className="px-6 py-16 border-t border-border bg-muted/30">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4 text-foreground">
              Adaptive AI Security Layer
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Built with modern security standards and compliance requirements in mind
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Shield className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Identity Intelligence</h3>
              <p className="text-sm text-muted-foreground">
                AI-powered identity validation for secure onboarding
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <Sparkles className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">AI Risk Analysis</h3>
              <p className="text-sm text-muted-foreground">
                Gemini-powered narrative risk summaries with intelligent scoring
              </p>
            </div>

            <div className="text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                <UserCheck className="w-8 h-8 text-primary" />
              </div>
              <h3 className="font-semibold mb-2 text-foreground">Smart Access Control</h3>
              <p className="text-sm text-muted-foreground">
                Role-based access control with complete audit logging
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-8 border-t border-border">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>&copy; 2025 OnDeck. Secure and intelligent vendor onboarding.</p>
        </div>
      </footer>
    </div>
  )
}
