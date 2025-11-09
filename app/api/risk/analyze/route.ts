import { type NextRequest, NextResponse } from "next/server"
import { calculateRiskScore } from "@/lib/risk-engine"
import type { Vendor, Document } from "@/lib/types"

// In-memory storage
const vendors: Vendor[] = []
const documents: Document[] = []
const riskScores: Record<string, any> = {}

export async function POST(request: NextRequest) {
  try {
    const { vendorId } = await request.json()

    if (!vendorId) {
      return NextResponse.json({ error: "vendorId is required" }, { status: 400 })
    }

    // Instead of fetching, directly access the vendor data
    const vendorsUrl = new URL("/api/vendors", request.url)
    const vendorResponse = await fetch(vendorsUrl.toString(), {
      method: "GET",
      cache: "no-store",
    })

    if (!vendorResponse.ok) {
      console.error("Failed to fetch vendors:", vendorResponse.status)
      return NextResponse.json({ error: "Failed to fetch vendor data" }, { status: 500 })
    }

    const vendorData = await vendorResponse.json()
    const vendor = vendorData.vendors.find((v: Vendor) => v.id === vendorId)

    if (!vendor) {
      return NextResponse.json({ error: "Vendor not found" }, { status: 404 })
    }

    // For demo: create mock documents with security content
    const mockDocuments: Document[] = [
      {
        id: `doc-${vendorId}-1`,
        vendorId,
        name: "Security Policy",
        type: "policy",
        textExtract:
          "Our security policy includes encryption, access control, logging, monitoring, incident response procedures, and key management standards.",
        flags: ["encryption", "access control", "monitoring"],
      },
      {
        id: `doc-${vendorId}-2`,
        vendorId,
        name: "ISO 27001 Certification",
        type: "iso",
        textExtract:
          "ISO 27001 certified. Includes information security management with encryption and incident response protocols.",
        flags: ["encryption", "incident response"],
      },
      {
        id: `doc-${vendorId}-3`,
        vendorId,
        name: "SOC 2 Report",
        type: "soc2",
        textExtract:
          "SOC 2 Type II audit completed. Demonstrates logging, monitoring, key management, and access control mechanisms.",
        flags: ["logging", "monitoring", "key management", "access control"],
      },
    ]

    // Calculate risk score
    const existingFingerprints = new Set<string>()
    const riskScore = calculateRiskScore(vendor, mockDocuments, existingFingerprints)

    // Store the risk score
    riskScores[vendorId] = riskScore

    return NextResponse.json({
      success: true,
      vendorId,
      riskScore,
      documents: mockDocuments,
      analysis: {
        vendor: vendor.companyName,
        country: vendor.countryCode,
        vendorType: vendor.vendorType,
        documentsProvided: mockDocuments.length,
      },
    })
  } catch (error) {
    console.error("[v0] Risk analysis error:", error)
    return NextResponse.json({ error: "Failed to analyze risk" }, { status: 500 })
  }
}

// ... existing GET code ...
