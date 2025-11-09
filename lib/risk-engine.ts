import type { Vendor, RiskScore, Document } from "./types"
import crypto from "crypto"

const HIGH_RISK_COUNTRIES = ["CN", "RU", "KP", "IR"]
const REQUIRED_KEYWORDS = [
  "encryption",
  "access control",
  "logging",
  "monitoring",
  "incident response",
  "key management",
]
const COUNTRY_RISK_MAP: Record<string, "low" | "medium" | "high"> = {
  US: "low",
  DE: "low",
  FR: "low",
  GB: "low",
  CA: "low",
  AU: "low",
  JP: "low",
  SG: "low",
  IN: "medium",
  BR: "medium",
  MX: "medium",
  NG: "high",
  CN: "high",
  RU: "high",
  KP: "high",
  IR: "high",
}

// Generate SHA-256 fingerprint for fraud detection
export function generateFingerprintHash(emailDomain: string, registrationId: string, countryCode: string): string {
  const data = `${emailDomain}|${registrationId}|${countryCode}`
  return crypto.createHash("sha256").update(data).digest("hex")
}

export function calculateRiskScore(vendor: Vendor, docs: Document[], existingFingerprints: Set<string>): RiskScore {
  let score = 70
  const reasons: string[] = []

  // Check for required documents
  const docTypes = docs.map((d) => d.type.toLowerCase())
  const requiredDocs = ["iso", "soc2", "policy"]
  const missingDocs = requiredDocs.filter((doc) => !docTypes.includes(doc))

  if (missingDocs.length > 0) {
    score -= 10
    reasons.push(`Missing required documents: ${missingDocs.join(", ")}`)
  }

  // Check for missing keywords in docs
  const docTexts = docs.map((d) => d.textExtract.toLowerCase()).join(" ")
  const missingKeywords = REQUIRED_KEYWORDS.filter((kw) => !docTexts.includes(kw))

  if (missingKeywords.length > 0) {
    score -= 5
    reasons.push(`Missing compliance keywords: ${missingKeywords.join(", ")}`)
  }

  // Country risk assessment
  const countryRisk = COUNTRY_RISK_MAP[vendor.countryCode] || "medium"
  if (countryRisk === "high") {
    score -= 15
    reasons.push(`High-risk country: ${vendor.countryCode}`)
  } else if (countryRisk === "medium") {
    score -= 5
    reasons.push(`Medium-risk country: ${vendor.countryCode}`)
  }

  // Fraud fingerprint detection
  const fingerprint = generateFingerprintHash(vendor.emailDomain, vendor.registrationId, vendor.countryCode)
  if (existingFingerprints.has(fingerprint)) {
    score -= 10
    reasons.push("Duplicate vendor fingerprint detected - possible fraud")
  }

  // Clamp score between 5 and 95
  score = Math.max(5, Math.min(95, score))

  // Determine level
  let level: "low" | "medium" | "high" = "low"
  if (score < 50) level = "high"
  else if (score < 75) level = "medium"

  const aiSummary = generateAISummary(vendor.companyName, level, score, reasons)

  return {
    vendorId: vendor.id,
    score,
    level,
    reasons,
    aiSummary,
  }
}

function generateAISummary(companyName: string, level: string, score: number, reasons: string[]): string {
  const nextSteps =
    level === "high"
      ? "Manual security review required."
      : level === "medium"
        ? "Request missing evidence: ISO/SOC2/encryption policy."
        : "Auto-approve; schedule annual review."

  return `Vendor ${companyName} has ${level} risk (${score}/100). Flags: ${reasons.join(", ")}. Recommendation: ${nextSteps}`
}

export const COUNTRY_RISK_MAP_EXPORT = COUNTRY_RISK_MAP
