"use client";

import { useState } from "react";
import { VendorOnboardingForm } from "@/components/vendor-onboarding-form";
import { VendorResultsPage } from "@/components/vendor-results-page";
import { VendorVerificationModal } from "@/components/VendorVerificationModal";
import AIComplianceCard from "@/components/AIComplianceCard";

export default function VendorPortal() {
  const [submitted, setSubmitted] = useState(false);
  const [verified, setVerified] = useState(false);
  const [vendorId, setVendorId] = useState<string | null>(null);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [summary, setSummary] = useState("");
  const [riskScore, setRiskScore] = useState(0);
  const [loading, setLoading] = useState(false);

  const handleFormSubmit = async (id: string) => {
    setVendorId(id);
    setSubmitted(true);
    setShowVerifyModal(true);

    setLoading(true);
    try {
      const vendorText = `Vendor ID: ${id}. Compliance documents and registration data submitted for review.`;

      const summaryRes = await fetch("/api/ai/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: vendorText }),
      });

      const riskRes = await fetch("/api/ai/risk", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ text: vendorText }),
      });

      const { summary } = await summaryRes.json();
      const { risk } = await riskRes.json();

      setSummary(summary);
      setRiskScore(risk);
    } catch (error) {
      console.error("Gemini analysis error:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleVerified = () => {
    setVerified(true);
    setShowVerifyModal(false);
  };

  const handleReset = () => {
    setSubmitted(false);
    setVerified(false);
    setVendorId(null);
    setSummary("");
    setRiskScore(0);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4 py-10">
      {!submitted && <VendorOnboardingForm onSubmit={handleFormSubmit} />}

      {submitted && !verified && (
        <div className="w-full max-w-2xl text-center space-y-6">
          {loading ? (
            <div className="flex flex-col items-center space-y-4">
              <div className="h-6 w-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-neutral-400 text-sm">
                Analyzing vendor documents with Gemini AI...
              </p>
            </div>
          ) : (
            <AIComplianceCard summary={summary} riskScore={riskScore} />
          )}
        </div>
      )}

      {submitted && verified && vendorId && (
        <VendorResultsPage vendorId={vendorId} onReset={handleReset} />
      )}

      <VendorVerificationModal
        open={showVerifyModal}
        onOpenChange={setShowVerifyModal}
        onVerified={handleVerified}
      />
    </div>
  );
}
