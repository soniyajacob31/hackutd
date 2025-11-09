"use client"

import { ArrowRight, Shield, Zap, BarChart3, Lock, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"
import Link from "next/link"

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navigation */}
      <nav className="sticky top-0 z-50 backdrop-blur-md bg-card/50 border-b border-border">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="text-xl font-bold gradient-text">OnDeck</div>
          <div className="flex items-center gap-8">
            <div className="hidden md:flex gap-6 text-sm text-muted-foreground">
              <a href="#features" className="hover:text-primary transition">
                Features
              </a>
              <a href="#trust" className="hover:text-primary transition">
                Trust & Security
              </a>
              <a href="#contact" className="hover:text-primary transition">
                Contact
              </a>
            </div>
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Sign In
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative px-6 py-24 md:py-32 overflow-hidden">
        {/* Gradient background elements */}
        <div className="absolute inset-0 -z-10 opacity-30">
          <div className="absolute top-20 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-1/4 w-96 h-96 bg-secondary/20 rounded-full blur-3xl"></div>
        </div>

        <div className="max-w-6xl mx-auto">
          <div className="text-center space-y-8">
            <div className="inline-flex items-center gap-2 px-4 py-2 bg-card rounded-full border border-primary/30 text-primary text-sm">
              <Zap className="w-4 h-4" />
              <span>AI-Powered Vendor Intelligence</span>
            </div>

            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold text-balance leading-tight">
              Intelligent Vendor <span className="gradient-text">Onboarding</span> at Scale
            </h1>

            <p className="text-xl text-muted-foreground max-w-2xl mx-auto text-balance">
              Streamline your vendor lifecycle with AI-powered compliance analysis, automated risk assessment, and
              real-time trust scoring.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-8">
              <Link href="/vendor">
                <Button size="lg" className="gap-2">
                  Start Onboarding <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link href="/login">
                <Button size="lg" variant="outline">
                  Admin Dashboard
                </Button>
              </Link>
            </div>

            {/* Trust Badge */}
            <div className="pt-8 border-t border-border">
              <p className="text-sm text-muted-foreground mb-4">Trusted by leading enterprises</p>
              <div className="flex justify-center gap-8 flex-wrap opacity-60">
                <div className="text-sm font-semibold">Fortune 500</div>
                <div className="text-sm font-semibold">ISO 27001</div>
                <div className="text-sm font-semibold">SOC 2 Type II</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="px-6 py-24 border-t border-border">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Powerful Features</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Everything you need to manage vendors efficiently and securely
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {/* Feature 1 */}
            <div className="glass-card p-8 glass-hover group">
              <div className="w-12 h-12 bg-primary/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-primary/30 transition">
                <Zap className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Automated Compliance</h3>
              <p className="text-muted-foreground">
                Real-time compliance verification against industry standards and regulatory requirements.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="glass-card p-8 glass-hover group">
              <div className="w-12 h-12 bg-secondary/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-secondary/30 transition">
                <Shield className="w-6 h-6 text-secondary" />
              </div>
              <h3 className="text-xl font-bold mb-3">Risk Scoring</h3>
              <p className="text-muted-foreground">
                AI-powered risk analysis with intelligent scoring and continuous monitoring throughout the relationship.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="glass-card p-8 glass-hover group">
              <div className="w-12 h-12 bg-accent/20 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent/30 transition">
                <BarChart3 className="w-6 h-6 text-accent" />
              </div>
              <h3 className="text-xl font-bold mb-3">Real-time Analytics</h3>
              <p className="text-muted-foreground">
                Comprehensive dashboards with actionable insights for data-driven vendor decisions.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Trust & Security Section */}
      <section id="trust" className="px-6 py-24 border-t border-border bg-card/30">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-6">Trust & Security</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Enterprise-grade security with comprehensive data protection
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div className="space-y-6">
              <div className="flex gap-4">
                <Lock className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">End-to-End Encryption</h3>
                  <p className="text-muted-foreground">
                    All sensitive vendor data is encrypted at rest and in transit using military-grade encryption
                    standards.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <CheckCircle className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Compliance Certified</h3>
                  <p className="text-muted-foreground">
                    SOC 2 Type II, ISO 27001, and GDPR compliant with regular third-party audits.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6">
              <div className="flex gap-4">
                <Shield className="w-6 h-6 text-secondary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Threat Monitoring</h3>
                  <p className="text-muted-foreground">
                    24/7 security monitoring and automated threat detection to protect your vendor ecosystem.
                  </p>
                </div>
              </div>
              <div className="flex gap-4">
                <BarChart3 className="w-6 h-6 text-primary flex-shrink-0 mt-1" />
                <div>
                  <h3 className="font-bold text-lg mb-2">Audit Trails</h3>
                  <p className="text-muted-foreground">
                    Complete audit logs for regulatory compliance and internal governance requirements.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="glass-card p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">99.99%</div>
              <p className="text-sm text-muted-foreground">Uptime SLA</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-3xl font-bold text-secondary mb-2">&lt;100ms</div>
              <p className="text-sm text-muted-foreground">Response Time</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-3xl font-bold text-accent mb-2">10M+</div>
              <p className="text-sm text-muted-foreground">Vendors Verified</p>
            </div>
            <div className="glass-card p-6 text-center">
              <div className="text-3xl font-bold text-primary mb-2">24/7</div>
              <p className="text-sm text-muted-foreground">Support Available</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="px-6 py-24 border-t border-border">
        <div className="max-w-4xl mx-auto text-center space-y-8">
          <h2 className="text-4xl md:text-5xl font-bold">Ready to transform your vendor management?</h2>
          <p className="text-xl text-muted-foreground">
            Join leading enterprises in automating vendor onboarding and risk management
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href="/vendor">
              <Button size="lg" className="gap-2">
                Start Free Trial <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Schedule Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="px-6 py-12 border-t border-border bg-card/50">
        <div className="max-w-6xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-8">
            <div className="text-sm text-muted-foreground">© 2025 OnDeck. All rights reserved.</div>
            <div className="flex gap-8 text-sm text-muted-foreground">
              <a href="#" className="hover:text-primary transition">
                Privacy
              </a>
              <a href="#" className="hover:text-primary transition">
                Terms
              </a>
              <a href="#" className="hover:text-primary transition">
                Security
              </a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  )
}
