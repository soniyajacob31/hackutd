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

  // Step 1: form submitted → start background summary fetch + show Face ID modal
  const handleFormSubmit = async (id: string) => {
    setVendorId(id);
    setSubmitted(true);
    setShowVerifyModal(true); // ✅ keep Face ID
    setLoading(true);

    try {
      const res = await fetch("/api/ai/summary", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ vendorId: id }),
      });

      const data = await res.json();
      setSummary(data.summary || "No summary generated.");
      setRiskScore(75); // static placeholder risk
    } catch (err) {
      console.error("Error fetching summary:", err);
      setSummary("Failed to load AI summary. Please retry.");
      setRiskScore(0);
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Face ID verification success → go to summary screen
  const handleVerified = () => {
    setVerified(true);
    setShowVerifyModal(false);
  };

  // Step 3: Reset everything
  const handleReset = () => {
    setSubmitted(false);
    setVerified(false);
    setVendorId(null);
    setSummary("");
    setRiskScore(0);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col items-center justify-center px-4 py-10">
      {/* Initial onboarding form */}
      {!submitted && <VendorOnboardingForm onSubmit={handleFormSubmit} />}

      {/* While waiting for verification or summary */}
      {submitted && !verified && (
        <div className="w-full max-w-2xl text-center space-y-6">
          {loading ? (
            <div className="flex flex-col items-center space-y-4">
              <div className="h-6 w-6 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-neutral-400 text-sm">
                Processing submission and preparing AI summary...
              </p>
            </div>
          ) : (
            <AIComplianceCard summary={summary} riskScore={riskScore} />
          )}
        </div>
      )}

      {/* After Face ID passes → show final summary */}
      {submitted && verified && vendorId && (
        <VendorResultsPage
          vendorId={vendorId}
          summary={summary}
          risk={riskScore}
          onReset={handleReset}
        />
      )}

      {/* Face ID verification modal */}
      <VendorVerificationModal
        open={showVerifyModal}
        onOpenChange={setShowVerifyModal}
        onVerified={handleVerified}
      />
    </div>
  );
}
