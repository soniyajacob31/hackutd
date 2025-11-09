import { type NextRequest, NextResponse } from "next/server"
import { calculateRiskScore } from "@/lib/risk-engine"
import type { Vendor, Document } from "@/lib/types"

export async function POST(request: NextRequest) {
  try {
    // Fetch all vendors
    const vendorResponse = await fetch(`${request.nextUrl.origin}/api/vendors`)
    const vendorData = await vendorResponse.json()
    const vendors: Vendor[] = vendorData.vendors

    // Mock documents for all vendors
    const mockDocuments: Record<string, Document[]> = {}
    vendors.forEach((vendor) => {
      mockDocuments[vendor.id] = [
        {
          id: `doc-${vendor.id}-1`,
          vendorId: vendor.id,
          name: "Security Policy",
          type: "policy",
          textExtract:
            "Security policy includes encryption, access control, logging, monitoring, and incident response.",
          flags: ["encryption", "access control", "logging", "monitoring", "incident response"],
        },
        {
          id: `doc-${vendor.id}-2`,
          vendorId: vendor.id,
          name: "ISO 27001",
          type: "iso",
          textExtract: "ISO 27001 certified with encryption and key management.",
          flags: ["encryption", "key management"],
        },
        {
          id: `doc-${vendor.id}-3`,
          vendorId: vendor.id,
          name: "SOC 2 Report",
          type: "soc2",
          textExtract: "SOC 2 Type II audit with logging and monitoring.",
          flags: ["logging", "monitoring"],
        },
      ]
    })

    // Analyze all vendors
    const existingFingerprints = new Set<string>()
    const analyses = vendors.map((vendor) => {
      const riskScore = calculateRiskScore(vendor, mockDocuments[vendor.id] || [], existingFingerprints)

      return {
        vendorId: vendor.id,
        companyName: vendor.companyName,
        riskScore,
        status: vendor.status,
      }
    })

    return NextResponse.json({
      success: true,
      totalVendors: vendors.length,
      analyses,
      timestamp: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Batch risk analysis error:", error)
    return NextResponse.json({ error: "Failed to analyze risks" }, { status: 500 })
  }
}
