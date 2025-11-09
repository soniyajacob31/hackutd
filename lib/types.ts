// Data Types for OnDeck

export interface User {
  id: string
  email: string
  role: "admin" | "vendor"
  name: string
}

export interface Vendor {
  id: string
  companyName: string
  region: string
  countryCode: string
  emailDomain: string
  registrationId: string
  vendorType: "SaaS" | "Data Processor" | "Payments" | "Other"
  submittedAt?: string
  status: "draft" | "submitted" | "approved" | "manual_review" | "rejected"
  contacts?: VendorContact[]
}

export interface VendorContact {
  name: string
  email: string
  title: string
}

export interface RiskScore {
  vendorId: string
  score: number // 0-100
  level: "low" | "medium" | "high"
  reasons: string[]
  aiSummary: string
}

export interface Document {
  id: string
  vendorId: string
  name: string
  type: string
  textExtract: string
  flags: string[]
}

export interface Audit {
  id: string
  vendorId: string
  actor: string
  action: string
  detail: string
  ts: string
}

export interface AuthSession {
  user: User
  token?: string
}
