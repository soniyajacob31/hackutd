import { type NextRequest, NextResponse } from "next/server"

// In-memory storage for demo
const vendors: any[] = [
  {
    id: "v1",
    companyName: "TechCorp US",
    region: "North America",
    countryCode: "US",
    emailDomain: "techcorp.com",
    registrationId: "TC-2024-001",
    vendorType: "SaaS",
    status: "approved",
    submittedAt: new Date(Date.now() - 5 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "v2",
    companyName: "DataFlow Germany",
    region: "Europe",
    countryCode: "DE",
    emailDomain: "dataflow.de",
    registrationId: "DF-2024-002",
    vendorType: "Data Processor",
    status: "approved",
    submittedAt: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "v3",
    companyName: "PaymentHub India",
    region: "Asia",
    countryCode: "IN",
    emailDomain: "paymenthub.in",
    registrationId: "PH-2024-003",
    vendorType: "Payments",
    status: "submitted",
    submittedAt: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "v4",
    companyName: "SecureCloud Nigeria",
    region: "Africa",
    countryCode: "NG",
    emailDomain: "securecloud.ng",
    registrationId: "SC-2024-004",
    vendorType: "SaaS",
    status: "manual_review",
    submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "v5",
    companyName: "GlobalTrade China",
    region: "Asia",
    countryCode: "CN",
    emailDomain: "globaltrade.cn",
    registrationId: "GT-2024-005",
    vendorType: "Other",
    status: "rejected",
    submittedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "v6",
    companyName: "Commerce Brazil",
    region: "South America",
    countryCode: "BR",
    emailDomain: "commerce.br",
    registrationId: "CB-2024-006",
    vendorType: "Data Processor",
    status: "draft",
    submittedAt: undefined,
  },
  {
    id: "v7",
    companyName: "TechCorp Canada",
    region: "North America",
    countryCode: "CA",
    emailDomain: "techcorp.ca",
    registrationId: "TC-2024-007",
    vendorType: "SaaS",
    status: "approved",
    submittedAt: new Date(Date.now() - 6 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "v8",
    companyName: "SecureData Australia",
    region: "Oceania",
    countryCode: "AU",
    emailDomain: "securedata.au",
    registrationId: "SD-2024-008",
    vendorType: "Data Processor",
    status: "submitted",
    submittedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "v9",
    companyName: "PayTech France",
    region: "Europe",
    countryCode: "FR",
    emailDomain: "paytech.fr",
    registrationId: "PT-2024-009",
    vendorType: "Payments",
    status: "approved",
    submittedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000).toISOString(),
  },
  {
    id: "v10",
    companyName: "CloudTech Japan",
    region: "Asia",
    countryCode: "JP",
    emailDomain: "cloudtech.jp",
    registrationId: "CT-2024-010",
    vendorType: "SaaS",
    status: "approved",
    submittedAt: new Date(Date.now() - 8 * 24 * 60 * 60 * 1000).toISOString(),
  },
]

const audits: any[] = []
const documents: any[] = []
const riskScores: any[] = {}

let nextVendorId = 11

export async function GET() {
  return NextResponse.json({ vendors })
}

export async function POST(request: NextRequest) {
  const vendor = await request.json()
  const newVendor = {
    id: `v${nextVendorId}`,
    ...vendor,
  }
  nextVendorId++
  vendors.push(newVendor)
  return NextResponse.json({ vendor: newVendor }, { status: 201 })
}
